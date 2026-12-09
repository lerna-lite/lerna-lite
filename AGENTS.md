# Agent Instructions

This file contains repository guidance for automated coding agents working in this project.

## Project Overview

This repository is **Lerna-Lite**, a fork of Lerna for managing JavaScript monorepos with multiple packages. Commands are published as separate optional packages.

## Package Manager

Use `pnpm` for dependency and workspace management. Install dependencies with `pnpm install`.

For local setup, prefer `corepack enable` or the project setup script:

```bash
sh ./scripts/setup.sh
```

## Required Checks

Prefer the smallest relevant verification loop while iterating. Before finalizing non-trivial code changes, run the checks that match the surface area you touched.

For broad or core code changes, the main local verification commands are:

```bash
pnpm lint
pnpm format:check
pnpm build
pnpm lint-type
pnpm test
```

Use `pnpm format` (instead of `pnpm format:check`) to auto-fix formatting issues.

For command behavior and end-to-end CLI changes, also run:

```bash
pnpm test:e2e
```

E2E tests may use Verdaccio (a local npm registry) and live under `/e2e/`.

For docs-only or narrowly scoped test-only changes, use judgment and run only the relevant checks.

When working on a specific Lerna command, prefer the debugger configurations in `.vscode/launch.json` when available. Many commands support `--dry-run` and should be exercised that way first.

## Project Structure

- `packages/`: Published packages and shared internal packages
- `helpers/`: Test helpers, mocks, and fixtures
- `e2e/`: End-to-end test suites by command
- `e2e-utils/`: Utilities for end-to-end testing
- `__fixtures__/`: Reusable test scenarios and sample monorepos

## Code Conventions

- TypeScript is strict and targets modern Node.js environments.
- Test files use the `.spec.ts` suffix.
- CLI definitions live in `packages/cli/src/cli-commands/`.
- Command descriptions are maintained in `packages/cli/schemas/lerna-schema.json`.
- Most commands support `--dry-run` or `dryRun`.
- Each workspace package lives in its own folder under `packages/`.

When creating or modifying Lerna commands:

1. Implement command logic in the corresponding package under `packages/`.
2. Keep CLI wiring in `packages/cli/src/cli-commands/`.
3. Update shared schema or supporting utilities when the command surface changes.
4. Prefer existing shared utilities from `packages/core/` and related internal packages.

## Testing Conventions

- Use Vitest for unit tests.
- Use e2e suites for realistic command execution scenarios.
- Reuse fixtures when possible instead of creating ad hoc test setups.
- Prefer targeted Vitest runs while iterating, then broaden verification before finalizing. Always run **specific test files** with filters rather than the entire suite:
  - Single file: `rtk vitest run packages/core/src/__tests__/foo.spec.ts`
  - With a test-name filter: `rtk vitest run packages/watch/src/__tests__/watch-command.spec.ts -t "no-bail"`
- Use `pnpm exec vitest run --config ./e2e/vitest.config.ts <path>` for focused e2e runs when needed.

## Build and Release

- Build with TypeScript project references.
- Use Conventional Commits for commit messages and PR titles.
- Never run versioning or publishing commands unless `--dry-run` is set.
- Do not merge, publish, or tag releases unless explicitly instructed by a maintainer.
- Treat `new-version`, `new-publish`, `roll-new-release`, `major-release`, `lerna version`, and `lerna publish` as release actions.

## Commit and PR Conventions

Use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages and pull request titles.

- When a change affects a single command, use its name as the scope, for example `fix(version): relax GitHub comment throttling`.
- When multiple commands are affected, omit the scope if that reads more naturally.
- For test-only changes, prefer `test` or `chore` instead of `fix` or `feat`.

When drafting a pull request, follow `.github/PULL_REQUEST_TEMPLATE.md`, including its applicable sections and checklist items. PR titles must follow Conventional Commits (enforced by `.github/workflows/lint-pr-title.yml`).

Always return PR titles and descriptions in separate fenced `markdown` code blocks so they can be copied directly into GitHub. Keep labels and explanatory text outside the code blocks.

## Tooling

- Node.js: version range defined by the `engines.node` field in `package.json`
- CI runs on the 3 most recent supported Node.js versions on Ubuntu (see the `node` matrix in `.github/workflows/main.yml`)
- pnpm: version defined by the `packageManager` field in `package.json`
- TypeScript: project references with `tsc --build`
- Vitest: unit and e2e testing
- OXC tools: `oxlint` and `oxfmt`

## Safety Rules

- Never run versioning or publishing commands unless `--dry-run` is set.
- If a command is destructive or irreversible, require explicit maintainer intent first.
- If unsure whether a release-related action is safe, stop and ask for human confirmation.

## Lerna Configuration

The repository includes a `lerna.json` configuration that defines command behavior, conventional commits, GitHub releases integration, and ignored files for change detection.

Note: this repository uses `version.changelogIncludeCommitsClientLogin` to format changelog commit entries with remote client login information. That feature relies on the GitHub GraphQL API and may not work behind some proxies.

## When in Doubt

- Ask for clarification before making large architectural changes.
- Prefer small, conservative changes over broad rewrites.
- After edits, run relevant formatting/linting and add or update tests for behavior changes.
- Avoid breaking the existing workspace structure or package build graph.

<!-- rtk-instructions v2 -->

## RTK — Token-Optimized CLI

**rtk** is a CLI proxy that filters and compresses command outputs, saving 60-90% tokens. Always prefix shell commands with `rtk`:

```bash
# Instead of:              Use:
git status                 rtk git status
git log -10                rtk git log -10
pnpm test                  rtk pnpm test
pnpm vitest run <file>      rtk vitest run <file>
```

Meta commands (use directly, no prefix needed):

```bash
rtk gain              # Token savings dashboard
rtk gain --history    # Per-command savings history
rtk discover          # Find missed rtk opportunities
rtk proxy <cmd>       # Run raw (no filtering) but track usage
```

<!-- /rtk-instructions -->
