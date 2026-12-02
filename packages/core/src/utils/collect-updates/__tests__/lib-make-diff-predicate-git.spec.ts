import { join } from 'node:path';

import { gitAdd, gitCheckout, gitCommit, initFixtureFactory } from '@lerna-test/helpers';
import { describe, expect, test } from 'vitest';

import type { PackageGraphNode } from '../../../package-graph/lib/package-graph-node.js';
import { outputFile } from '../../fs-utils.js';
import { makeDiffPredicate } from '../lib/make-diff-predicate.js';

const initFixture = initFixtureFactory(import.meta.dirname);

function createNode(location: string, name = 'pkg') {
  return { name, location, localDependencies: new Map(), externalDependencies: new Map() } as unknown as PackageGraphNode;
}

describe('makeDiffPredicate() with real git', () => {
  test('disambiguates a committish that matches a directory name', async () => {
    const cwd = await initFixture('normal');

    await gitCheckout(cwd, ['-b', 'packages']);
    await gitCheckout(cwd, ['main']);

    await outputFile(join(cwd, 'packages/package-1/index.js'), 'module.exports = 1;\n');
    await gitAdd(cwd, '.');
    await gitCommit(cwd, 'feat: update package-1');

    const hasDiff = makeDiffPredicate('packages', { cwd }, undefined, [], {});

    expect(hasDiff(createNode(join(cwd, 'packages/package-1'), 'package-1'))).toBe(true);
    expect(hasDiff(createNode(join(cwd, 'packages/package-2'), 'package-2'))).toBe(false);
  });

  test('fails when committish matches only a directory and is not a valid revision', async () => {
    const cwd = await initFixture('normal');

    const hasDiff = makeDiffPredicate('packages', { cwd }, undefined, [], {});

    expect(() => hasDiff(createNode(join(cwd, 'packages/package-1'), 'package-1'))).toThrow(/bad revision|unknown revision/i);
  });
});
