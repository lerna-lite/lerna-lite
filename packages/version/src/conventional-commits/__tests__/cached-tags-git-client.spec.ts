import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ConventionalGitClient } from '@conventional-changelog/git-client';
import type { VersionCommandOption } from '@lerna-lite/core';
import { commitChangeToPackage, getCommitMessage, gitAdd, gitCommit, gitTag, initFixtureFactory } from '@lerna-test/helpers';
import { describe, expect, it, vi } from 'vitest';
import yargParser from 'yargs-parser';

import { VersionCommand } from '../../version-command.js';
import { CachedTagsGitClient } from '../cached-tags-git-client.js';

const initFixture = initFixtureFactory(import.meta.dirname);

const createArgv = (cwd: string, ...args: string[]) => {
  args.unshift('version');
  const argv = yargParser(args);
  argv['$0'] = cwd;
  return argv as unknown as VersionCommandOption;
};

async function collect<T>(iterable: AsyncIterable<T>): Promise<T[]> {
  const items: T[] = [];
  for await (const item of iterable) {
    items.push(item);
  }
  return items;
}

async function initTaggedFixture() {
  const cwd = await initFixture('fixed');
  await gitTag(cwd, 'v1.0.0');
  await writeFile(join(cwd, 'release.txt'), 'second release');
  await gitAdd(cwd, 'release.txt');
  await gitCommit(cwd, 'feat: second release');
  await gitTag(cwd, 'v1.1.0');
  return cwd;
}

describe('CachedTagsGitClient', () => {
  it('reads fresh tags throughout a lifecycle script and resumes caching afterward', async () => {
    const cwd = await initTaggedFixture();
    const gitClient = new CachedTagsGitClient(cwd);
    expect(await gitClient.getLastSemverTag({ prefix: 'v' })).toBe('v1.1.0');

    const resumeCache = gitClient.suspendCache();
    expect(await gitClient.getLastSemverTag({ prefix: 'v' })).toBe('v1.1.0');
    await gitTag(cwd, 'v1.2.0');
    expect(await gitClient.getLastSemverTag({ prefix: 'v' })).toBe('v1.2.0');
    resumeCache();

    expect(await gitClient.getLastSemverTag({ prefix: 'v' })).toBe('v1.2.0');
    const execStreamSpy = vi.spyOn(gitClient, 'execStream');
    expect(await gitClient.getLastSemverTag({ prefix: 'v' })).toBe('v1.2.0');
    expect(execStreamSpy).not.toHaveBeenCalled();
  });

  it('scans the git history once for every semver tags read', async () => {
    const cwd = await initTaggedFixture();
    const gitClient = new CachedTagsGitClient(cwd);
    const execStreamSpy = vi.spyOn(gitClient, 'execStream');

    const [semverTags, lastSemverTag] = await Promise.all([
      collect(gitClient.getSemverTags({ prefix: 'v' })),
      gitClient.getLastSemverTag({ prefix: 'v' }),
    ]);

    expect(semverTags).toEqual(['v1.1.0', 'v1.0.0']);
    expect(lastSemverTag).toBe('v1.1.0');
    expect(await collect(gitClient.getTags())).toEqual(await collect(new ConventionalGitClient(cwd).getTags()));
    expect(execStreamSpy).toHaveBeenCalledTimes(1);
  });

  it('does not cache tags read with git log params', async () => {
    const cwd = await initTaggedFixture();
    const gitClient = new CachedTagsGitClient(cwd);
    const execStreamSpy = vi.spyOn(gitClient, 'execStream');

    expect(await collect(gitClient.getTags({ from: 'v1.0.0' }))).toEqual(['v1.1.0']);
    expect(await collect(gitClient.getTags())).toEqual(['v1.1.0', 'v1.0.0']);
    expect(execStreamSpy).toHaveBeenCalledTimes(2);
  });

  it('re-scans git tags after clearCache()', async () => {
    const cwd = await initTaggedFixture();
    const gitClient = new CachedTagsGitClient(cwd);
    const execStreamSpy = vi.spyOn(gitClient, 'execStream');

    expect(await collect(gitClient.getTags())).toEqual(['v1.1.0', 'v1.0.0']);

    await writeFile(join(cwd, 'third.txt'), 'third release');
    await gitAdd(cwd, 'third.txt');
    await gitCommit(cwd, 'feat: third release');
    await gitTag(cwd, 'v1.2.0');

    expect(await collect(gitClient.getTags())).toEqual(['v1.1.0', 'v1.0.0']);

    gitClient.clearCache();

    expect(await collect(gitClient.getTags())).toEqual(['v1.2.0', 'v1.1.0', 'v1.0.0']);
    expect(execStreamSpy).toHaveBeenCalledTimes(2);
  });
});

