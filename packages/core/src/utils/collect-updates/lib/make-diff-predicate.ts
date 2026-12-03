import { existsSync, readFileSync } from 'node:fs';
import { globSync } from 'node:fs';
import { basename, dirname, join, posix, relative } from 'node:path';

import { log } from '@lerna-lite/npmlog';
import zeptomatch from 'zeptomatch';

import { execSync } from '../../../child-process.js';
import type { ExecOpts, NpmClient } from '../../../models/interfaces.js';
import { type PackageGraphNode } from '../../../package-graph/lib/package-graph-node.js';
import {
  diffCatalogs,
  extractCatalogConfigFromPkg,
  extractCatalogConfigFromYaml,
  getClientConfigFilename,
  type CatalogConfig,
} from '../../catalog-utils.js';
import { slash } from '../../slash.js';

/**
 * Matches a file path against a glob pattern that may contain a globstar (**).
 * The globstar matches zero or more directories in the file path.
 * Custom function to implement previous implementation of minimatch's `filter` function, but also supports globstar matching.
 * @param {string} pattern - The glob pattern to match against.
 * @param {string} filePath - The file path to check.
 * @returns {boolean} - Returns true if the file path matches the pattern, false otherwise.
 */
function matchGlobstar(pattern: string, filePath: string): boolean {
  const patternParts = pattern.split('**/');
  const filePathParts = filePath.split('/');

  function matchPattern(patternParts: string[], filePathParts: string[]): boolean {
    if (patternParts.length === 0) {
      return true;
    }
    if (patternParts.length > filePathParts.length) {
      return false;
    }

    const patternPart = patternParts[0];
    const filePathPart = filePathParts[0];

    if (patternPart === '') {
      return matchPattern(patternParts.slice(1), filePathParts);
    }

    if (zeptomatch(patternPart, filePathPart)) {
      return matchPattern(patternParts.slice(1), filePathParts.slice(1));
    }

    return matchPattern(patternParts, filePathParts.slice(1));
  }

  return matchPattern(patternParts, filePathParts);
}

/**
 * @param {string} committish
 * @param {ExecOpts} execOpts
 * @param {string[] | false} ignorePatterns - package patterns to ignore, or false to disable ignores
 * @param {string[]} changedCatalogDeps - dependencies that changed in the workspace catalog
 * @param {object} diffOpts - options for diff
 * @param {boolean} diffOpts.independentSubpackages - whether to include independent subpackages in the diff
 */
export function makeDiffPredicate(
  committish: string,
  execOpts: ExecOpts,
  ignorePatterns: string[] | false = [],
  changedCatalogDeps: string[] = [],
  diffOpts: { independentSubpackages?: boolean }
) {
  // Yargs represents --no-ignore-changes as [false] for array options.
  ignorePatterns = ignorePatterns ? ignorePatterns.filter((pattern) => typeof pattern === 'string') : [];
  const ignoreFilters = new Set(
    ignorePatterns.map((p) => (str) => {
      if (p.includes('**/')) {
        return !matchGlobstar(p, str);
      }
      return !zeptomatch(p, basename(str));
    })
  );

  const isNotIgnored = (file: string) => {
    for (const notIgnored of ignoreFilters) {
      if (!notIgnored(file)) {
        return false;
      }
    }
    return true;
  };

  if (ignoreFilters.size) {
    log.info('ignoring diff in paths matching', ignorePatterns.join(' '));
  }

  let repositoryDiff: RepositoryDiff | null | undefined;

  return function hasDiffSinceThatIsntIgnored(node: PackageGraphNode) {
    if (repositoryDiff === undefined) {
      try {
        repositoryDiff = diffRepositorySince(committish, execOpts);
      } catch (err) {
        if (!isMaxBufferError(err)) {
          throw err;
        }
        log.verbose('diff', 'repository-wide diff exceeded maxBuffer; falling back to per-package diff');
        repositoryDiff = null;
      }
    }

    let changedFiles: string[];
    if (repositoryDiff) {
      const changes = diffSinceIn(repositoryDiff, node.location, execOpts, diffOpts);
      changedFiles = changes.map(({ path }) => path);
      if (ignoreFilters.size && mayBeRenamedAway(changes, isNotIgnored)) {
        changedFiles = diffPackageSince(committish, node.location, execOpts, diffOpts);
      }
    } else {
      changedFiles = diffPackageSince(committish, node.location, execOpts, diffOpts);
    }
    let hasDiff = changedFiles.length > 0;

    if (!hasDiff) {
      log.silly('', 'no diff found in %s', node.name);
    } else {
      log.silly('found diff in', changedFiles.join('\n'));

      if (ignoreFilters.size) {
        changedFiles = changedFiles.filter(isNotIgnored);
      }

      hasDiff = changedFiles.length > 0;

      if (hasDiff) {
        log.verbose('filtered diff', changedFiles.join(' '));
      } else {
        log.verbose('', 'no diff found in %s (after filtering)', node.name);
      }
    }

    // last check, user might use pnpm catalog, if so check if current node package has changes found in catalog
    if (
      !hasDiff &&
      [...node.externalDependencies, ...node.localDependencies].some(
        ([depName, resolved]) =>
          changedCatalogDeps.includes(depName) &&
          (resolved.catalogSpec ||
            node.pkg
              ?.retrieveAllDependenciesWithName(depName, [
                'dependencies',
                'devDependencies',
                'optionalDependencies',
                'peerDependencies',
              ])
              .some((collection) => collection[depName].startsWith('catalog:')))
      )
    ) {
      log.silly('', 'diff found in catalog dependencies on package %s', node.name);
      hasDiff = true;
    }

    return hasDiff;
  };
}

