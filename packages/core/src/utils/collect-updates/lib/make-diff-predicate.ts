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

    let changedFiles = repositoryDiff
      ? diffSinceIn(repositoryDiff, node.location, execOpts, diffOpts)
      : diffPackageSince(committish, node.location, execOpts, diffOpts);
    // Git can pair different rename sources when restricted to a package.
    if (changedFiles.length && ignoreFilters.size && repositoryDiff?.mayHaveRenames) {
      changedFiles = diffPackageSince(committish, node.location, execOpts, diffOpts);
    }
    let hasDiff = changedFiles.length > 0;

    if (!hasDiff) {
      log.silly('', 'no diff found in %s', node.name);
    } else {
      log.silly('found diff in', changedFiles.join('\n'));

      if (ignoreFilters.size) {
        changedFiles = changedFiles.filter((file) => {
          for (const ignored of ignoreFilters) {
            if (!ignored(file)) {
              return false;
            }
          }
          return true;
        });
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

interface RepositoryDiff {
  /** path of the project root (`execOpts.cwd`) relative to the git repository root, e.g. "" or "js/" */
  rootPrefix: string;
  changes: { path: string; renamedFrom?: string }[];
  mayHaveRenames: boolean;
}

function isMaxBufferError(err: unknown): boolean {
  return typeof err === 'object' && err !== null && 'code' in err && err.code === 'ENOBUFS';
}

function gitDiffArgs(committish: string, format: '--name-status' | '--name-only'): string[] {
  return ['-c', 'diff.relative=false', 'diff', format, '-z', committish, '--'];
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
  const diff = execSync('git', gitDiffArgs(committish, '--name-status'), execOpts);
  const fields = diff.split('\0');
  const changes: RepositoryDiff['changes'] = [];
  let hasAddition = false;
  let hasDeletion = false;
  for (let index = 0; index < fields.length && fields[index];) {
    const status = fields[index++];
    hasAddition ||= /^[ARC]/.test(status);
    hasDeletion ||= /^[DR]/.test(status);
    const path = fields[index++];
    if (status.startsWith('R')) {
      changes.push({ path: fields[index++], renamedFrom: path });
    } else if (status.startsWith('C')) {
      changes.push({ path: fields[index++] });
    } else {
      changes.push({ path });
    }
  }

  return { rootPrefix, changes, mayHaveRenames: hasAddition && hasDeletion };
}

/**
 * Fallback for when the repository-wide diff overflows `maxBuffer`: runs a scoped `git diff` for a single package.
 */
function diffPackageSince(
  committish: string,
  location: string,
  execOpts: ExecOpts,
  diffOpts: { independentSubpackages?: boolean }
): string[] {
  const formattedLocation = slash(relative(execOpts.cwd, location));
  log.silly('checking diff', formattedLocation);

  const args = gitDiffArgs(committish, '--name-only');

  if (formattedLocation) {
    const subpackageExclusions = diffOpts?.independentSubpackages
      ? findSubpackageDirs(formattedLocation).map((dir) => `:^${posix.join(formattedLocation, dir)}`)
      : [];
    args.push(formattedLocation, ...subpackageExclusions);
  } else {
    args.push('.');
  }

  const diff = execSync('git', args, execOpts);
  return diff.split('\0').filter(Boolean);
}

/**
 * Returns the changed files located in a package, like `git diff --name-only <committish> -- <location>` would.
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
): string[] {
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
  const changedFiles: string[] = [];
  for (const { path, renamedFrom } of repositoryDiff.changes) {
    if (includes(path)) {
      changedFiles.push(path);
    } else if (renamedFrom && includes(renamedFrom)) {
      // A rename leaving the package would be a deletion in a scoped diff.
      changedFiles.push(renamedFrom);
    }
  }
  return changedFiles;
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
