import { promises as fsPromises } from 'node:fs';
import { join, resolve } from 'node:path';
import { stripVTControlCharacters } from 'node:util';

import { Package, execPackageManager, execPackageManagerSync, Project, pathExistsSync, readJson, readJsonSync } from '@lerna-lite/core';
import { log } from '@lerna-lite/npmlog';
import { initFixtureFactory } from '@lerna-test/helpers';
import { beforeEach, afterEach, describe, expect, it, test, vi, type Mock } from 'vitest';
import { writeJsonFile } from 'write-json-file';

import {
  loadPackageLockFileWhenExists,
  runInstallLockFileOnly,
  saveUpdatedLockJsonFile,
  updateClassicLockfileVersion,
  updateTempModernLockfileVersion,
  updateNpmLockFileVersion2,
  validateFileExists,
} from '../lib/update-lockfile-version.js';

// test-only registry for files read via readJson/readJsonSync
const readRegistry = new Set<string>();

vi.mock('write-json-file', async (importOriginal) => {
  const actual = await importOriginal<{ writeJsonFile: typeof writeJsonFile }>();
  return { ...actual, writeJsonFile: vi.fn(actual.writeJsonFile) };
});

vi.mock('@lerna-lite/core', async () => {
  const actualCore = await vi.importActual<any>('@lerna-lite/core');
  const { execPackageManager, execPackageManagerSync } = actualCore;

  const origReadJson = actualCore.readJson?.bind(actualCore);
  const origReadJsonSync = actualCore.readJsonSync?.bind(actualCore);

  const wrappedReadJson = vi.fn(async (file: string, ...args: any[]) => {
    readRegistry.add(String(file));
    return origReadJson ? await origReadJson(file, ...args) : undefined;
  });

  const wrappedReadJsonSync = vi.fn((file: string, ...args: any[]) => {
    readRegistry.add(String(file));
    return origReadJsonSync ? origReadJsonSync(file, ...args) : undefined;
  });

  return {
    ...(await vi.importActual<any>('@lerna-lite/core')),
    execPackageManager: vi.fn(execPackageManager),
    execPackageManagerSync: vi.fn(execPackageManagerSync),
    readJson: wrappedReadJson,
    readJsonSync: wrappedReadJsonSync,
  };
});

afterEach(() => {
  readRegistry.clear();
  if ((readJson as any)?.mock?.clear) (readJson as any).mock.clear();
  if ((readJsonSync as any)?.mock?.clear) (readJsonSync as any).mock.clear();
});

// helpers
const initFixture = initFixtureFactory(import.meta.dirname);

// Serialize the JSONError output to be more human readable
expect.addSnapshotSerializer({
  serialize(str: string) {
    return stripVTControlCharacters(str).replace(/Error in: .*lerna\.json/, 'Error in: normalized/path/to/lerna.json');
  },
  test(val: string) {
    return val != null && typeof val === 'string' && val.includes('Error in: ');
  },
});