interface FileChange {
  /** git status letter, e.g. "A", "D" or "M" */
  status: string;
  /** path relative to the git repository root */
  path: string;
}

interface RepositoryDiff {
  /** path of the project root (`execOpts.cwd`) relative to the git repository root, e.g. "" or "js/" */
  rootPrefix: string;
  /** files changed since the committish, renames being listed as a deletion and an addition */
  changes: FileChange[];
}

function isMaxBufferError(err: unknown): boolean {
  return typeof err === 'object' && err !== null && 'code' in err && err.code === 'ENOBUFS';
}

/** file paths must stay relative to the repository root to be matched with package locations */
function gitDiffArgs(committish: string, formatArgs: string[]): string[] {
  return ['-c', 'diff.relative=false', 'diff', ...formatArgs, '-z', committish, '--'];
}

/**
 * A package-scoped diff detects renames and only lists their destination, which only differs from the rename-less
 * repository diff when an in-package deletion pairs with an in-package addition. So a scoped diff is only needed when
 * every file left after the ignore filters is a deletion and the package also has an addition.
 */
function mayBeRenamedAway(changes: FileChange[], isNotIgnored: (file: string) => boolean): boolean {
  let hasRemainingDeletion = false;
  let hasAddition = false;
  for (const { status, path } of changes) {
    hasAddition ||= status === 'A';
    if (isNotIgnored(path)) {
      if (status !== 'D') {
        return false;
      }
      hasRemainingDeletion = true;
    }
  }
  return hasRemainingDeletion && hasAddition;
}

function isLiteralPathspecsEnv(): boolean {
  return /^(1|true|yes|on)$/i.test(process.env.GIT_LITERAL_PATHSPECS ?? '');
}

function findSubpackageDirs(formattedLocation: string): string[] {
  return globSync('**/*/package.json', {
    cwd: formattedLocation,
    exclude: ['**/node_modules/**'],
  }).map((file) => slash(dirname(file)));
}

/**
 * Lists the files changed since a committish in the whole git repository, with a single `git diff` for all the packages.
 * @param {string} committish
 * @param {ExecOpts} execOpts
 */
function diffRepositorySince(committish: string, execOpts: ExecOpts): RepositoryDiff {
  const rootPrefix = execSync('git', ['rev-parse', '--show-prefix'], execOpts);
  // skipping rename detection keeps the single repository-wide diff cheap
  const fields = execSync('git', gitDiffArgs(committish, ['--name-status', '--no-renames']), execOpts).split('\0');
  const changes: FileChange[] = [];
  for (let index = 0; index + 1 < fields.length; index += 2) {
    changes.push({ status: fields[index], path: fields[index + 1] });
  }

  return { rootPrefix, changes };
}

/**
 * Runs a scoped `git diff` for a single package, when the repository-wide diff overflows `maxBuffer`
 * or when renames detected within the package may affect the ignore patterns.
 */
