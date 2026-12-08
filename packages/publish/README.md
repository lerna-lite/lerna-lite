[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![npm](https://img.shields.io/npm/dy/@lerna-lite/publish?color=forest)](https://www.npmjs.com/package/@lerna-lite/publish)
[![npm](https://img.shields.io/npm/v/@lerna-lite/publish.svg?logo=npm&logoColor=fff&label=npm)](https://www.npmjs.com/package/@lerna-lite/publish)

# @lerna-lite/publish

## (`lerna publish`) - Publish command [optional] ☁️

Lerna-Lite Publish command, publish package(s) in the current project

---

## Installation

```sh
npm install @lerna-lite/publish -D

# then use it (see usage below)
lerna publish
# or via pnpm
pnpm exec lerna publish
```

## Usage

```sh
lerna publish               # publish packages that have changed since the last release
lerna publish from-git      # explicitly publish packages tagged in the current commit
lerna publish from-package  # explicitly publish packages where the latest version is not present in the registry

pnpm exec lerna publish     # when using pnpm
```

When run, this command does one of the following things:

- Publish packages updated since the last release (calling [`lerna version`](https://github.com/lerna-lite/lerna-lite/blob/main/packages/version/README.md) behind the scenes).
  - This is the legacy behavior of lerna 2.x.
  - The package updated since the last release will be found based on the `describeTag` pattern (For details, refer to [`lerna version`](https://github.com/lerna-lite/lerna-lite/blob/main/packages/version/README.md#--describe-tag-pattern)).
- Publish packages tagged in the current commit (`from-git`).
- Publish packages in the latest commit where the version is not present in the registry (`from-package`).
- Publish an unversioned "canary" release of packages (and their dependents) updated in the previous commit.

During all publish operations, appropriate [lifecycle scripts](#lifecycle-scripts) are called in the root and per-package (unless disabled by [`--ignore-scripts`](#--ignore-scripts)).

Check out [Per-Package Configuration](#per-package-configuration) for more details about publishing scoped packages, custom registries, and custom dist-tags.

> Note: See the [FAQ](#recovering-from-a-network-error) for information on how to recover from a failed publish.

## Important Notes

- Lerna will not publish packages which are marked as private (`"private": true` in the `package.json`). This is consistent with the behavior of `npm publish`. See the [package.json docs](https://docs.npmjs.com/cli/v9/configuring-npm/package-json#private) for more information. To override this behavior, see the [`--include-private` option](#--include-private).

- Lerna _always_ uses `npm` to publish packages. If you use a package manager other than `npm`, you will need to still add the appropriate publishing configuration to `.npmrc`, even if `npmClient` is set to something other than `npm` in `lerna.json`.

- Registry requests (lookups, access checks, publishing and dist-tag updates) use npm's `maxsockets` setting to limit concurrent connections per registry host. Lerna-Lite sets it to `50` by default. To lower it, for example for a rate-limited registry, set `maxsockets` in `.npmrc` (for example, `maxsockets=12`) or use `NPM_CONFIG_MAXSOCKETS`. A value that isn't a positive integer is ignored with a warning.

## Positionals

### semver `--bump from-git`

In addition to the semver keywords supported by [`lerna version`](https://github.com/lerna-lite/lerna-lite/tree/main/packages/version#positionals),
`lerna publish` also supports the `from-git` keyword.
This will identify packages tagged by `lerna version` and publish them to npm.
This is useful in CI scenarios where you wish to manually increment versions,
but have the package contents themselves consistently published by an automated process.

### semver `--bump from-package`

Similar to the `from-git` keyword except the list of packages to publish is determined by inspecting each `package.json`
and determining if any package version is not present in the registry. Any versions not present in the registry will
be published.
This is useful when a previous `lerna publish` failed to publish all packages to the registry.
For registry lookups, `from-package` uses the command's concurrency setting, with an effective limit of at least 4. For example, `--concurrency 2` allows up to 4 lookups at once.

## Options

`lerna publish` supports all of the options provided by [`lerna version`](https://github.com/lerna-lite/lerna-lite/tree/main/packages/version#options) in addition to the options shown below, it also accepts all [filter flags](https://github.com/lerna-lite/lerna-lite/blob/main/packages/core/README.md#options).

```sh
$ lerna publish --scope my-component test
```

- [`@lerna/publish`](#lernapublish)
  - [Positionals](#positionals)
    - [semver `--bump from-git`](#semver---bump-from-git)
    - [semver `--bump from-package`](#semver---bump-from-package)
  - [Options](#options)
    - [`--allow-dirty`](#--allow-dirty)
    - [`--arborist-load-options`](#--arborist-load-options)
    - [`--canary`](#--canary)
    - [`--cleanup-temp-files`](#--cleanup-temp-files)    
    - [`--contents <dir>`](#--contents-dir)
    - [`--directory <dir>`](#--directory-dir)
    - [`--dist-tag <tag>`](#--dist-tag-tag)
    - [`--force-publish`](#--force-publish)
    - [`--git-head <sha>`](#--git-head-sha)
    - [`--graph-type <all|dependencies>`](#--graph-type-alldependencies)
    - [`--ignore-scripts`](#--ignore-scripts)
    - [`--ignore-prepublish`](#--ignore-prepublish)
    - [`--legacy-auth`](#--legacy-auth)
    - [`--no-git-reset`](#--no-git-reset)
    - [`--no-granular-pathspec`](#--no-granular-pathspec)
    - [`--otp`](#--otp)
    - [`--preid`](#--preid)
    - [`--pre-dist-tag <tag>`](#--pre-dist-tag-tag)
    - [`--strip-package-keys <keys>`](#--strip-package-keys-keys)
    - [`--registry <url>`](#--registry-url)
    - [`--tag-version-prefix`](#--tag-version-prefix)
    - [`--temp-tag`](#--temp-tag)
    - [`--stage`](#--stage)
    - [`--throttle`](#--throttle)
    - [`--summary-file <dir>`](#--summary-file)
    - [`--verify-access`](#--verify-access)
    - [`--yes`](#--yes)
  - [Output manifest sync](#output-manifest-sync)
  - [NPM Provenance](#npm-provenance)
  - [OIDC](#oidc)
  - [`publishConfig` Overrides](#publishconfig-overrides)
  - [`catalog:` protocol](#catalog-protocol)
  - [`workspace:` protocol](#workspace-protocol)

### `--allow-dirty`

Allow tracked working-tree changes for `lerna publish from-package`. By default, tracked files must have no uncommitted changes. This option is only supported with `from-package`; versioning, `from-git`, and canary publishing retain their clean-tree requirement.

Use this when intentionally modifying package contents before publishing, such as adding npm-specific sponsor information to a README. Lerna-Lite logs a warning because the published contents may differ from the recorded Git commit.

```sh
lerna publish from-package --allow-dirty
lerna publish from-package --allow-dirty='**/*.md'
lerna publish from-package --allow-dirty='**/*.md' --allow-dirty='**/*.txt'
```

Without a pattern, the flag allows all tracked changes. With patterns, only matching tracked files are allowed and listed in a warning; other tracked changes still cause `EUNCOMMIT`. Patterns match paths relative to the repository root. Both paths of a rename must match. Set `command.publish.allowDirty` to `true`, a glob string, or an array of glob strings in `lerna.json`.

Pass `--no-allow-dirty` to disable an existing configuration. Explicit values such as `--allow-dirty=false` are interpreted as patterns, consistent with other boolean-or-string options.

It does not change post-publish cleanup: package manifests are still reset unless `--no-git-reset` is passed. Preserve any manifest changes you need before publishing, or disable that reset explicitly.

`ignoreChanges` only affects package change detection; it does not exclude files from working-tree validation. `--no-git-reset` controls cleanup after publishing and does not bypass initial validation either.

Alternatives that keep initial validation enabled:

- Generate publishing-specific content in a `prepack` lifecycle script, which runs after initial validation and before packing. Ensure lifecycle scripts are enabled.
- Commit the adjustments locally on the CI runner without pushing the commit. For `from-package`, capture the original release SHA before creating that local commit and pass it with `--git-head <sha>` to retain the release SHA in package metadata. That SHA identifies the source release; the published adjustments will not be present in that commit.

### `--arborist-load-options`
Arborist options that can be provided in your `lerna.json` config which are options associated to the `arborist.loadActual(options)` method. This option exists because in some rare occasions Arborist could be extremely slow to parse the entire tree from a project repository. The slowness was found to be caused by Arborist and a potential way to speedup the process is to ignore the missing edges when parsing the tree (which is the config example shown below). It was provided as an opt-in option because we don't know if ignoring missing edges has any negative side effect (we think it's ok but still, to be safe we've made it as opt-in with below option)

> [!NOTE]
> The installed dependencies are only loaded for packages that declare `bundleDependencies`, since they are only needed to pack bundled dependencies, so this option mostly matters for those packages.

Only configurable via `lerna.json` since an object type must be provided:

```json
{
  "command": {
    "publish": {
      "arboristLoadOptions": { "ignoreMissing": true }
    }
  }
}
```

### `--canary`

```sh
lerna publish --canary
# 1.0.0 => 1.0.1-alpha.0.${SHA} of packages changed since the previous commit
# a subsequent canary publish will yield 1.0.1-alpha.1.${SHA}, etc

lerna publish --canary --preid beta
# 1.0.0 => 1.0.1-beta.0.${SHA}

# The following are equivalent:
lerna publish --canary minor
lerna publish --canary preminor
# 1.0.0 => 1.1.0-alpha.0.${SHA}
```

When run with this flag, `lerna publish` publishes packages in a more granular way (per commit).
Before publishing to npm, it creates the new `version` tag by taking the current `version`, bumping it to the next _minor_ version, adding the provided meta suffix (defaults to `alpha`) and appending the current git sha (ex: `1.0.0` becomes `1.1.0-alpha.0+81e3b443`).

If the abbreviated Git SHA contains only digits, it is prefixed with `g` (for example, `1.0.1-alpha.0.g0123456`) so leading zeros remain valid in the prerelease identifier.

If you have publish canary releases from multiple active development branches in CI,
it is recommended to customize the [`--preid`](#--preid) and [`--dist-tag <tag>`](#--dist-tag-tag) on a per-branch basis to avoid clashing versions.

> The intended use case for this flag is a per commit level release or nightly release.

Canary releases cannot be used in conjunction with the `--build-metadata` option.

### `--cleanup-temp-files`

Cleanup the temp folders used by the publish process once the execution is over, defaults to `false`.

```sh
lerna publish --cleanup-temp-files
```

> **Note** Cleanup removes only the `lerna-` temporary folders containing tarballs from the current publish run. Temporary folders from other runs are preserved. Other temporary files created during publishing may remain.

### `--contents <dir>`

Subdirectory to publish. Must apply to ALL packages, and MUST contain a package.json file.
Package lifecycles will still be run in the original leaf directory.
You should probably use one of those lifecycles (`prepare`, `prepublishOnly`, or `prepack`) to _create_ the subdirectory and whatnot.

For per-package output paths and placeholders, prefer [`--directory`](#--directory-dir), which is more flexible than `--contents`. If a build generates its own package.json, see [output manifest sync](#output-manifest-sync) to resolve its version and dependency protocols before packing.

```sh
lerna publish --contents dist
# publish the "dist" subfolder of every lerna-managed leaf package
```

**NOTE:** You should wait until the `postpublish` lifecycle phase (root or leaf) to clean up this generated subdirectory,
as the generated package.json is used during package upload (_after_ `postpack`).

### `--directory <dir>`

Select the directory to publish for each package. Unlike [`--contents`](#--contents-dir), which must be the same subdirectory in every package, `directory` supports dynamic placeholders and per-package overrides, which makes it the preferred option when packages are built to a different location than their source (for example a centralized `dist` folder at the workspace root).

It can be set in three places:

- `command.publish.directory` in `lerna.json` (root default for all packages)
- `--directory` on the command line (same level as the root default)
- `lerna.command.publish.directory` in a package's `package.json` (package override)

#### Placeholders

The following placeholders are replaced for each package at publish time:

| Placeholder       | Replaced with                                                    | Example (`packages/package-a`)  |
| ----------------- | ---------------------------------------------------------------- | ------------------------------- |
| `{workspaceRoot}` | Absolute path of the workspace root                              | `/home/me/my-repo`              |
| `{projectRoot}`   | Package location, relative to the workspace root                 | `packages/package-a`            |
| `{projectName}`   | Package name from its `package.json` (scoped names keep `@scope/`) | `package-a`                   |

Relative paths are resolved from each package directory, while paths starting with `{workspaceRoot}` resolve to an absolute location.

#### Root configuration

Let's say every package writes its build output to a centralized folder: `packages/package-a` builds to `dist/packages/package-a` and `packages/package-b` builds to `dist/packages/package-b`. The paths differ, but they follow the same pattern, which can be expressed once in `lerna.json`:

```json
// lerna.json
{
  "version": "1.0.0",
  "command": {
    "publish": {
      "directory": "{workspaceRoot}/dist/{projectRoot}"
    }
  }
}
```

The same pattern can also be provided from the command line:

```sh
lerna publish --directory "{workspaceRoot}/dist/{projectRoot}"
```

#### Package configuration

A package can set or override the publish directory in its own `package.json`, for example to publish from a `dist/packages/foo` folder at the workspace root:

```json
// packages/foo/package.json
{
  "name": "foo",
  "version": "1.0.0",
  "lerna": {
    "command": {
      "publish": {
        "directory": "../../dist/packages/foo"
      }
    }
  }
}
```

To make a single package publish from its source directory while a root `directory` is configured, set its `directory` to `"."`.

#### Precedence

From highest to lowest (same order as Lerna):

1. `lerna.command.publish.directory` in the package's `package.json`
2. `--directory` or `command.publish.directory` in `lerna.json`
3. [`--contents`](#--contents-dir)
4. [`publishConfig.directory`](#publishconfigdirectory) in the package's `package.json`

This means that a root `directory` overrides a package's `publishConfig.directory`; use the package-level `lerna.command.publish.directory` instead when a package needs its own location.

#### Output `package.json`

The selected directory must contain a publish-ready `package.json`, since that is the manifest packed and uploaded to the registry. You can create it with your build tool or with a lifecycle script such as `prepare`, `prepublishOnly`, or `prepack`. Package lifecycles still run in the source directory, and the output directory must be kept until `postpublish`, because the generated `package.json` is read during upload (_after_ `postpack`).

When the generated `package.json` is created before versioning (for example by ng-packagr), enable [output manifest sync](#output-manifest-sync) to update its version and resolve its `workspace:` and `catalog:` protocols before packing:

```json
// lerna.json
{
  "command": {
    "publish": {
      "directory": "{workspaceRoot}/dist/{projectRoot}",
      "syncOutputManifest": true
    }
  }
}
```

> **Note** Unlike Lerna, Lerna-Lite does not provide an `assets` option to copy additional files into the publish directory. Copy files such as `README.md` or `LICENSE` as part of your build or a lifecycle script instead.

### `--dist-tag <tag>`

```sh
lerna publish --dist-tag next
```

When run with this flag, `lerna publish` will publish to npm with the given npm [dist-tag](https://docs.npmjs.com/cli/v8/commands/npm-dist-tag) (defaults to `latest`).

This option can be used to publish a [`prerelease`](http://carrot.is/coding/npm_prerelease) or `beta` version under a non-`latest` dist-tag, helping consumers avoid automatically upgrading to prerelease-quality code.

> Note: the `latest` tag is the one that is used when a user runs `npm install my-package`.
> To install a different tag, a user can run `npm install my-package@prerelease`.

### `--force-publish`

To be used with [`--canary`](#--canary) to publish a canary version of all packages in your monorepo. This flag can be helpful when you need to make canary releases of packages beyond what was changed in the most recent commit.

```sh
lerna publish --canary --force-publish
```

### `--git-head <sha>`

Explicit SHA to set as [`gitHead`](https://github.com/npm/read-package-json/blob/67f2d8d501e2621441a8235b08d589fbeeb7dba6/read-json.js#L327) on manifests when packing tarballs, only allowed with [`from-package`](#bump-from-package) positional.

For example, when publishing from AWS CodeBuild (where `git` is not available),
you could use this option to pass the appropriate [environment variable](https://docs.aws.amazon.com/codebuild/latest/userguide/build-env-ref-env-vars.html) to use for this package metadata:

```sh
lerna publish from-package --git-head ${CODEBUILD_RESOLVED_SOURCE_VERSION}
```

Under all other circumstances, this value is derived from a local `git` command.

### `--graph-type <all|dependencies>`

Set which kind of dependencies to use when building a package graph. The default value is `dependencies`, whereby only packages listed in the `dependencies` section of a package's `package.json` are included. Pass `all` to include both `dependencies` _and_ `devDependencies` when constructing the package graph and determining topological order.

When using traditional peer + dev dependency pairs, this option should be configured to `all` so the peers are always published before their dependents.

```sh
lerna publish --graph-type all
```

Configured via `lerna.json`:

```json
{
  "command": {
    "publish": {
      "graphType": "all"
    }
  }
}
```

### `--ignore-scripts`

When passed, this flag will disable running [lifecycle scripts](#lifecycle-scripts) during `lerna publish`.

### `--ignore-prepublish`

When passed, this flag will disable running [deprecated](https://docs.npmjs.com/misc/scripts#prepublish-and-prepare) [`prepublish` scripts](#lifecycle-scripts) during `lerna publish`.

### `--legacy-auth`

When publishing packages that require authentication but you are working with an internally hosted NPM Registry that only uses the legacy Base64 version of username:password. This is the same as the NPM publish `_auth` flag.

```sh
lerna publish --legacy-auth aGk6bW9t
```

### `--no-git-reset`

By default, `lerna publish` ensures any changes to the working tree have been reset.

To avoid this, pass `--no-git-reset`. This can be especially useful when used as part of a CI pipeline in conjunction with the `--canary` flag. For instance, the `package.json` version numbers which have been bumped may need to be used in subsequent CI pipeline steps (such as Docker builds).

```sh
lerna publish --no-git-reset
```

### `--no-granular-pathspec`

By default, `lerna publish` will attempt (if enabled) to `git checkout` _only_ the leaf package manifests that are temporarily modified during the publishing process. This yields the equivalent of `git checkout -- packages/*/package.json`, but tailored to _exactly_ what changed.

If you **know** you need different behavior, you'll understand: Pass `--no-granular-pathspec` to make the git command _literally_ `git checkout -- .`. By opting into this [pathspec](https://git-scm.com/docs/gitglossary#Documentation/gitglossary.txt-aiddefpathspecapathspec), you must have all intentionally unversioned content properly ignored.

This option makes the most sense configured in `lerna.json`, as you really don't want to mess it up:

```json
{
  "version": "independent",
  "granularPathspec": false
}
```

The root-level configuration is intentional, as this also covers the [identically-named option in `lerna version`](https://github.com/lerna-lite/lerna-lite/tree/main/packages/version#--no-granular-pathspec).

### `--otp`

When publishing packages that require two-factor authentication, you can specify a [one-time password](https://docs.npmjs.com/about-two-factor-authentication) using `--otp`:

```sh
lerna publish --otp 123456
```

> Please keep in mind that one-time passwords expire within 30 seconds of their generation. If it expires during publish operations, a prompt will request a refreshed value before continuing.

### `--preid`

Unlike the `lerna version` option of the same name, this option only applies to [`--canary`](#--canary) version calculation.

```sh
lerna publish --canary
# uses the next semantic prerelease version, e.g.
# 1.0.0 => 1.0.1-alpha.0

lerna publish --canary --preid next
# uses the next semantic prerelease version with a specific prerelease identifier, e.g.
# 1.0.0 => 1.0.1-next.0
```

When run with this flag, `lerna publish --canary` will increment `premajor`, `preminor`, `prepatch`, or `prerelease` semver
bumps using the specified [prerelease identifier](http://semver.org/#spec-item-9).

### `--pre-dist-tag <tag>`

```sh
lerna publish --pre-dist-tag next
```

Works the same as [`--dist-tag`](#--dist-tag-tag), except only applies to packages being released with a prerelease version.

### `--strip-package-keys <keys>`

Strip (remove) certain keys from every package before publishing them to the registry, we can also strip keys from a complex object structure via the dot notation (e.g. "scripts.build"). This option is helpful in cleaning up each "package.json" of every packages, it allows us to strip and remove any keys that do not have any usage outside of the project itself (e.g. "devDependencies", "scripts", ...).

```sh
# strip "devDepencies" and "scripts" fields from all packages
lerna version --strip-package-keys 'devDependencies' 'scripts'
```

Root pre-pack lifecycle scripts run before fields are stripped, so workspace builds can still use package scripts. Fields are stripped before `publishConfig` overrides are applied.

> **Note** package lifecycle scripts (`prepublish`, `prepublishOnly`, `prepack`, `postpack`) are executed after the field removal process and for that reason, if any of these scripts are found, it will leave them in place and skip the removal whenever found.

> **Note** this option will actually temporarily modify the actual `package.json` just before the publish process starts and will then revert the changes after the publish process is completed. If for whatever reason, your publish process fails, it is possible that your packages are transformed into an invalid state (e.g. `scripts` could be stripped), so it very important to review your `package.json` after a publish failure.

Removal of complex object value(s) are also supported via the dot notation as shown below.

```sh
lerna version --strip-package-keys 'scripts.build'
```

##### output

```diff
{
  script: {
-   "build": "tsc --project tsconfig.json",
    "build:dev": "tsc --incremental --watch"
  }
}
```

This option might be better defined via `lerna.json` configuration

```json
{
  "command": {
    "publish": {
      "stripPackageKeys": ["devDependencies", "scripts"]
    }
  }
}
```

### `--registry <url>`

When run with this flag, forwarded npm commands will use the specified registry for your package(s).

This is useful if you do not want to explicitly set up your registry
configuration in all of your package.json files individually when e.g. using
private registries.

### `--tag-version-prefix`

This option allows to provide custom prefix instead of the default one: `v`.

Keep in mind, if splitting `lerna version` and `lerna publish`, you need to pass it to both commands:

```bash
# locally
lerna version --tag-version-prefix=''

# on ci
lerna publish from-git --tag-version-prefix=''
```

You could also configure this at the root level of `lerna.json`, applying to both commands equally:

```json
{
  "tagVersionPrefix": "",
  "packages": ["packages/*"],
  "version": "independent"
}
```

### `--temp-tag`

When passed, this flag will alter the default publish process by first publishing
all changed packages to a temporary dist-tag (`lerna-temp`) and then moving the
new version(s) to the dist-tag configured by [`--dist-tag`](#--dist-tag-tag) (default `latest`).

This is not generally necessary, as lerna will publish packages in topological
order (all dependencies before dependents) by default.

### `--stage`

When passed, this flag will publish all changed packages to the npm staging
area instead of making them immediately available. This is equivalent to
running `npm stage publish` for each packed package while still applying
lerna-lite's `publishConfig` manifest overrides, lifecycle scripts, provenance
and OIDC pipeline.

```sh
lerna publish --stage
lerna publish from-package --stage
lerna publish from-git --stage
```

This is the recommended secure flow for CI/OIDC publishing: CI can stage
tarballs without an interactive 2FA prompt, while final release approval still
requires maintainer proof-of-presence. The staged versions must later be
approved by a maintainer before becoming publicly installable:

```sh
npm stage approve <stageId>
```

You can also list or reject staged versions with `npm stage list` and
`npm stage reject`. When `--stage` is used, lerna-lite prints the `stageId` of
each staged package as well as a link to the npmjs.com **Staged Packages** page
(where you can review and approve them with 2FA). When `--summary-file` is used,
the generated summary will include the `stageId` for each staged package.

> **Note:** `--stage` is not compatible with `--temp-tag` since staged
dist-tags are immutable. A warning will be shown if both options are combined.

### `--summary-file`

```sh
# Will create a summary file in the root directory, i.e. `./lerna-publish-summary.json`
lerna publish --canary --yes --summary-file
# Will create a summary file in the provided directory, i.e. `./some/other/dir/lerna-publish-summary.json`
lerna publish --canary --yes --summary-file ./some/other/dir
# Will create a summary file with the provided name, i.e. `./some/other/dir/my-summary.json`
lerna publish --canary --yes --summary-file ./some/other/dir/my-summary.json
```

When run with this flag, a json summary report will be generated after all packages have been successfully published (see below for an example).

```json
[
  {
    "packageName": "package1",
    "version": "v1.0.1-alpha"
  },
  {
    "packageName": "package2",
    "version": "v2.0.1-alpha"
  }
]
```

When [`--stage`](#--stage) is also used, the summary will include the `stageId` of each staged package:

```json
[
  {
    "packageName": "package1",
    "version": "v1.0.1-alpha",
    "stageId": "123e4567-e89b-12d3-a456-426614174000"
  }
]
```

### `--verify-access`

Historically, `lerna` attempted to fast-fail on authorization/authentication issues by performing some preemptive npm API requests using the given token. These days, however, there are multiple types of tokens that npm supports and they have varying levels of access rights, so there is no one-size fits all solution for this preemptive check and it is more appropriate to allow requests to npm to simply fail with appropriate errors for the given token. For this reason, the legacy `--verify-access` behavior is disabled by default and will likely be removed in a future major version.

For now, though, if you pass this flag you can opt into the legacy behavior and `lerna` will preemptively perform this verification before it attempts to publish any packages.

You should NOT use this option if:

1.  You are using a third-party registry that does not support `npm access ls-packages`
2.  You are using an authentication token without read access, such as a [npm automation access token](https://docs.npmjs.com/creating-and-viewing-access-tokens#creating-access-tokens)

### `--throttle`

This option class allows to throttle the timing at which modules are published to the configured registry.

- `--throttle`: Enable throttling when publishing modules
- `--throttle-size`: The amount of modules that may be published at once (defaults to `25`)
- `--throttle-delay`: How long to wait after a module was successfully published (defaults to 30 seconds)

This is usefull to avoid errors/retries when publishing to rate-limited repositories on huge monorepos:

```bash
lerna publish from-git --throttle --throttle-delay=$((3600*24))
```

### `--yes`

```sh
lerna publish --canary --yes
# skips `Are you sure you want to publish the above changes?`
```

When run with this flag, `lerna publish` will skip all confirmation prompts.
Useful in [Continuous integration (CI)](https://en.wikipedia.org/wiki/Continuous_integration) to automatically answer the publish confirmation prompt.

## Per-Package Configuration

A leaf package can be configured with special [`publishConfig`](https://docs.npmjs.com/cli/v8/configuring-npm/package-json#publishconfig) that in _certain_ circumstances changes the behavior of `lerna publish`.

### `publishConfig.access`

To publish packages with a scope (e.g., `@mycompany/rocks`), you must set [`access`](https://docs.npmjs.com/cli/v8/using-npm/config#access):

```json
  "publishConfig": {
    "access": "public"
  }
```

- If this field is set for a package _without_ a scope, it **will** fail.
- If you _want_ your scoped package to remain private (i.e., `"restricted"`), there is no need to set this value.

  Note that this is **not** the same as setting `"private": true` in a leaf package; if the `private` field is set, that package will _never_ be published under any circumstances.

### `publishConfig.registry`

You can customize the registry on a per-package basis by setting [`registry`](https://docs.npmjs.com/cli/v8/using-npm/config#registry):

```json
  "publishConfig": {
    "registry": "http://my-awesome-registry.com/"
  }
```

- Passing [`--registry`](#--registry-url) applies globally, and in some cases isn't what you want.

### `publishConfig.tag`

You can customize the dist-tag on a per-package basis by setting [`tag`](https://docs.npmjs.com/cli/v8/using-npm/config#tag):

```json
  "publishConfig": {
    "tag": "flippin-sweet"
  }
```

- Passing [`--dist-tag`](#--dist-tag-tag) will _overwrite_ this value, including when the tag is `latest`.
- This value is _always_ ignored when [`--canary`](#--canary) is passed.

### `publishConfig.directory`

This _non-standard_ field allows you to customize the published subdirectory just like [`--contents`](#--contents-dir), but on a per-package basis. All other caveats of `--contents` still apply.

```json
  "publishConfig": {
    "directory": "dist"
  }
```

## Output manifest sync

For build tools such as ng-packagr, enable this in the source package.json:

```json
{
  "publishConfig": { "directory": "dist" },
  "lerna": { "command": { "publish": { "syncOutputManifest": true } } }
}
```

After package `prepack` scripts and before packing, Lerna-Lite updates the generated manifest's version and resolves `workspace:`/`catalog:` protocols in its existing dependency sections. Other generated fields and ordinary dependency ranges are preserved.

The option defaults to `false`. Set `command.publish.syncOutputManifest` in `lerna.json` for a root default; a package-level `false` overrides it. It also works with `--contents` and `--directory`. Lifecycle scripts run in the source directory and must create the output manifest by the end of `prepack`. Keep the output directory until `postpublish`: upload reads its manifest after `postpack`.

Dry-run performs the same local manifest update without uploading a release. The output manifest remains modified afterward. This sync runs during Lerna publish, not standalone npm pack or Lerna version.

## NPM Provenance

NPM provenance is a security feature that creates a verifiable connection between a published package and its source code repository. When enabled, it provides cryptographic proof that a package was built from a specific GitHub repository commit using GitHub Actions or Gitlab runners. This helps prevent supply chain attacks where malicious actors could publish compromised versions of popular packages.

You can enable Provenance via `.npmrc` or within the workflow
- in `.npmrc` via `provenance=true`
- or in the workflow via `env: NPM_CONFIG_PROVENANCE: true`

Publishing and provenance signing use npm's `fetch-timeout` setting, which defaults to 300000 milliseconds (five minutes). Configure it in `.npmrc` (for example, `fetch-timeout=60000`) or with `NPM_CONFIG_FETCH_TIMEOUT`. To avoid submitting the same transparency-log entry twice after a timeout, Lerna-Lite retries transient signing failures with a fresh signature, up to three total attempts. Persistent failures stop publishing.

For more detailed informations on how to enable the feature and use this in a CI environment like GitHub Action Workflow, you can read this article that I wrote:
- [How to publish on npm with `--provenance` using Lerna-Lite](https://dev.to/ghiscoding/how-to-publish-on-npm-with-provenance-using-lerna-lite-3cjf)

## OIDC

# Using OIDC trusted publishing with Lerna-Lite

Lerna-Lite adds support for OIDC trusted publishing, which is a solution developed by npm to secure the publishing process and not use traditional tokens or other fixed credentials.

The key idea is that your package(s) can be configured on the npm side to be required to be published from within a specific trusted environment such as GitHub Actions or GitLab CI.

Within these supported environments, the OIDC token is retrieved and used to publish the package instead of a user or automation token.

If you follow the official guidance from npm on how to configure your pipelines, then it will also just work for Lerna-Lite, no additional configuration is needed.

https://docs.npmjs.com/trusted-publishers

You can see a fully working example repo here: https://github.com/lerna-lite-test/oidc

## `publishConfig` Overrides
Certain fields defined in `publishConfig` can be used to override other fields in the manifest before the package gets published. As per pnpm [`publishConfig`](https://pnpm.io/package_json#publishconfig) documentation, you can override any of these fields:

- `bin`, `browser`, `cpu`, `esnext`, `es2015`, `exports`, `imports`, `libc`, `main`, `module`, `os`, `type`, `types`, `typings`, `typesVersions`, `umd:main`, `unpkg`

> **Note** the code implementation was copied from pnpm but it is totally agnostic and will work the same way for all package manager (pnpm, yarn or npm).

> **Note** this option is enabled by default but can be disabled via `lerna publish --no-publish-config-overrides` or (`"publishConfigOverrides": false` in `lerna.json`)

For instance, the following `package.json` (with pnpm, yarn or npm):

```json
{
    "name": "foo",
    "version": "1.0.0",
    "main": "src/index.ts",
    "publishConfig": {
        "main": "lib/index.js",
        "typings": "lib/index.d.ts"
    }
}
```

Will be published as:

```json
{
    "name": "foo",
    "version": "1.0.0",
    "main": "lib/index.js",
    "typings": "lib/index.d.ts"
}
```

<a id="lifecycle-events"><!-- back-compat with previous heading --></a>

## Lifecycle Scripts

```js
// prepublish:      Run BEFORE the package is packed and published.
// prepare:         Run BEFORE the package is packed and published, AFTER prepublish, BEFORE prepublishOnly.
// prepublishOnly:  Run BEFORE the package is packed and published, ONLY on npm publish.
// prepack:         Run BEFORE a tarball is packed.
// postpack:        Run AFTER the tarball has been generated and moved to its final destination.
// publish:         Run AFTER the package is published.
// postpublish:     Run AFTER the package is published.
```

lerna will run [npm lifecycle scripts](https://docs.npmjs.com/cli/v8/using-npm/scripts#description) during `lerna publish` in the following order:

1. If versioning implicitly, run all [version lifecycle scripts](https://github.com/lerna-lite/lerna-lite/tree/main/packages/version#lifecycle-scripts)
2. Run `prepublish` lifecycle in root, if [enabled](#--ignore-prepublish)
3. Run `prepare` lifecycle in root
4. Run `prepublishOnly` lifecycle in root
5. Run `prepack` lifecycle in root
6. For each changed package, in topological order (all dependencies before dependents):
   1. Run `prepublish` lifecycle, if [enabled](#--ignore-prepublish)
   2. Run `prepare` lifecycle
   3. Run `prepublishOnly` lifecycle
   4. Run `prepack` lifecycle
   5. Synchronize the generated output manifest when `syncOutputManifest` is enabled, then create the package tarball in a temp directory via [JS API](https://github.com/lerna-lite/lerna-lite/blob/main/packages/publish/src/lib/pack-directory.ts)
   6. Run `postpack` lifecycle
7. Run `postpack` lifecycle in root
8. For each changed package, in topological order (all dependencies before dependents):
   1. Publish package to configured [registry](#--registry-url) via [JS API](https://github.com/lerna-lite/lerna-lite/blob/main/packages/publish/src/lib/npm-publish.ts)
   2. Run `publish` lifecycle
   3. Run `postpublish` lifecycle
9. Run `publish` lifecycle in root
   - To avoid recursive calls, don't use this root lifecycle to run `lerna publish`
10. Run `postpublish` lifecycle in root
11. Update temporary dist-tag to latest, if [enabled](#--temp-tag)

# `catalog:` protocol

The `catalog:` protocol ([pnpm catalogs](https://pnpm.io/catalogs), [Bun catalogs](https://bun.sh/docs/install/catalogs) or [Yarn catalogs](https://github.com/yarnpkg/berry/tree/master/packages/plugin-catalog)) can be recognized by Lerna-Lite. When publishing, they will be replaced "as is" by reading and using the version range defined in your global catalog(s). If you need to bump the version of a package in a catalog, you will need to edit your root config (e.g  `pnpm-workspace.yaml`) manually. If for whatever reasons, you wish them to be bumped automatically, then we strongly suggest that you rather use the [`workspace:`](#workspace-protocol) protocol instead of catalog which is better suited for local workspace dependencies.

> [!NOTE]
> Lerna-Lite only has a read access to the catalog and will pull all dependency versions it finds from your `pnpm-workspace.yaml` (or `package.json`) catalog, but it will **never write** back to that file. If you want version bump while running lerna version/publish commands, then you should use `workspace:` for local dependencies. A side note though, it does work with local dependencies but only if the local dependency version changed in a previous git commit **before** lerna commands are executed (since again Lerna-Lite will never write or update the catalog).

So for example, if our `pnpm-workspace.yaml` (or `package.json > workspaces`) file has the following configuration

from a `pnpm-workspace.yaml`

```yaml
packages:
  - packages/*

# Define a catalog of version ranges.
catalog:
  fs-extra: '^11.2.0'
  typescript: '^5.7.0'

# named catalogs are also supported
catalogs:
  # Can be referenced through "catalog:react17" or "catalog:react18"
  react17:
    react: ^17.0.0
    react-dom: ^17.0.0
  react18:
    react: ^18.2.0
    react-dom: ^18.2.0
```

or from project root `package.json > workspaces`

```json
{
  "name": "my-monorepo",
  "workspaces": {
    "packages": ["packages/*"],
    "catalog": {
      "fs-extra": "^11.2.0",
      "typescript": "^5.7.0"
    },
    "catalogs": {
      "react17": {
        "react": "^17.0.0",
        "react-dom": "^17.0.0"
      },
      "react18": {
        "react": "^18.2.0",
        "react-dom": "^18.2.0"
      }
    }
  }
}
```

and then if one of our monorepo package have the following dependencies defined in our `package.json`

```json
{
  "dependencies": {
    "fs-extra": "catalog:"
  },
  "devDependencies": {
    "typescript": "catalog:"
  },
  "peerDependencies": {
    "react": "catalog:react18",
    "react-dom": "catalog:react18"
  }
}
```

#### versions that will be published

Lerna-Lite will resolve all `catalog:` protocol by extracting the version ranges defined in the global catalog(s) and will publish the following:

```json
{
  "dependencies": {
    "fs-extra": "^11.2.0"
  },
  "devDependencies": {
    "typescript": "^5.7.0"
  },
  "peerDependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

# `workspace:` protocol

The `workspace:` protocol ([pnpm workspace](https://pnpm.io/workspaces), [yarn workspace](https://yarnpkg.com/features/workspaces#workspace-ranges-workspace)) is also supported by Lerna-Lite. You could also use this in combo with the new [`--sync-workspace-lock`](https://github.com/lerna-lite/lerna-lite/tree/main/packages/version#--sync-workspace-lock) flag to properly update your root project lock file. When publishing, it will replace any `workspace:` dependencies by:

- the corresponding version in the target workspace (if you use `workspace:*`, `workspace:~`, or `workspace:^`)
- the associated semver range (for any other range type)

So for example, if we have `foo`, `bar`, `qar`, `zoo` in the workspace and they all are at version `1.5.0` (before publishing), the following:

```json
{
  "dependencies": {
    "foo": "workspace:*",
    "bar": "workspace:~",
    "qar": "workspace:^",
    "zoo": "workspace:^1.5.0"
  }
}
```

> **Note** semver range with an operator (ie `workspace:>=2.0.0`) are also supported but will never be mutated.

#### versions that will be published

The library is doing a strict match and it will transform and publish the following:

```json
{
  "dependencies": {
    "foo": "1.5.0",
    "bar": "~1.5.0",
    "qar": "^1.5.0",
    "zoo": "^1.5.0"
  }
}
```

> **Note** semver range with an operator (ie `workspace:>=2.0.0`) are also supported but will never be mutated.

## FAQ

### Recovering from a failed publish

If publishing fails, some versions may already be on the registry, and the version commit and tags may already have been pushed. First fix the underlying error (for example, configure npm trusted publishing for the affected package). Inspect and preserve any local changes, including changes made by lifecycle scripts: Lerna-Lite may have modified manifests before the failure.

Use a clean checkout of the original release commit, with the same registry, authentication, and publish options. You can also review and restore the changes from the failed run in the original checkout. For a release tagged at that commit, fetch the release tags and run `lerna publish from-git` to retry those tagged packages. Alternatively, run `lerna publish from-package` to select package versions missing from the registry; this checks all non-private packages in the checkout, not just packages in the failed release. Review the selected packages before confirming.

If the failed run used `--temp-tag`, retrying with `from-package` skips versions already on the registry, so their `lerna-temp` tags may not be promoted. A retry can also fail while moving tags. After publishing the missing versions, inspect the dist-tags for **every** package in the release, including those published before the failure. For each affected package, use the appropriate registry and credentials to add the intended dist-tag to the release version (for example, `npm dist-tag add package-name@1.2.3 latest`). Then remove `lerna-temp` if it still points to that release version (`npm dist-tag rm package-name lerna-temp`). Check the tag first so you do not remove a tag belonging to another release. Use the intended tag for each package; it may differ from `latest`.

When the release commit has the appropriate Git tags, retrying with `lerna publish from-git --temp-tag` selects the tagged packages again, including versions already published. After the remaining packages publish successfully, Lerna-Lite attempts to promote all selected packages. Supply the same registry and destination tag options as the original release, and verify any package published manually before retrying. Inspect the current dist-tags first: retrying can move a destination tag back to the release version if a newer release has since moved it. Do not run overlapping releases for the same packages.

Temporary-tag promotion adds the destination dist-tag before removing `lerna-temp`, so a failed addition leaves the temporary tag intact. Cleanup leaves `lerna-temp` in place if it points to a different version or is itself the intended destination tag. These operations are not atomic; avoid running releases for the same packages concurrently.

For a newly published package that needs trusted-publisher configuration, an initial manual publish may be necessary before configuring trust. Once the missing package is registered and trust is configured, retry from the release commit as above. Check the registry and any lifecycle side effects before retrying: a publish error does not necessarily mean the registry rejected the package. This procedure does not move Git tags, undo the release commit, or automatically resume release creation.

For `from-git`, `from-package`, and canary publishes, Lerna-Lite rejects tracked working-tree changes before publishing. Check and preserve any changes you need before cleaning the tree; untracked files are not covered by this check. For intentional publishing adjustments with `from-package`, see [`--allow-dirty`](#--allow-dirty) and its alternatives. A dry run logs the Git check without executing it, so it does not verify that the tree is clean.

When a registry publish returns HTTP 409, Lerna-Lite checks that registry for the exact package version before skipping it as already published. This check uses the publishing registry and authentication settings and does not depend on registry-specific error messages. If the version is absent or the check fails, the original publish error is reported. Signing errors, lifecycle errors, and staged uploads are not resolved by this check.
