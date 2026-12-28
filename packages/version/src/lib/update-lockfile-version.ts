import { promises } from 'node:fs';
import { EOL } from 'node:os';
import { join, relative } from 'node:path';

import type { NpmClient, Package } from '@lerna-lite/core';
import { execPackageManager, execPackageManagerSync, readJson, slash } from '@lerna-lite/core';
import { log } from '@lerna-lite/npmlog';
import { isGreaterThanOrEqual } from 'verkit';
import { writeJsonFile } from 'write-json-file';

/** Lock file fields that map a dependency name to its version range, `peerDependencies` are not always updated in `package.json` */
const DEPENDENCY_FIELDS = new Set(['dependencies', 'devDependencies', 'optionalDependencies', 'requires']);

/**
 * From a folder path provided, try to load a `package-lock.json` file if it exists.
 * @param {String} lockFileFolderPath
 * @returns Promise<{path: string; json: Object; lockFileVersion: number; }>
 */
export async function loadPackageLockFileWhenExists<T = any>(lockFileFolderPath: string) {
  try {
    const lockFilePath = join(lockFileFolderPath, 'package-lock.json');
    const pkgLockFileObj = await readJson<T>(lockFilePath);
    const lockfileVersion = +(pkgLockFileObj?.['lockfileVersion'] ?? 1);

    return {
      path: lockFilePath,
      json: pkgLockFileObj,
      lockfileVersion,
    };
  } catch (error: any) {
    if (error.code !== 'ENOENT') {
      throw error;
    }
  }
}

/**
 * Update NPM Lock File (when found), the lock file might be version 1 (exist in package folder) or version 2 (exist in workspace root)
 * Depending on the version type, the structure of the lock file will be different and will be updated accordingly
 * @param {Object} pkg
 * @returns Promise<string>
 */
export async function updateClassicLockfileVersion(pkg: Package): Promise<string | undefined> {
  const lockfile = await loadPackageLockFileWhenExists(pkg.location);
  if (lockfile) {
    // "lockfileVersion" = 1, package lock file might be located in the package folder
    const { path: lockFilePath, json: pkgLockFileObj } = lockfile;

    if (pkgLockFileObj) {
      pkgLockFileObj.version = pkg.version;

      // update version for a npm lockfile v2 format
      if (pkgLockFileObj.packages?.['']) {
        pkgLockFileObj.packages[''].version = pkg.version;
        if (pkgLockFileObj.packages[''].dependencies) {
          pkgLockFileObj.packages[''].dependencies = pkg.dependencies;
        }
        if (pkgLockFileObj.packages[''].devDependencies) {
          pkgLockFileObj.packages[''].devDependencies = pkg.devDependencies;
        }
      }

      await writeJsonFile(lockFilePath, pkgLockFileObj, {
        detectIndent: true,
        indent: 2,
      });
      return lockFilePath;
    }
  }
}

/**
 * Update NPM Lock File (when found), the lock file must be version 2 or higher to be considered as a modern lockfile,
 * its structure is different and all version properties will be updated accordingly
 * @param {Object} pkg
 * @param {Object} project
 * @returns Promise<string>
 */
export function updateTempModernLockfileVersion(pkg: Package, projLockFileObj: any) {
  // OR "lockfileVersion" >= 2 in the project root, will have a global package lock file located in the root folder and is formatted
  if (projLockFileObj) {
    updateNpmLockFileVersion2(projLockFileObj, pkg.name, pkg.version);

    // npm does not write the package name when it is the same as its folder name, so we have to find the package by its location
    const lockedPkg = projLockFileObj.packages?.[slash(relative(pkg.rootPath, pkg.location))];
    if (lockedPkg?.version !== undefined) {
      lockedPkg.version = pkg.version;
    }
    if (lockedPkg?.peerDependencies) {
      lockedPkg.peerDependencies = pkg.peerDependencies;
    }
  }
}

/**
 * Save a lockfile by providing a full path and an updated json object
 * @param {String} filePath
 * @param {Object} updateLockFileObj
 * @returns Promise<String | undefined> - file path will be returned when it was found and updated
 */
export async function saveUpdatedLockJsonFile(filePath: string, updateLockFileObj: any): Promise<string | undefined> {
  await writeJsonFile(filePath, updateLockFileObj, {
    detectIndent: true,
    indent: 2,
  });
  return filePath;
}

/**
 * Update workspace root NPM Lock File Version Type 2 (considered as modern lockfile)
 * @param {Object} obj
 * @param {String} pkgName
 * @param {String} newVersion
 * @param {String} [parentKey] key of `obj` in its parent object
 */
