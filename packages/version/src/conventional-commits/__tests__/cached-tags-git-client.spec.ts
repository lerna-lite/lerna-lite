import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ConventionalGitClient } from '@conventional-changelog/git-client';
import { gitAdd, gitCommit, gitTag, initFixtureFactory } from '@lerna-test/helpers';
import { describe, expect, it, vi } from 'vitest';

import { CachedTagsGitClient } from '../cached-tags-git-client.js';

const initFixture = initFixtureFactory(import.meta.dirname);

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
});