function diffPackageSince(
  committish: string,
  location: string,
  execOpts: ExecOpts,
  diffOpts: { independentSubpackages?: boolean }
): string[] {
  const formattedLocation = slash(relative(execOpts.cwd, location));
  log.silly('checking diff', formattedLocation);

  const args = gitDiffArgs(committish, ['--name-only']);

  if (formattedLocation) {
    // git already treats every pathspec literally and stops parsing `:(...)` magic with GIT_LITERAL_PATHSPECS
    const literal = isLiteralPathspecsEnv() ? '' : ':(literal)';
    const subpackageExclusions =
      diffOpts?.independentSubpackages && literal
        ? findSubpackageDirs(formattedLocation).map((dir) => `:(exclude,literal)${posix.join(formattedLocation, dir)}`)
        : [];
    args.push(`${literal}${formattedLocation}`, ...subpackageExclusions);
  } else {
    args.push('.');
  }

  const diff = execSync('git', args, execOpts);
  return diff.split('\0').filter(Boolean);
}

/**
 * Returns the changes located in a package, like `git diff --no-renames <committish> -- <location>` would.
 * @param {RepositoryDiff} repositoryDiff
 * @param {string} location
 * @param {ExecOpts} execOpts
 * @param {object} diffOpts - options for diff
 * @param {boolean} diffOpts.independentSubpackages - whether to exclude the changes of nested packages
 */
function diffSinceIn(
  repositoryDiff: RepositoryDiff,
  location: string,
  execOpts: ExecOpts,
  diffOpts: { independentSubpackages?: boolean }
): FileChange[] {
  const formattedLocation = slash(relative(execOpts.cwd, location));
  log.silly('checking diff', formattedLocation);

  const packagePath = posix.join(repositoryDiff.rootPrefix, formattedLocation || '.').replace(/\/$/, '');

  // optionally exclude sub-packages
  const subpackagePaths =
    formattedLocation && diffOpts?.independentSubpackages
      ? findSubpackageDirs(formattedLocation).map((dir) => posix.join(packagePath, dir))
      : [];

  const includes = (file: string) =>
    isInDirectory(file, packagePath) && !subpackagePaths.some((subpackagePath) => isInDirectory(file, subpackagePath));
  return repositoryDiff.changes.filter(({ path }) => includes(path));
}

/** Matches a path like a git pathspec of a directory, "." being the repository root */
function isInDirectory(file: string, directory: string): boolean {
  return directory === '.' || file === directory || file.startsWith(`${directory}/`);
}

/**
 * Returns associated Catalog dependencies references from a package manager (pnpm,yarn) config file (e.g. `pnpm-workspace.yaml`)
 * or from `package.json` (Bun), it will then return catalog(s) diffs since the previous git tag.
 */
export function diffWorkspaceCatalog(prevTag: string, npmClient: NpmClient, cwd = process.cwd()): string[] {
  try {
    const rootPkgPath = join(cwd, 'package.json');

    let prevConfig: CatalogConfig = { catalog: {}, catalogs: {} };
    let currConfig: CatalogConfig = { catalog: {}, catalogs: {} };

    if (npmClient === 'pnpm' || npmClient === 'yarn') {
      // pnpm or yarn catalogs
      const yamlFilename = getClientConfigFilename(npmClient);
      const yamlPath = join(cwd, yamlFilename);
      if (existsSync(yamlPath)) {
        const prevYamlStr = execSync('git', ['show', `${prevTag}:${yamlFilename}`], { cwd });
        const currYamlStr = readFileSync(yamlPath, 'utf8');
        prevConfig = extractCatalogConfigFromYaml(npmClient, prevYamlStr);
        currConfig = extractCatalogConfigFromYaml(npmClient, currYamlStr);
      }
    } else if (npmClient === 'bun' && existsSync(rootPkgPath)) {
      // Bun catalogs
      const prevJsonStr = execSync('git', ['show', `${prevTag}:package.json`], { cwd });
      const currJsonStr = readFileSync(rootPkgPath, 'utf8');
      prevConfig = extractCatalogConfigFromPkg(prevJsonStr);
      currConfig = extractCatalogConfigFromPkg(currJsonStr);
    } else {
      // No supported workspace file found
      return [];
    }

    return Array.from(diffCatalogs(prevConfig, currConfig));
  } catch {
    return [];
  }
}
