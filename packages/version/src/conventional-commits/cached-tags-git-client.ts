import { ConventionalGitClient, type GitLogTagsParams } from '@conventional-changelog/git-client';

/**
 * Conventional git client which scans the repository tags only once.
 *
 * Reading tags walks the entire git history (`git log --decorate --date-order`), which is slow on large repositories
 * and is otherwise repeated for every versioned package (for its version bump recommendation and again for its changelog).
 * Call {@link clearCache} after operations that may change git refs (such as lifecycle scripts).
 */
export class CachedTagsGitClient extends ConventionalGitClient {
  #tags?: Promise<string[]>;

  clearCache(): void {
    this.#tags = undefined;
  }

  override async *getTags(params: GitLogTagsParams = {}): AsyncGenerator<string, void, unknown> {
    const isCustomScan = Object.values(params).some((value) => value !== undefined);
    if (isCustomScan) {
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
