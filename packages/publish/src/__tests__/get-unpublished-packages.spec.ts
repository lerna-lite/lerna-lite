import { PackageGraph, Project, type FetchConfig } from '@lerna-lite/core';
import { initFixtureFactory } from '@lerna-test/helpers';
import pacote from 'pacote';
import { expect, test, vi } from 'vitest';

import { getUnpublishedPackages } from '../lib/get-unpublished-packages.js';

vi.mock('pacote');

const initFixture = initFixtureFactory(import.meta.dirname);

(pacote as any).packument.mockImplementation(async (pkg: string) => {
  if (pkg === 'package-1') {
    return {
      versions: {},
    };
  }

  if (pkg === 'package-2') {
    return {
      versions: {
        '1.0.0': {},
      },
    };
  }

  throw new Error('package does not exist');
});

test('getUnpublishedPackages', async () => {
  const cwd = await initFixture('licenses-names');
  const packages = await Project.getPackages(cwd);
  const packageGraph = new PackageGraph(packages);

  const opts = {};
  const pkgs = await getUnpublishedPackages(packageGraph, opts as FetchConfig);

  expect((pacote as any).packument).toHaveBeenCalledWith('package-1', opts);
  expect(pkgs).toMatchInlineSnapshot(`
    [
      PackageGraphNode {
        "externalDependencies": Map {},
        "localDependencies": Map {},
        "localDependents": Map {},
        "name": "package-1",
      },
      PackageGraphNode {
        "externalDependencies": Map {},
        "localDependencies": Map {},
        "localDependents": Map {},
        "name": "package-3",
      },
      PackageGraphNode {
        "externalDependencies": Map {},
        "localDependencies": Map {},
        "localDependents": Map {},
        "name": "package-4",
      },
      PackageGraphNode {
        "externalDependencies": Map {},
        "localDependencies": Map {},
        "localDependents": Map {},
        "name": "package-5",
      },
    ]
  `);
});

test('getUnpublishedPackages with private package', async () => {
  const cwd = await initFixture('public-private');
  const packages = await Project.getPackages(cwd);
  const packageGraph = new PackageGraph(packages);

  const opts = {};
  const pkgs = await getUnpublishedPackages(packageGraph, opts as FetchConfig);

  expect((pacote as any).packument).toHaveBeenCalledWith('package-1', opts);
  expect(pkgs).toMatchInlineSnapshot(`
    [
      PackageGraphNode {
        "externalDependencies": Map {},
        "localDependencies": Map {},
        "localDependents": Map {},
        "name": "package-1",
      },
    ]
  `);
});

test('getUnpublishedPackages with strict-ssl = false', async () => {
  const cwd = await initFixture('public-private');
  const packages = await Project.getPackages(cwd);
  const packageGraph = new PackageGraph(packages);

  const opts = { 'strict-ssl': false };
  const pkgs = await getUnpublishedPackages(packageGraph, opts as unknown as FetchConfig);

  expect((pacote as any).packument).toHaveBeenCalledWith('package-1', { 'strict-ssl': false, strictSSL: false });
  expect(pkgs).toEqual([
    expect.objectContaining({
      name: 'package-1',
    }),
  ]);
});

test.each([
  { concurrency: undefined, expected: 4 },
  { concurrency: NaN, expected: 4 },
  { concurrency: 2, expected: 4 },
  { concurrency: 5, expected: 5 },
])('getUnpublishedPackages with concurrency = $concurrency looks up $expected packages at a time', async ({ concurrency, expected }) => {
  const cwd = await initFixture('relative-independent');
  const packages = await Project.getPackages(cwd);
  const packageGraph = new PackageGraph(packages);

  let inFlight = 0;
  let maxInFlight = 0;
  const trackInFlight = async () => {
    inFlight++;
    maxInFlight = Math.max(maxInFlight, inFlight);
    await new Promise((resolve) => setTimeout(resolve, 10));
    inFlight--;
    return { versions: {} };
  };

  let pkgs;
  await (pacote as any).packument.withImplementation(trackInFlight, async () => {
    pkgs = await getUnpublishedPackages(packageGraph, {} as FetchConfig, concurrency);
  });

  expect(maxInFlight).toBe(expected);
  expect(pkgs).toHaveLength(6);
});
