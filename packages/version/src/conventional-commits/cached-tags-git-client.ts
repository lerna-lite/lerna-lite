import { ConventionalGitClient, type GitLogTagsParams } from '@conventional-changelog/git-client';

/**
 * Conventional git client which scans the repository tags only once.
 *
 * Reading tags walks the entire git history (`git log --decorate --date-order`), which is slow on large repositories
 * and is otherwise repeated for every versioned package (for its version bump recommendation and again for its changelog).
 * Suspend the cache while lifecycle scripts can change git refs.
 */
export class CachedTagsGitClient extends ConventionalGitClient {
  #tags?: Promise<string[]>;
  #cacheSuspended = false;

  clearCache(): void {
    this.#tags = undefined;
  }

  suspendCache(): () => void {
    this.clearCache();
    this.#cacheSuspended = true;
    return () => {
      this.#cacheSuspended = false;
    };
  }

  override async *getTags(params: GitLogTagsParams = {}): AsyncGenerator<string, void, unknown> {
    const isCustomScan = Object.values(params).some((value) => value !== undefined);
    if (this.#cacheSuspended || isCustomScan) {
      yield* super.getTags(params);
      return;
    }

    const tags = (this.#tags ??= collect(super.getTags()));
    yield* await tags;
  }
}

async function collect<T>(iterable: AsyncIterable<T>): Promise<T[]> {
  const items: T[] = [];
  for await (const item of iterable) {
    items.push(item);
  }
  return items;
}
