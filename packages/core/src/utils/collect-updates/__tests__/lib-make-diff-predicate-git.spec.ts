import { rename, unlink } from 'node:fs/promises';
import { join } from 'node:path';

import { gitAdd, gitCheckout, gitCommit, initFixtureFactory } from '@lerna-test/helpers';
import { describe, expect, test, vi } from 'vitest';

import { execSync } from '../../../child-process.js';
import type { PackageGraphNode } from '../../../package-graph/lib/package-graph-node.js';
import { outputFile } from '../../fs-utils.js';
import { makeDiffPredicate } from '../lib/make-diff-predicate.js';

const initFixture = initFixtureFactory(import.meta.dirname);

function createNode(location: string, name = 'pkg') {
  return { name, location, localDependencies: new Map(), externalDependencies: new Map() } as unknown as PackageGraphNode;
}

describe('makeDiffPredicate() with real git', () => {
  test('uses literal package paths and package-scoped rename pairing at either buffer size', async () => {
    const cwd = await initFixture('normal');
    const pkg = join(cwd, 'packages/pkg[1]');
    const other = join(cwd, 'other/new.md');
    execSync('git', ['config', 'diff.renames', 'true'], { cwd });
    await outputFile(other, 'identical\n');
    await outputFile(join(pkg, 'old.js'), 'identical\n');
    await gitAdd(cwd, '.');
    await gitCommit(cwd, 'add identical rename sources');
    await unlink(other);
    await rename(join(pkg, 'old.js'), join(pkg, 'new.md'));
    // A glob pathspec for pkg[1] would also include this sibling file.
    await outputFile(join(cwd, 'packages/pkg1'), 'unrelated');
    await Promise.all(Array.from({ length: 100 }, (_, i) => outputFile(join(cwd, `other/extra-file-${i}`), 'extra')));
    await gitAdd(cwd, '.');

    for (const maxBuffer of [65536, 1024]) {
      const hasDiff = makeDiffPredicate('HEAD', { cwd, maxBuffer }, ['*.md'], [], {});
      expect(hasDiff(createNode(pkg))).toBe(false);
    }
  }, 30_000);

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

  test('falls back to scoped per-package diff when changes outside packages exceed maxBuffer', async () => {
    const cwd = await initFixture('normal');

    await outputFile(join(cwd, 'packages/package-1/index.js'), 'module.exports = 1;\n');
    await Promise.all(
      Array.from({ length: 120 }, (_, i) =>
        outputFile(join(cwd, `outside/unrelated-directory/changed-file-${String(i).padStart(3, '0')}.txt`), `${i}\n`)
      )
    );
    await gitAdd(cwd, '.');
    await gitCommit(cwd, 'feat: change package-1 and many files outside packages');

    // sanity check: repository-wide diff exceeds maxBuffer
    expect(() => execSync('git', ['diff', '--name-only', '-z', 'HEAD~1', '--'], { cwd, maxBuffer: 1024 })).toThrow(/ENOBUFS/);

    const hasDiff = makeDiffPredicate('HEAD~1', { cwd, maxBuffer: 1024 }, undefined, [], {});

    expect(hasDiff(createNode(join(cwd, 'packages/package-1'), 'package-1'))).toBe(true);
    expect(hasDiff(createNode(join(cwd, 'packages/package-2'), 'package-2'))).toBe(false);

    // git doesn't parse pathspec magic such as `:(literal)` when GIT_LITERAL_PATHSPECS is enabled
    vi.stubEnv('GIT_LITERAL_PATHSPECS', '1');
    try {
      const hasLiteralDiff = makeDiffPredicate('HEAD~1', { cwd, maxBuffer: 1024 }, undefined, [], {});
      expect(hasLiteralDiff(createNode(join(cwd, 'packages/package-1'), 'package-1'))).toBe(true);
      expect(hasLiteralDiff(createNode(join(cwd, 'packages/package-2'), 'package-2'))).toBe(false);
    } finally {
      vi.unstubAllEnvs();
    }
  }, 30_000);

  test('applies ignore patterns to rename destinations within a package and to both sides across packages', async () => {
    const cwd = await initFixture('normal');
    const first = join(cwd, 'packages/package-1');
    const second = join(cwd, 'packages/package-2');
    execSync('git', ['config', 'diff.renames', 'true'], { cwd });
    await outputFile(join(first, 'local.js'), 'local content\n');
    await outputFile(join(first, 'moved.js'), 'different content\n');
    await gitAdd(cwd, '.');
    await gitCommit(cwd, 'feat: add original files');

    await rename(join(first, 'local.js'), join(first, 'local.md'));
    await rename(join(first, 'moved.js'), join(second, 'moved.md'));
    await gitAdd(cwd, '.');

    const hasDiff = makeDiffPredicate('HEAD', { cwd }, undefined, [], {});
    expect(hasDiff(createNode(first))).toBe(true);
    expect(hasDiff(createNode(second))).toBe(true);

    const ignoreMarkdown = makeDiffPredicate('HEAD', { cwd }, ['*.md'], [], {});
    expect(ignoreMarkdown(createNode(first))).toBe(true);
    expect(ignoreMarkdown(createNode(second))).toBe(false);

    const ignoreMarkdownAndMoved = makeDiffPredicate('HEAD', { cwd }, ['*.md', 'moved.js'], [], {});
    expect(ignoreMarkdownAndMoved(createNode(first))).toBe(false);
  });

  test('keeps a workspace-root package scoped to its Git subdirectory at either buffer size', async () => {
    const root = await initFixture('normal');
    const cwd = join(root, 'packages/package-1');
    await Promise.all(Array.from({ length: 40 }, (_, i) => outputFile(join(root, `outside/unrelated-directory/changed-file-${i}.txt`), `${i}\n`)));
    await gitAdd(root, '.');
    expect(() => execSync('git', ['diff', '--name-status', '-z', 'HEAD', '--'], { cwd, maxBuffer: 1024 })).toThrow(/ENOBUFS/);
    for (const maxBuffer of [1024, 65536]) {
      const hasDiff = makeDiffPredicate('HEAD', { cwd, maxBuffer }, undefined, [], {});
      expect(hasDiff(createNode(cwd))).toBe(false);
    }
  });
});