describe('npm classic lock file', () => {
  test('updateLockfileVersion with lockfile v1', async () => {
    const cwd = await initFixture('lockfile-leaf');
    const [pkg] = await Project.getPackages(cwd);

    pkg.version = '2.0.0';

    const returnedLockfilePath = await updateClassicLockfileVersion(pkg as unknown as Package);

    expect(returnedLockfilePath).toBe(join(pkg.location, 'package-lock.json'));
    // ensure we read the package manifest(s) during the flow (path-based)
    const mapped = new Set<string>();
    for (const p of Array.from(readRegistry)) {
      const rel = p.split(/\\|\//).filter(Boolean);
      const idx = rel.indexOf('packages');
      if (idx !== -1 && rel[idx + 1]) {
        mapped.add(`/packages/${rel[idx + 1]}`);
      } else {
        mapped.add('/');
      }
    }
    expect(Array.from(mapped).sort()).toStrictEqual(['/packages/package-1']);
    expect(readJsonSync(returnedLockfilePath as string)).toHaveProperty('version', '2.0.0');
  });

  test('updateClassicLockfileVersion with lockfile v2', async () => {
    const cwd = await initFixture('lockfile-leaf-v2');
    const [pkg] = await Project.getPackages(cwd);

    pkg.version = '2.0.0';
    pkg.dependencies['package-1'] = '^2.0.0';
    pkg.devDependencies['package-2'] = '3.0.0';

    const returnedLockfilePath = await updateClassicLockfileVersion(pkg as unknown as Package);

    const updatedLockfile = readJsonSync(returnedLockfilePath as string);
    expect(returnedLockfilePath).toBe(join(pkg.location, 'package-lock.json'));
    // ensure we read the package manifest(s) during the flow (path-based)
    const mapped = new Set<string>();
    for (const p of Array.from(readRegistry)) {
      const rel = p.split(/\\|\//).filter(Boolean);
      const idx = rel.indexOf('packages');
      if (idx !== -1 && rel[idx + 1]) {
        mapped.add(`/packages/${rel[idx + 1]}`);
      } else {
        mapped.add('/');
      }
    }
    expect(Array.from(mapped).sort()).toStrictEqual(['/packages/package-1']);
    expect(updatedLockfile).toHaveProperty('version', '2.0.0');
    expect(updatedLockfile.packages[''].dependencies['package-1']).toBe('^2.0.0');
    expect(updatedLockfile.packages[''].dependencies['tiny-tarball']).toBe('^1.0.0');
    expect(updatedLockfile.packages[''].devDependencies['package-2']).toBe('3.0.0');
  });

  test('updateClassicLockfileVersion without sibling lockfile', async () => {
    const cwd = await initFixture('lifecycle', false);
    const [pkg] = await Project.getPackages(cwd);

    pkg.version = '1.1.0';

    // simulate missing sibling lockfile by making readJson reject
    (readJson as Mock).mockRejectedValueOnce(Object.assign(new Error('file not found'), { code: 'ENOENT' }));

    const returnedLockfilePath = await updateClassicLockfileVersion(pkg as unknown as Package);

    expect(returnedLockfilePath).toBeUndefined();
    expect(pathExistsSync(join(pkg.location, 'package-lock.json'))).toBe(false);
  });
});

describe('npm modern lock file', () => {
  it.each(['', '^', '~'])('preserves the %j dependency prefix', (prefix) => {
    const lockfile = { dependencies: { local: `${prefix}1.0.0` } };
    updateNpmLockFileVersion2(lockfile, 'local', '2.0.0');
    expect(lockfile.dependencies.local).toBe(`${prefix}2.0.0`);
  });

  test('only updates dependency ranges and not other fields keyed by the package name', () => {
    const lockfile = {
      packages: {
        'packages/local': { version: '1.0.0', bin: { local: 'cli.js' } },
        'packages/other': { dependencies: { local: '^1.0.0' }, peerDependencies: { local: '>=1.0.0' } },
      },
      dependencies: { other: { requires: { local: '^1.0.0' } } },
    };
    updateNpmLockFileVersion2(lockfile, 'local', '2.0.0');
    expect(lockfile).toEqual({
      packages: {
        'packages/local': { version: '1.0.0', bin: { local: 'cli.js' } },
        'packages/other': { dependencies: { local: '^2.0.0' }, peerDependencies: { local: '>=1.0.0' } },
      },
      dependencies: { other: { requires: { local: '^2.0.0' } } },
    });
  });

  test('updates the package entry that npm writes without a name when it matches the folder', () => {
    const rootPath = resolve('/root');
    const pkg = new Package(
      { name: 'local', version: '2.0.0', bin: { local: 'cli.js' }, peerDependencies: { other: '^2.0.0' } } as any,
      join(rootPath, 'packages', 'local'),
      rootPath
    );
    const lockfile = {
      packages: {
        '': { name: 'root' },
        'node_modules/local': { resolved: 'packages/local', link: true },
        'packages/local': { version: '1.0.0', bin: { local: 'cli.js' }, peerDependencies: { other: '^1.0.0' } },
      },
    };
    updateTempModernLockfileVersion(pkg, lockfile);
    expect(lockfile.packages).toEqual({
      '': { name: 'root' },
      'node_modules/local': { resolved: 'packages/local', link: true },
      'packages/local': { version: '2.0.0', bin: { local: 'cli.js' }, peerDependencies: { other: '^2.0.0' } },
    });
  });

  test.each([
    ['dependency first', ['lib', 'plugin']],
    ['dependent first', ['plugin', 'lib']],
  ])('keeps the peer range of a workspace package when both are updated, %s', (_, order) => {
    const rootPath = resolve('/root');
    const createPackage = (manifest: any) => new Package(manifest, join(rootPath, 'packages', manifest.name), rootPath);
    const packages: Record<string, Package> = {
      lib: createPackage({ name: 'lib', version: '2.0.0' }),
      plugin: createPackage({ name: 'plugin', version: '2.0.0', peerDependencies: { lib: '>=1.5.0' } }),
    };
    const lockfile = {
      packages: {
        'packages/lib': { version: '1.0.0' },
        'packages/plugin': { version: '1.0.0', peerDependencies: { lib: '>=1.0.0' } },
      },
    };
    for (const name of order) {
      updateTempModernLockfileVersion(packages[name], lockfile);
    }
    expect(lockfile.packages).toEqual({
      'packages/lib': { version: '2.0.0' },
      'packages/plugin': { version: '2.0.0', peerDependencies: { lib: '>=1.5.0' } },
    });
  });

  test('updateModernLockfileVersion v2 in project root', async () => {
    const mockVersion = '2.4.0';
    const cwd = await initFixture('lockfile-version2');
    const rootLockFilePath = join(cwd, 'package-lock.json');
    const packages = await Project.getPackages(cwd);

    const lockFileOutput = await loadPackageLockFileWhenExists(cwd);
    if (lockFileOutput!.json) {
      for (const pkg of packages) {
        pkg.version = mockVersion;
        updateTempModernLockfileVersion(pkg as unknown as Package, lockFileOutput!.json);
      }
      await saveUpdatedLockJsonFile(lockFileOutput!.path, lockFileOutput!.json);
    }

    expect(readJsonSync(rootLockFilePath)).toEqual({
      dependencies: {
        '@my-workspace/package-1': {
          requires: { 'tiny-tarball': '^1.0.0' },
          version: 'file:packages/package-1',
        },
        '@my-workspace/package-2': {
          requires: { '@my-workspace/package-1': '^2.4.0' },
          version: 'file:packages/package-2',
        },
      },
      lockfileVersion: 2,
      name: 'my-workspace',
      packages: {
        '': {
          license: 'MIT',
          name: 'my-workspace',
          workspaces: ['./packages/package-1', './packages/package-2'],
        },
        'node_modules/package-1': {
          link: true,
          resolved: 'packages/package-1',
        },
        'node_modules/package-2': {
          link: true,
          resolved: 'packages/package-2',
        },
        'packages/package-1': {
          license: 'MIT',
          name: '@my-workspace/package-1',
          'tiny-tarball': {
            integrity: 'sha1-u/EC1a5zr+LFUyleD7AiMCFvZbE=',
            resolved: 'https://registry.npmjs.org/tiny-tarball/-/tiny-tarball-1.0.0.tgz',
            version: '1.0.0',
          },
          version: '2.4.0',
        },
        'packages/package-2': {
          dependencies: { '@my-workspace/package-1': '^2.4.0' },
          license: 'MIT',
          name: '@my-workspace/package-2',
          version: '2.4.0',
        },
      },
      requires: true,
    });
  });
});

describe('lockfile errors', () => {
  it.each(['EACCES', 'EJSONPARSE'])('propagates %s when reading root and package lockfiles', async (code) => {
    const error = Object.assign(new Error('cannot read lockfile'), { code });
    (readJson as Mock).mockRejectedValueOnce(error);
    await expect(loadPackageLockFileWhenExists('.')).rejects.toBe(error);
    (readJson as Mock).mockRejectedValueOnce(error);
    await expect(updateClassicLockfileVersion({ location: '.' } as Package)).rejects.toBe(error);
  });

  it('allows a missing root lockfile', async () => {
    (readJson as Mock).mockRejectedValueOnce(Object.assign(new Error('missing'), { code: 'ENOENT' }));
    await expect(loadPackageLockFileWhenExists('.')).resolves.toBeUndefined();
  });

  it('propagates failed writes for root and package lockfiles', async () => {
    const error = Object.assign(new Error('cannot write lockfile'), { code: 'EACCES' });
    (writeJsonFile as Mock).mockRejectedValueOnce(error);
    await expect(saveUpdatedLockJsonFile('package-lock.json', {})).rejects.toBe(error);
    (readJson as Mock).mockResolvedValueOnce({ version: '1.0.0' });
    (writeJsonFile as Mock).mockRejectedValueOnce(error);
    await expect(updateClassicLockfileVersion({ location: '.', version: '2.0.0' } as Package)).rejects.toBe(error);
  });
});

describe('validateFileExists() method', () => {
  it(`should return true when file exist`, async () => {
    const cwd = await initFixture('lockfile-version2');
    const exists = await validateFileExists(join(cwd, 'package-lock.json'));

    expect(exists).toBe(true);
  });

  it(`should return false when file does not exist`, async () => {
    const cwd = await initFixture('lockfile-version2');
    const exists = await validateFileExists(join(cwd, 'wrong-file.json'));

    expect(exists).toBe(false);
  });
});

describe('pnpm client', () => {
  it('should log an error when lockfile is not located under project root', async () => {
    (execPackageManager as Mock).mockImplementationOnce(() => false);
    const logSpy = vi.spyOn(log, 'error');
    const cwd = await initFixture('lockfile-version2');

    const lockFileOutput = await runInstallLockFileOnly('pnpm', cwd, { npmClientArgs: [] });

    expect(logSpy).toHaveBeenCalledWith(
      'lock',
      expect.stringContaining(`we could not sync neither locate "pnpm-lock.yaml" by using "pnpm" client at location ${cwd}`)
    );
    expect(lockFileOutput).toBe(undefined);
  });

  it(`should update project root lockfile by calling client script "pnpm install --package-lock-only"`, async () => {
    vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
    (execPackageManager as Mock).mockImplementationOnce(() => true);
    const cwd = await initFixture('lockfile-version2');

    const lockFileOutput = await runInstallLockFileOnly('pnpm', cwd, { npmClientArgs: [] });

    expect(execPackageManager).toHaveBeenCalledWith('pnpm', ['install', '--lockfile-only', '--ignore-scripts'], { cwd });
    expect(lockFileOutput).toBe('pnpm-lock.yaml');
  });

  it(`should update project root lockfile by calling client script "pnpm install --package-lock-only" with extra npm client arguments when provided`, async () => {
    vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
    (execPackageManager as Mock).mockImplementationOnce(() => true);
    const cwd = await initFixture('lockfile-version2');

    const lockFileOutput = await runInstallLockFileOnly('pnpm', cwd, { npmClientArgs: ['--frozen-lockfile'] });

    expect(execPackageManager).toHaveBeenCalled();
    expect(execPackageManager).toHaveBeenCalledWith('pnpm', ['install', '--lockfile-only', '--ignore-scripts', '--frozen-lockfile'], { cwd });
    expect(lockFileOutput).toBe('pnpm-lock.yaml');
  });
});

describe('bun client', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('should log an error when lockfile is not located under project root', async () => {
    (execPackageManager as Mock).mockImplementationOnce(() => false);
    const logSpy = vi.spyOn(log, 'error');
    const cwd = await initFixture('lockfile-version2');

    const lockFileOutput = await runInstallLockFileOnly('bun', cwd, { npmClientArgs: [] });

    expect(logSpy).toHaveBeenCalledWith(
      'lock',
      expect.stringContaining(`we could not sync neither locate "bun.lock" by using "bun" client at location ${cwd}`)
    );
    expect(lockFileOutput).toBe(undefined);
  });

  it(`should update project root lockfile by calling client script "bun install --lockfile-only --ignore-scripts"`, async () => {
    vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
    (execPackageManager as Mock).mockImplementationOnce(() => true);
    const cwd = await initFixture('lockfile-bun');

    const lockFileOutput = await runInstallLockFileOnly('bun', cwd, { npmClientArgs: [] });

    expect(execPackageManager).toHaveBeenCalledWith('bun', ['install', '--lockfile-only', '--ignore-scripts'], { cwd });
    expect(lockFileOutput).toBe('bun.lock');
  });

  it(`should update project root lockfile by calling client script "bun install --lockfile-only --ignore-scripts" with extra npm client arguments when provided`, async () => {
    vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
    (execPackageManager as Mock).mockImplementationOnce(() => true);
    const cwd = await initFixture('lockfile-bun');

    const lockFileOutput = await runInstallLockFileOnly('bun', cwd, { npmClientArgs: ['--frozen-lockfile'] });

    expect(execPackageManager).toHaveBeenCalled();
    expect(execPackageManager).toHaveBeenCalledWith('bun', ['install', '--lockfile-only', '--ignore-scripts', '--frozen-lockfile'], { cwd });
    expect(lockFileOutput).toBe('bun.lock');
  });
});

describe('run install lockfile-only', () => {
  describe('npm client', () => {
    beforeEach(() => {
      (execPackageManagerSync as Mock).mockReturnValue('10.0.0');
    });

    it(`should update project root lockfile by calling npm script "npm install --package-lock-only --ignore-scripts"`, async () => {
      vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
      (execPackageManager as Mock).mockImplementationOnce(() => true);
      const cwd = await initFixture('lockfile-version2');

      const lockFileOutput = await runInstallLockFileOnly('npm', cwd, { npmClientArgs: [] });

      expect(execPackageManagerSync).toHaveBeenCalledWith('npm', ['--version']);
      expect(execPackageManager).toHaveBeenCalledWith('npm', ['install', '--package-lock-only', '--ignore-scripts'], { cwd });
      expect(lockFileOutput).toBe('package-lock.json');
    });

    it(`should update project root lockfile by calling npm script "npm install --package-lock-only" without running npm scripts when --run-scripts-on-lockfile-update is enabled`, async () => {
      vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
      (execPackageManager as Mock).mockImplementationOnce(() => true);
      const cwd = await initFixture('lockfile-version2');

      const lockFileOutput = await runInstallLockFileOnly('npm', cwd, { npmClientArgs: [], runScriptsOnLockfileUpdate: true });

      expect(execPackageManagerSync).toHaveBeenCalledWith('npm', ['--version']);
      expect(execPackageManager).toHaveBeenCalledWith('npm', ['install', '--package-lock-only'], { cwd });
      expect(lockFileOutput).toBe('package-lock.json');
    });

    it(`should update project root lockfile by calling npm script "npm install --package-lock-only" with extra npm client arguments when provided`, async () => {
      vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
      (execPackageManager as Mock).mockImplementationOnce(() => true);
      const cwd = await initFixture('lockfile-version2');

      const lockFileOutput = await runInstallLockFileOnly('npm', cwd, {
        npmClientArgs: ['--legacy-peer-deps'],
        runScriptsOnLockfileUpdate: false,
      });

      expect(execPackageManagerSync).toHaveBeenCalledWith('npm', ['--version']);
      expect(execPackageManager).toHaveBeenCalledWith('npm', ['install', '--package-lock-only', '--ignore-scripts', '--legacy-peer-deps'], { cwd });
      expect(lockFileOutput).toBe('package-lock.json');
    });

    it(`should update project root lockfile by calling npm script "npm install --legacy-peer-deps,--force" with multiple npm client arguments provided as CSV`, async () => {
      vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
      (execPackageManager as Mock).mockImplementationOnce(() => true);
      const cwd = await initFixture('lockfile-version2');

      const lockFileOutput = await runInstallLockFileOnly('npm', cwd, { npmClientArgs: ['--legacy-peer-deps,--force'] });

      expect(execPackageManagerSync).toHaveBeenCalledWith('npm', ['--version']);
      expect(execPackageManager).toHaveBeenCalledWith(
        'npm',
        ['install', '--package-lock-only', '--ignore-scripts', '--legacy-peer-deps', '--force'],
        {
          cwd,
        }
      );
      expect(lockFileOutput).toBe('package-lock.json');
    });
  });

  describe('yarn client', () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it(`should NOT update project root lockfile when yarn version is 1.0.0 and is below 2.0.0`, async () => {
      (execPackageManagerSync as any).mockReturnValueOnce('1.0.0');
      vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
      (execPackageManager as Mock).mockImplementationOnce(() => true);
      const cwd = await initFixture('lockfile-version2');

      await runInstallLockFileOnly('yarn', cwd, { npmClientArgs: [] });

      expect(execPackageManagerSync).toHaveBeenCalledWith('yarn', ['--version']);
      expect(execPackageManager).not.toHaveBeenCalled();
    });

    it(`should update project root lockfile by calling client script "yarn install --package-lock-only"`, async () => {
      (execPackageManagerSync as any).mockReturnValueOnce('3.0.0');
      vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
      (execPackageManager as Mock).mockImplementationOnce(() => true);
      const cwd = await initFixture('lockfile-version2');

      const lockFileOutput = await runInstallLockFileOnly('yarn', cwd, { npmClientArgs: [] });

      expect(execPackageManagerSync).toHaveBeenCalledWith('yarn', ['--version']);
      expect(execPackageManager).toHaveBeenCalledWith('yarn', ['install', '--mode', 'update-lockfile'], {
        cwd,
        env: {
          ...process.env,
          YARN_ENABLE_SCRIPTS: 'false',
        },
      });
      expect(lockFileOutput).toBe('yarn.lock');
    });

    it(`should update project root lockfile by calling client script "yarn install --package-lock-only" with extra npm client arguments when provided`, async () => {
      (execPackageManagerSync as any).mockReturnValueOnce('4.0.0');
      vi.spyOn(fsPromises, 'access').mockResolvedValue(true as any);
      (execPackageManager as Mock).mockImplementationOnce(() => true);
      const cwd = await initFixture('lockfile-version2');

      const lockFileOutput = await runInstallLockFileOnly('yarn', cwd, { npmClientArgs: ['--check-files'] });

      expect(execPackageManagerSync).toHaveBeenCalledWith('yarn', ['--version']);
      expect(execPackageManager).toHaveBeenCalledWith('yarn', ['install', '--mode', 'update-lockfile', '--check-files'], {
        cwd,
        env: {
          ...process.env,
          YARN_ENABLE_SCRIPTS: 'false',
        },
      });
      expect(lockFileOutput).toBe('yarn.lock');
    });
  });
});
