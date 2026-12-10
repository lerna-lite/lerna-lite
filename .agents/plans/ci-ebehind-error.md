# Plan: Fail CI runs when the local branch is behind upstream (`EBEHIND`)

- **Reference:** https://github.com/lerna/lerna/pull/4369 (merged in Lerna on 2026-07-14, `feat!: throw error in case of stale remote for CI mode`)
- **Upstream issue:** https://github.com/lerna/lerna/issues/3530
- **Status:** Planned for the next **major** release, nothing implemented yet
- **Date:** 2026-12-10
- **Type:** Breaking change (`feat(version)!:`)

## 1. Problem

When `lerna version` / `lerna publish` runs and the local branch is behind its upstream remote:

- **Interactive (`--no-ci`)**: throws `ValidationError('EBEHIND')`, non-zero exit. ✅
- **CI (`--ci`, auto-detected)**: logs `warn EBEHIND ... exiting` and returns `false`, so the **exit code is 0**. ❌

This hides stale release branches: the pipeline looks green while nothing was versioned or published.

Current code in `packages/version/src/version-command.ts` (inside `initialize()`, git validation block):

```ts
if (
  this.commitAndTag &&
  this.pushToRemote &&
  isBehindUpstream(this.gitRemote, this.currentBranch, this.execOpts, this.options.dryRun)
) {
  const message = `Local branch "${this.currentBranch}" is behind remote upstream ${this.gitRemote}/${this.currentBranch}`;

  if (!this.options.ci) {
    // interrupt interactive execution
    throw new ValidationError('EBEHIND', `${message}\nPlease merge remote changes into "${this.currentBranch}" with "git pull"`);
  }

  // CI execution should not error, but warn & exit
  this.logger.warn('EBEHIND', `${message}, exiting`);

  // still exits zero, aka "ok"
  return false;
}
```

## 2. Target behavior (same as upstream Lerna)

Add a new option, `ciBehindBehavior: 'error' | 'skip'`, with default **`'error'`**.

| Mode | `ciBehindBehavior` | Result |
| --- | --- | --- |
| Interactive (`--no-ci`) | any | throw `ValidationError('EBEHIND')` (unchanged) |
| CI (`--ci`) | `error` (default) | throw `ValidationError('EBEHIND')`, non-zero exit (**new**) |
| CI (`--ci`) | `skip` | `logger.warn('EBEHIND', ...)` and `return false`, exit 0 (old behavior, opt-in) |

- CLI flag: `--ci-behind-behavior <error|skip>`
- `lerna.json`: `command.version.ciBehindBehavior` (it also applies to `publish`, which runs `version` internally)
- `skip` has **no effect outside CI**. Interactive runs still fail.
- Optional: reject values other than `error`/`skip` (yargs `choices` handles this on the CLI; config values could be validated in `initialize()` too).

Suggested implementation:

```ts
if (this.commitAndTag && this.pushToRemote && isBehindUpstream(...)) {
  const message = `Local branch "${this.currentBranch}" is behind remote upstream ${this.gitRemote}/${this.currentBranch}`;

  if (this.options.ci && this.options.ciBehindBehavior === 'skip') {
    this.logger.warn('EBEHIND', `${message}, exiting`);
    return false;
  }

  throw new ValidationError('EBEHIND', `${message}\nPlease merge remote changes into "${this.currentBranch}" with "git pull"`);
}
```

## 3. Files to change

| Area | File | Change |
| --- | --- | --- |
| Logic | `packages/version/src/version-command.ts` (EBEHIND block, around line 257) | Use the logic shown above |
| Options type | `packages/core/src/models/command-options.ts` (`VersionCommandOption`, next to `allowBranch` around line 145) | Add `ciBehindBehavior?: 'error' \| 'skip';` with a JSDoc comment |
| CLI | `packages/cli/src/cli-commands/cli-version-commands.ts` (next to `allow-branch` around line 26) | Add a `'ci-behind-behavior'` option with `choices: ['error', 'skip']`, `requiresArg: true`, `type: 'string'` and a description. Check whether publish reuses these version options (it normally does via `versionOptions`); if not, add it to the publish CLI as well |
| Schema | `packages/cli/schemas/lerna-schema.json` | Add `ciBehindBehavior` under `command.version` (near `allowBranch` around lines 595 and 1043) and in the publish section if publish mirrors version options (around line 1436). Use `"enum": ["error", "skip"]` and `"default": "error"`. Add the matching `definitions` entry following the existing `allowBranch` pattern |
| Docs | `packages/version/README.md` | Add `--ci-behind-behavior` to the options list (around line 80) and a section next to `--allow-branch` (around line 140) explaining the default `error`, `skip`, and the migration note |
| Docs | `packages/publish/README.md` | Mention the new behavior and option (around line 36, where version options are listed) |
| Changelog / migration | Major release notes | Breaking-change note: "CI runs behind upstream now fail with `EBEHIND`. To restore the old behavior, set `command.version.ciBehindBehavior: "skip"` or pass `--ci-behind-behavior skip`." |

## 4. Tests

### Unit tests: `packages/version/src/__tests__/version-command.spec.ts`

Update the `describe('when local clone is behind upstream')` block (around line 878):

1. Keep: `--no-ci` rejects with `'Please merge remote changes'`.
2. **Replace** `'logs a warning and exits early during CI publish'` with `--ci` (default) rejecting with `'Please merge remote changes'` / `EBEHIND`.
3. New: `--ci --ci-behind-behavior skip` logs a warning matching `behind remote upstream` and `exiting`, and resolves without throwing.
4. New: `ciBehindBehavior: 'skip'` set in `lerna.json` (`command.version`) gives the same result as #3.
5. New: `--no-ci --ci-behind-behavior skip` **still rejects** (skip applies to CI only).

`isBehindUpstream` is already mocked (`packages/version/src/lib/__mocks__/is-behind-upstream.ts`), so use `(isBehindUpstream as Mock).mockReturnValueOnce(true)` as the existing tests do.

### Publish unit tests (if applicable)

Check `packages/publish/src/__tests__/` for any test that relies on CI exit-0 when behind upstream (search for `behind`/`EBEHIND`) and update it.

### E2E (optional, mirrors upstream integration test)

Under `e2e/` (publish or version suite):

- Clone a fixture, push an extra commit from a second clone so the first clone is behind.
- Run `lerna publish --ci` and expect a non-zero exit with `EBEHIND`.
- Run with `--ci-behind-behavior skip` and expect exit 0, with HEAD, tags and `git status --porcelain` unchanged.

## 5. Verification

```bash
rtk vitest run packages/version/src/__tests__/version-command.spec.ts -t "behind upstream"
rtk vitest run packages/version/src/__tests__/is-behind-upstream.spec.ts
pnpm lint
pnpm format:check
pnpm lint-type
pnpm build
pnpm test
pnpm test:e2e   # if an e2e test was added
```

## 6. Release / commit notes

- Commit / PR title: `feat(version)!: throw EBEHIND error in CI when behind upstream`
- Include a `BREAKING CHANGE:` footer describing the new default and the `skip` escape hatch.
- Ship **only in a major release**.