export function updateNpmLockFileVersion2(obj: any, pkgName: string, newVersion: string, parentKey = '') {
  if (typeof obj === 'object' && pkgName && newVersion) {
    for (const k in obj) {
      if (typeof obj[k] === 'object' && obj[k] !== null) {
        updateNpmLockFileVersion2(obj[k], pkgName, newVersion, k);
      } else {
        if (k === pkgName && DEPENDENCY_FIELDS.has(parentKey)) {
          // e.g.: "dependencies": { "@lerna-lite/core": "^0.1.2" }
          const [_, versionPrefix = '', _versionStr] = obj[k].match(/^([\^~])?(.*)$/) || [];
          obj[k] = `${versionPrefix}${newVersion}`;
        } else if (k === 'name' && obj[k] === pkgName && obj['version'] !== undefined) {
          // e.g. "packages/version": { "name": "@lerna-lite/version", "version": "0.1.2" }
          obj['version'] = newVersion;
        }
      }
    }
  }
}

/**
 * Run `npm install --package-lock-only` or equivalent depending on the package manager defined in `npmClient`
 * @param {NpmClient} npmClient
 * @param {String} cwd
 * @returns {Promise<string | undefined>} lockfile name when executed successfully
 */
export async function runInstallLockFileOnly(
  npmClient: NpmClient,
  cwd: string,
  options: {
    npmClientArgs: string[];
    runScriptsOnLockfileUpdate?: boolean;
  }
): Promise<string | undefined> {
  let inputLockfileName = '';
  let outputLockfileName: string | undefined;
  const npmClientArgsRaw = options.npmClientArgs || [];
  const npmClientArgs: string[] = npmClientArgsRaw.reduce((args, arg) => args.concat(arg.split(/\s|,/)), [] as string[]);

  switch (npmClient) {
    case 'bun':
      inputLockfileName = 'bun.lock';
      if (await validateFileExists(join(cwd, inputLockfileName))) {
        log.verbose('lock', `updating lock file via "bun install --lockfile-only --ignore-scripts"`);
        await execPackageManager('bun', ['install', '--lockfile-only', '--ignore-scripts', ...npmClientArgs], { cwd });
        outputLockfileName = inputLockfileName;
      }
      break;
    case 'pnpm':
      inputLockfileName = 'pnpm-lock.yaml';
      if (await validateFileExists(join(cwd, inputLockfileName))) {
        log.verbose('lock', `updating lock file via "pnpm install --lockfile-only --ignore-scripts"`);
        await execPackageManager('pnpm', ['install', '--lockfile-only', '--ignore-scripts', ...npmClientArgs], { cwd });
        outputLockfileName = inputLockfileName;
      }
      break;
    case 'yarn':
      inputLockfileName = 'yarn.lock';
      const yarnVersion = execPackageManagerSync('yarn', ['--version']);
      if (isGreaterThanOrEqual(yarnVersion, '2.0.0') && (await validateFileExists(join(cwd, inputLockfileName)))) {
        log.verbose('lock', `updating lock file via "yarn install --mode update-lockfile"`);
        await execPackageManager('yarn', ['install', '--mode', 'update-lockfile', ...npmClientArgs], {
          cwd,
          env: {
            ...process.env,
            YARN_ENABLE_SCRIPTS: 'false',
          },
        });
        outputLockfileName = inputLockfileName;
      }
      break;
    case 'npm':
    default:
      inputLockfileName = 'package-lock.json';
      if (await validateFileExists(join(cwd, inputLockfileName))) {
        const localNpmVersion = execPackageManagerSync('npm', ['--version']);
        log.silly(`npm`, `current local npm version is "${localNpmVersion}"`);

        // we can simply call "npm install --package-lock-only" to update the lock file
        log.verbose('lock', `updating lock file via "npm install --package-lock-only"`);
        await execPackageManager(
          'npm',
          [
            'install',
            '--package-lock-only',
            !options.runScriptsOnLockfileUpdate ? '--ignore-scripts' : '',
            ...npmClientArgs,
          ].filter(Boolean),
          { cwd }
        );

        outputLockfileName = inputLockfileName;
      }
      break;
  }

  if (!outputLockfileName) {
    log.error(
      'lock',
      [
        `we could not sync neither locate "${inputLockfileName}" by using "${npmClient}" client at location ${cwd}`,
        `Note: if you were expecting a different lock file name, make sure to add/configure "npmClient" in your "lerna.json" config file.`,
      ].join(EOL)
    );
  }
  return outputLockfileName;
}

/**
 * Simply validates if a file exists
 * @param {String} filePath - file path
 * @returns {Boolean}
 */
export async function validateFileExists(filePath: string) {
  try {
    await promises.access(filePath);
    return true;
  } catch {
    return false;
  }
}
