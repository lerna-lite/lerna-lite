import { expect, test } from 'vitest';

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

test('bumpDependents "all" (default) follows devDependencies edges', () => {
  const graph = buildGraph((pkg) => {
    if (pkg.name === 'package-dag-2b') {
      return { ...pkg, dependencies: undefined, devDependencies: { 'package-dag-1': 'workspace:*' } };
    }
    return pkg;
  });
  const candidates = new Set();
  candidates.add(graph.get('package-dag-1'));

  const result = collectDependents(candidates);

  expect(Array.from(result).map((node: any) => node.name)).toEqual(['package-dag-2a', 'package-dag-2b', 'package-dag-3']);
});

test('bumpDependents "dependencies" skips dependents that only devDepend on the changed package', () => {
  const graph = buildGraph((pkg) => {
    if (pkg.name === 'package-dag-2b') {
      return { ...pkg, dependencies: undefined, devDependencies: { 'package-dag-1': 'workspace:*' } };
    }
    return pkg;
  });
  const candidates = new Set();
  candidates.add(graph.get('package-dag-1'));

  const result = collectDependents(candidates, { bumpDependents: 'dependencies' });

  // package-dag-2b is only a devDependency dependent, package-dag-2a/3 are real dependency dependents
  expect(Array.from(result).map((node: any) => node.name)).toEqual(['package-dag-2a', 'package-dag-3']);
});

test('bumpDependents "dependencies" does not traverse through a devDependency edge', () => {
  const graph = buildGraph((pkg) => {
    if (pkg.name === 'package-dag-2a') {
      return { ...pkg, dependencies: undefined, devDependencies: { 'package-dag-1': 'workspace:*' } };
    }
    return pkg;
  });
  const candidates = new Set();
  candidates.add(graph.get('package-dag-1'));

  const result = collectDependents(candidates, { bumpDependents: 'dependencies' });

  // package-dag-2a is devDependency only, so package-dag-3 (which depends on package-dag-2a) is only reachable via package-dag-1 dependency edge
  expect(Array.from(result).map((node: any) => node.name)).toEqual(['package-dag-2b', 'package-dag-3']);
});