async function initPreversionTagFixture() {
  const cwd = await initFixture('fixed');

  await commitChangeToPackage(cwd, 'package-1', 'feat: before prior release', { beforePriorRelease: true });
  const priorReleaseSha = await getCommitMessage(cwd, '%H');

  await commitChangeToPackage(cwd, 'package-1', 'feat: after prior release', { afterPriorRelease: true });

  const rootPkgPath = join(cwd, 'package.json');
  const rootPkg = JSON.parse(await readFile(rootPkgPath, 'utf8'));
  rootPkg.scripts = {
    ...rootPkg.scripts,
    preversion: `git tag v1.0.0 ${priorReleaseSha}`,
  };
  await writeFile(rootPkgPath, JSON.stringify(rootPkg, null, 2) + '\n');
  await gitAdd(cwd, rootPkgPath);
  await gitCommit(cwd, 'chore: add preversion hook');

  return cwd;
}

describe('VersionCommand tag caching', () => {
  it('reads fresh tags for changelogs after a preversion hook updates git refs', async () => {
    const cwd = await initPreversionTagFixture();

    await new VersionCommand(createArgv(cwd, '--conventional-commits', '--yes', '--no-push'));

    const pkgChangelog = await readFile(join(cwd, 'packages/package-1/CHANGELOG.md'), 'utf8');
    const rootChangelog = await readFile(join(cwd, 'CHANGELOG.md'), 'utf8');

    expect(pkgChangelog).toContain('after prior release');
    expect(pkgChangelog).not.toContain('before prior release');
    expect(rootChangelog).toContain('after prior release');
    expect(rootChangelog).not.toContain('before prior release');
  });

  it('keeps the cached tag scan when --ignore-scripts skips lifecycle hooks', async () => {
    const cwd = await initPreversionTagFixture();

    const clearCacheSpy = vi.spyOn(CachedTagsGitClient.prototype, 'clearCache');
    try {
      await new VersionCommand(createArgv(cwd, '--conventional-commits', '--ignore-scripts', '--yes', '--no-push'));
      expect(clearCacheSpy).not.toHaveBeenCalled();
    } finally {
      clearCacheSpy.mockRestore();
    }
  });

  it('streams tags without draining the full history for a single recommendation with --no-changelog', async () => {
    const cwd = await initFixture('fixed');
    await gitTag(cwd, 'v1.0.0');
    await commitChangeToPackage(cwd, 'package-2', 'feat: single package change', { changed: true });

    let chunksConsumed = 0;
    const originalExecStream = Reflect.get(ConventionalGitClient.prototype, 'execStream') as ConventionalGitClient['execStream'];
    const execStreamSpy = vi.spyOn(ConventionalGitClient.prototype, 'execStream').mockImplementation(function (this: ConventionalGitClient, ...args) {
      if (args[0] === 'log' && args.includes('--decorate')) {
        return (async function* () {
          for (let i = 0; i < 100; i += 1) {
            chunksConsumed += 1;
            yield Buffer.from(
              i === 0 ? 'commit 0000000000000000000000000000000000000001 (tag: v1.0.0)\n' : `commit ${String(i + 1).padStart(40, '0')}\n`
            );
          }
        })();
      }
      return originalExecStream.apply(this, args);
    });

    try {
      const result = await new VersionCommand(
        createArgv(cwd, '--conventional-commits', '--no-changelog', '--yes', '--no-push', '--no-git-tag-version')
      );

      expect(result.updates).toHaveLength(1);
      expect(result.updatesVersions?.get('package-2')).toBe('1.1.0');
      expect(chunksConsumed).toBe(1);
    } finally {
      execStreamSpy.mockRestore();
    }
  });
});
