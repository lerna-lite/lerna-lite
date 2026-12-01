import { ConventionalGitClient, type GitLogTagsParams } from '@conventional-changelog/git-client';

/**
 * Conventional git client which scans the repository tags only once.
 *
 * Reading tags walks the entire git history (`git log --decorate --date-order`), which is slow on large repositories
 * and is otherwise repeated for every versioned package (for its version bump recommendation and again for its changelog).
 * The memoized tags are only valid until new tags are created, so an instance must not outlive a single version run.
 */
export class CachedTagsGitClient extends ConventionalGitClient {
  #tags?: Promise<string[]>;

  override async *getTags(params: GitLogTagsParams = {}): AsyncGenerator<string, void, unknown> {
    const isCustomScan = Object.values(params).some((value) => value !== undefined);
    if (isCustomScan) {
      yield* super.getTags(params);
      return;
    }

    this.#tags ??= collect(super.getTags());
    yield* await this.#tags;
  }
}

async function collect<T>(iterable: AsyncIterable<T>): Promise<T[]> {
  const items: T[] = [];
  for await (const item of iterable) {
    items.push(item);
  }
  return items;
}
