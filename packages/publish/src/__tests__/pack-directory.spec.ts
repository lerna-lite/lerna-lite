import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { Package } from '@lerna-lite/core';
import { log } from '@lerna-lite/npmlog';
import Arborist from '@npmcli/arborist';
import packlist from 'npm-packlist';
import { list } from 'tar';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { packDirectory } from '../lib/pack-directory.js';

vi.mock('npm-packlist', async (importOriginal) => {
  const { default: actualPacklist } = await importOriginal<{ default: typeof packlist }>();
  return { default: vi.fn(actualPacklist) };
});

const tempDirs: string[] = [];
const arboristOptions = { ignoreMissing: true };

afterEach(async () => {
  vi.clearAllMocks();
  await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
});

/** Create a package with an installed `dep` dependency in its node_modules. */
async function createPackage(manifest: Record<string, unknown> = {}) {
  // a symlinked root (e.g. macOS tmpdir) would be loaded as an Arborist Link node
  const location = await realpath(await mkdtemp(join(tmpdir(), 'lerna-pack-directory-')));
  tempDirs.push(location);
  const depLocation = join(location, 'node_modules/dep');
  await mkdir(depLocation, { recursive: true });
  await writeFile(join(depLocation, 'package.json'), JSON.stringify({ name: 'dep', version: '1.0.0' }));
  await writeFile(join(depLocation, 'index.js'), '');
  await writeFile(join(location, 'index.js'), '');
  await writeFile(join(location, 'package.json'), JSON.stringify({ name: 'pkg', version: '1.0.0', dependencies: { dep: '^1.0.0' }, ...manifest }));

  return Package.lazy(location);
}

/** Write a current npm hidden lockfile, which Arborist loads instead of walking node_modules. */
async function writeHiddenLockfile(location: string) {
  const lockfile = { name: 'pkg', version: '1.0.0', lockfileVersion: 3, requires: true, packages: { 'node_modules/dep': { version: '1.0.0' } } };
  await writeFile(join(location, 'node_modules/.package-lock.json'), JSON.stringify(lockfile));
}

/** Pack the package and list its tarball entries in archive order. */
async function packAndListTarball(pkg: Package) {
  const packed = await packDirectory(pkg, pkg.location, { log }, arboristOptions);
  tempDirs.push(dirname(packed.tarFilePath));
  const entries: string[] = [];
  await list({ file: packed.tarFilePath, onReadEntry: (entry) => entries.push(entry.path) });

  return entries;
}

/** List the entries packed from the full dependency tree, as when every installed dependency is loaded. */
async function listFullTreeEntries(pkg: Package) {
  const { default: actualPacklist } = await vi.importActual<{ default: typeof packlist }>('npm-packlist');
  const fullTree = await new Arborist({ path: pkg.location }).loadActual({ ...arboristOptions });
  const files = await actualPacklist(fullTree);

  return files.map((file) => `package/${file}`);
}

describe('packDirectory', () => {
  it('does not load installed dependencies when the package does not bundle any', async () => {
    const pkg = await createPackage();
    const fullTreeEntries = await listFullTreeEntries(pkg);

    const entries = await packAndListTarball(pkg);

    const [[tree]] = vi.mocked(packlist).mock.calls;
    expect(tree.inventory.size).toBe(1);
    expect(entries).toEqual(fullTreeEntries);
  });

  it('does not load installed dependencies from a current hidden lockfile when the package does not bundle any', async () => {
    const pkg = await createPackage();
    await writeHiddenLockfile(pkg.location);
    const fullTreeEntries = await listFullTreeEntries(pkg);

    const entries = await packAndListTarball(pkg);

    const [[tree]] = vi.mocked(packlist).mock.calls;
    expect(tree.inventory.size).toBe(1);
    expect(entries).toEqual(fullTreeEntries);
  });

  it.each([{ bundleDependencies: ['dep'] }, { bundledDependencies: ['dep'] }, { bundleDependencies: true }])(
    'packs bundled dependencies declared with %j in the same order as the full dependency tree',
    async (bundleField) => {
      const pkg = await createPackage(bundleField);
      const fullTreeEntries = await listFullTreeEntries(pkg);

      const entries = await packAndListTarball(pkg);

      expect(entries).toEqual(fullTreeEntries);
      expect(entries).toContain('package/node_modules/dep/index.js');
    }
  );
});
