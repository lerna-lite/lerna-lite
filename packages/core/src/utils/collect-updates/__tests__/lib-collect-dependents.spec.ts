import { expect, test } from 'vitest';

import { Package, PackageGraph } from '../../../index.js';
import buildGraph from '../__helpers__/build-graph.js';
import { collectDependents } from '../lib/collect-dependents.js';

test('source node (dag)', () => {
  const graph = buildGraph();
  const candidates = new Set();

  candidates.add(graph.get('package-dag-1'));

  const result = collectDependents(candidates);

  expect(Array.from(result)).toEqual([
    expect.objectContaining({ name: 'package-dag-2a' }),
    expect.objectContaining({ name: 'package-dag-2b' }),
    expect.objectContaining({ name: 'package-dag-3' }),
  ]);
});

test('internal node (dag)', () => {
  const graph = buildGraph();
  const candidates = new Set();

  candidates.add(graph.get('package-dag-2a'));

  const result = collectDependents(candidates);

  expect(Array.from(result)).toEqual([expect.objectContaining({ name: 'package-dag-3' })]);
});

test('pendant node (dag)', () => {
  const graph = buildGraph();
  const candidates = new Set();

  candidates.add(graph.get('package-standalone'));

  const result = collectDependents(candidates);

  expect(Array.from(result)).toEqual([]);
});

test('source node (cycle)', () => {
  const graph = buildGraph();
  const candidates = new Set();

  candidates.add(graph.get('package-cycle-1'));

  const result = collectDependents(candidates);

  expect(Array.from(result)).toEqual([
    expect.objectContaining({ name: 'package-cycle-2' }),
    expect.objectContaining({ name: 'package-cycle-extraneous-1' }),
    expect.objectContaining({ name: 'package-cycle-extraneous-2' }),
  ]);
});

test('internal node (cycle)', () => {
  const graph = buildGraph();
  const candidates = new Set();

  candidates.add(graph.get('package-cycle-2'));

  const result = collectDependents(candidates);

  expect(Array.from(result)).toEqual([
    expect.objectContaining({ name: 'package-cycle-1' }),
    expect.objectContaining({ name: 'package-cycle-extraneous-2' }),
    // package-cycle-extraneous-1 was ignored
  ]);
});

test('excludeDevDependents skips dependents that only devDepend on the changed package', () => {
  const graph = buildGraph((pkg) => {
    if (pkg.name === 'package-dag-2b') {
      return { ...pkg, dependencies: undefined, devDependencies: { 'package-dag-1': 'workspace:*' } };
    }
    return pkg;
  });
  const candidates = new Set();
  candidates.add(graph.get('package-dag-1'));

  // default behaviour is unchanged: the devDependency dependent is still collected
  expect(Array.from(collectDependents(candidates)).map((node: any) => node.name)).toEqual(['package-dag-2a', 'package-dag-2b', 'package-dag-3']);

  const result = collectDependents(candidates, { excludeDevDependents: true });

  // package-dag-2b is only a devDependency dependent, package-dag-2a/3 are real dependency dependents
  expect(Array.from(result).map((node: any) => node.name)).toEqual(['package-dag-2a', 'package-dag-3']);
});

test('excludeDevDependents still follows a package that declares the dependency in dependencies and devDependencies', () => {
  const graph = buildGraph((pkg) => {
    if (pkg.name === 'package-dag-2b') {
      return { ...pkg, devDependencies: { 'package-dag-1': 'workspace:*' } };
    }
    return pkg;
  });
  const candidates = new Set();
  candidates.add(graph.get('package-dag-1'));

  const result = collectDependents(candidates, { excludeDevDependents: true });

  expect(Array.from(result).map((node: any) => node.name)).toEqual(['package-dag-2a', 'package-dag-2b', 'package-dag-3']);
});

test('excludeDevDependents does not collect a downstream package when its only path goes through a devDependency', () => {
  const graph = buildGraph((pkg) => {
    if (pkg.name === 'package-dag-1') {
      return { ...pkg };
    }
    if (pkg.name === 'package-dag-2a') {
      return { ...pkg, dependencies: undefined, devDependencies: { 'package-dag-1': 'workspace:*' } };
    }
    if (pkg.name === 'package-dag-3') {
      // only depends on package-dag-2a, never directly on package-dag-1
      return { ...pkg, dependencies: { 'package-dag-2a': '1.0.0' } };
    }
    if (pkg.name === 'package-dag-2b') {
      return { ...pkg, dependencies: { 'package-dag-1': '1.0.0' } };
    }
    return pkg;
  });
  const candidates = new Set();
  candidates.add(graph.get('package-dag-1'));

  // by default, package-dag-3 is reached through the package-dag-2a devDependency edge
  expect(Array.from(collectDependents(candidates)).map((node: any) => node.name)).toContain('package-dag-3');

  const result = collectDependents(candidates, { excludeDevDependents: true });

  // package-dag-2a is devDependency only and package-dag-3 is only reachable through it
  expect(Array.from(result).map((node: any) => node.name)).toEqual(['package-dag-2b']);
});

test('excludeDevDependents ignores a devDependency edge when checking for cycles', () => {
  // package-b depends on package-a, package-c depends on package-b, and package-a devDepends on package-b.
  // The devDependency edge closes a cycle that must not prevent package-c from being collected.
  const graph = new PackageGraph(
    [
      { name: 'package-a', version: '1.0.0', devDependencies: { 'package-b': 'workspace:*' } },
      { name: 'package-b', version: '1.0.0', dependencies: { 'package-a': '^1.0.0' } },
      { name: 'package-c', version: '1.0.0', dependencies: { 'package-b': '^1.0.0' } },
    ].map((json) => new Package(json, `/test/packages/${json.name}`, '/test'))
  );
  const candidates = new Set();
  candidates.add(graph.get('package-a'));

  const result = collectDependents(candidates, { excludeDevDependents: true });

  expect(Array.from(result).map((node: any) => node.name)).toEqual(['package-b', 'package-c']);
});

test.each([
  ['devDependencies', []],
  ['dependencies', ['package-b']],
  ['optionalDependencies', ['package-b']],
  ['peerDependencies', ['package-b']],
] as const)('excludeDevDependents treats an empty %s specifier as declared', (dependencyType, expected) => {
  const graph = new PackageGraph(
    [
      { name: 'package-a', version: '1.0.0' },
      {
        name: 'package-b',
        version: '1.0.0',
        devDependencies: { 'package-a': '*' },
        [dependencyType]: { 'package-a': '' },
      },
    ].map((json) => new Package(json, `/test/packages/${json.name}`, '/test'))
  );
  const candidates = new Set([graph.get('package-a')]);

  expect(Array.from(collectDependents(candidates, { excludeDevDependents: true }), (node: any) => node.name)).toEqual(expected);
});
