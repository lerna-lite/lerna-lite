# Change Log
## Automate your Workspace Versioning, Publishing & Changelogs with [Lerna-Lite](https://github.com/lerna-lite/lerna-lite) 📦🚀

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.10.1](https://github.com/lerna-lite/lerna-lite/compare/v5.10.0...v5.10.1) (2026-12-31)

**Note:** Version bump only for package @lerna-lite/core

## [5.10.0](https://github.com/lerna-lite/lerna-lite/compare/v5.9.2...v5.10.0) (2026-12-21)

### Features

* **core:** add opt-in bumpDependents option to skip devDependency dependents ([#1486](https://github.com/lerna-lite/lerna-lite/issues/1486)) ([9fa10a1](https://github.com/lerna-lite/lerna-lite/commit/9fa10a152ed686eb153d39354791372d696ba49d)) - by @SBoudrias

### Bug Fixes

* handle empty dependency specifiers when excluding dev dependents ([#1487](https://github.com/lerna-lite/lerna-lite/issues/1487)) ([6d786fd](https://github.com/lerna-lite/lerna-lite/commit/6d786fdb29235db4ebefbfed3f9e4feb49fbc2f4)) - by @ghiscoding

## [5.9.2](https://github.com/lerna-lite/lerna-lite/compare/v5.9.1...v5.9.2) (2026-12-12)

### Bug Fixes

* **deps:** update inquirer packages ([#1481](https://github.com/lerna-lite/lerna-lite/issues/1481)) ([6d2253b](https://github.com/lerna-lite/lerna-lite/commit/6d2253b6d0801283e97838cb1bbfa28d8d83f106)) - by @renovate[bot]
* **publish:** honor npm maxsockets for registry requests ([#1475](https://github.com/lerna-lite/lerna-lite/issues/1475)) ([5aba4ac](https://github.com/lerna-lite/lerna-lite/commit/5aba4ac440ea5231609f50d427878e1580344318)) - by @ghoullier

## [5.9.1](https://github.com/lerna-lite/lerna-lite/compare/v5.9.0...v5.9.1) (2026-12-04)

### Bug Fixes

* **deps:** update inquirer packages ([#1461](https://github.com/lerna-lite/lerna-lite/issues/1461)) ([e99cc42](https://github.com/lerna-lite/lerna-lite/commit/e99cc4264b271e5f1ac4a007891188350f9ccafa)) - by @renovate[bot]
* preserve package selection across renames and refresh changelog … ([#1470](https://github.com/lerna-lite/lerna-lite/issues/1470)) ([3b83661](https://github.com/lerna-lite/lerna-lite/commit/3b836611facd237ce5cbe047660a98184c9b89fb)) - by @ghiscoding

### Performance Improvements

* **core:** detect changed packages with a single git diff ([#1464](https://github.com/lerna-lite/lerna-lite/issues/1464)) ([f401991](https://github.com/lerna-lite/lerna-lite/commit/f40199106d4ef54137a501f6596bc2ba4370850f)) - by @ghoullier

## [5.9.0](https://github.com/lerna-lite/lerna-lite/compare/v5.8.0...v5.9.0) (2026-11-16)

### Features

* **publish:** support configurable publish directories ([#1457](https://github.com/lerna-lite/lerna-lite/issues/1457)) ([e03b548](https://github.com/lerna-lite/lerna-lite/commit/e03b5482017f5cd3be641106c29e8b65ce341096)) - by @ghiscoding
* **publish:** sync generated package manifests before packing ([#1456](https://github.com/lerna-lite/lerna-lite/issues/1456)) ([4503659](https://github.com/lerna-lite/lerna-lite/commit/4503659a451724d340662e53c16e14baa6aa715c)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#1455](https://github.com/lerna-lite/lerna-lite/issues/1455)) ([4d652aa](https://github.com/lerna-lite/lerna-lite/commit/4d652aad52d0fc12cf237c5757ca5ab7c48b51b5)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1459](https://github.com/lerna-lite/lerna-lite/issues/1459)) ([ad22f15](https://github.com/lerna-lite/lerna-lite/commit/ad22f153696414004044a9edab9266b55e3b6626)) - by @renovate[bot]

## [5.8.0](https://github.com/lerna-lite/lerna-lite/compare/v5.7.0...v5.8.0) (2026-11-07)

### Features

* **publish:** allow intentional working-tree changes with from-package ([#1449](https://github.com/lerna-lite/lerna-lite/issues/1449)) ([5e223a3](https://github.com/lerna-lite/lerna-lite/commit/5e223a3b14912350acac75b70f9bcaa88ecf7474)) - by @ghiscoding

## [5.7.0](https://github.com/lerna-lite/lerna-lite/compare/v5.6.4...v5.7.0) (2026-11-03)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1446](https://github.com/lerna-lite/lerna-lite/issues/1446)) ([589a9a9](https://github.com/lerna-lite/lerna-lite/commit/589a9a9bdded85bcddb47348f9bd3befa1c16e18)) - by @renovate[bot]
* enforce working tree checks before publishing and versioning ([#1440](https://github.com/lerna-lite/lerna-lite/issues/1440)) ([a16ba4d](https://github.com/lerna-lite/lerna-lite/commit/a16ba4d8fed6fe61ce4a7247343889dc2658e9da)) - by @ghiscoding
* **publish:** honor fetch timeout and handle numeric canary hashes ([#1437](https://github.com/lerna-lite/lerna-lite/issues/1437)) ([cff24c6](https://github.com/lerna-lite/lerna-lite/commit/cff24c619406b45f5282cbf70e5ef840f8c5a269)) - by @ghiscoding

## [5.6.4](https://github.com/lerna-lite/lerna-lite/compare/v5.6.3...v5.6.4) (2026-10-19)

### Bug Fixes

* **core:** log response bodies for forbidden PUT requests ([#1433](https://github.com/lerna-lite/lerna-lite/issues/1433)) ([a2935c4](https://github.com/lerna-lite/lerna-lite/commit/a2935c4968b36a685f66eb18e6915521b4f954e4)) - by @ghiscoding
* correct changed and diff detection and handle CLI failures ([#1425](https://github.com/lerna-lite/lerna-lite/issues/1425)) ([0f4c7ab](https://github.com/lerna-lite/lerna-lite/commit/0f4c7ab5dcefac7b16c015c148c8872d9013644b)) - by @ghiscoding
* correct workspace and catalog dependency resolution ([#1430](https://github.com/lerna-lite/lerna-lite/issues/1430)) ([19777e2](https://github.com/lerna-lite/lerna-lite/commit/19777e2aec89246a59dbb5a815ca1136ee8950fc)) - by @ghiscoding
* **watch:** improve file detection and subprocess cleanup ([#1423](https://github.com/lerna-lite/lerna-lite/issues/1423)) ([a92e4a5](https://github.com/lerna-lite/lerna-lite/commit/a92e4a5c7265f880365dce738c9aabe8b7298023)) - by @ghiscoding

## [5.6.3](https://github.com/lerna-lite/lerna-lite/compare/v5.6.2...v5.6.3) (2026-10-14)

### Bug Fixes

* **deps:** update inquirer packages ([#1419](https://github.com/lerna-lite/lerna-lite/issues/1419)) ([8a7ea43](https://github.com/lerna-lite/lerna-lite/commit/8a7ea4301bb4cfca7feaa50e91a20916d1447e56)) - by @renovate[bot]

## [5.6.2](https://github.com/lerna-lite/lerna-lite/compare/v5.6.1...v5.6.2) (2026-09-25)

### Bug Fixes

* **core:** correct shell command handling and PATH resolution in child-process spawn (tinyexec) ([#1411](https://github.com/lerna-lite/lerna-lite/issues/1411)) ([a6c7a82](https://github.com/lerna-lite/lerna-lite/commit/a6c7a82c81e0c862713fe737ba3b2db431f20e62)) - by @ghiscoding
* **deps:** update inquirer packages ([#1408](https://github.com/lerna-lite/lerna-lite/issues/1408)) ([778c5bb](https://github.com/lerna-lite/lerna-lite/commit/778c5bbd9b3bf7ecb0702cf026918bc04920f3e7)) - by @renovate[bot]

## [5.6.1](https://github.com/lerna-lite/lerna-lite/compare/v5.6.0...v5.6.1) (2026-08-21)

### Bug Fixes

* **core:** prevent prototype pollution in config handling ([#1404](https://github.com/lerna-lite/lerna-lite/issues/1404)) ([03e614d](https://github.com/lerna-lite/lerna-lite/commit/03e614daa92c0e225019216841bc0a24037b9a47)) - by @ghiscoding

## [5.6.0](https://github.com/lerna-lite/lerna-lite/compare/v5.5.0...v5.6.0) (2026-08-17)

### Features

* **publish:** support npm staged publishing via `--stage` ([#1399](https://github.com/lerna-lite/lerna-lite/issues/1399)) ([c6b5d74](https://github.com/lerna-lite/lerna-lite/commit/c6b5d749055db0d779dcac56c73500c24b5b4f96)) - by @SBoudrias

### Bug Fixes

* **core:** respect reject option in tinyexec adapter for --no-bail ([#1395](https://github.com/lerna-lite/lerna-lite/issues/1395)) ([0393a55](https://github.com/lerna-lite/lerna-lite/commit/0393a551f5292fb30b9bc95cdf0071c8c314f831)) - by @ghiscoding

## [5.5.0](https://github.com/lerna-lite/lerna-lite/compare/v5.4.2...v5.5.0) (2026-08-10)

### Features

* **version:** migrate from `semver` to `verkit` ([#1388](https://github.com/lerna-lite/lerna-lite/issues/1388)) ([343abae](https://github.com/lerna-lite/lerna-lite/commit/343abaed8299399e5cd80dedd66bf25790c44e51)) - by @ghiscoding

## [5.4.2](https://github.com/lerna-lite/lerna-lite/compare/v5.4.1...v5.4.2) (2026-07-24)

### Bug Fixes

* **core:** forward maxBuffer through nodeOptions so large git output doesn't throw ENOBUFS ([#1374](https://github.com/lerna-lite/lerna-lite/issues/1374)) ([51970e9](https://github.com/lerna-lite/lerna-lite/commit/51970e991e7e88310139a58bc64ee02217e117a9)) - by @LoicEvenium

## [5.4.1](https://github.com/lerna-lite/lerna-lite/compare/v5.4.0...v5.4.1) (2026-07-13)

**Note:** Version bump only for package @lerna-lite/core

## [5.4.0](https://github.com/lerna-lite/lerna-lite/compare/v5.3.0...v5.4.0) (2026-07-02)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1354](https://github.com/lerna-lite/lerna-lite/issues/1354)) ([377e516](https://github.com/lerna-lite/lerna-lite/commit/377e516fa3d1ec71a0620c6e76b6362ca82ef89d)) - by @renovate[bot]

## [5.3.0](https://github.com/lerna-lite/lerna-lite/compare/v5.2.2...v5.3.0) (2026-06-04)

### Features

* **deps:** drop dedent replace with native code ([#1345](https://github.com/lerna-lite/lerna-lite/issues/1345)) ([9e8e9e7](https://github.com/lerna-lite/lerna-lite/commit/9e8e9e7c65390b57cabbe2ab59ecebba37cca878)) - by @ghiscoding
* **deps:** drop load-json-file replace with native code ([#1341](https://github.com/lerna-lite/lerna-lite/issues/1341)) ([272050d](https://github.com/lerna-lite/lerna-lite/commit/272050d4a9b80b789008c04a0296a3ac94c81467)) - by @ghiscoding
* **deps:** drop tinyglobby replace with native code ([#1340](https://github.com/lerna-lite/lerna-lite/issues/1340)) ([56ac4d4](https://github.com/lerna-lite/lerna-lite/commit/56ac4d45dc0ee7bbfd9b2789eb321b07f2dc6bee)) - by @ghiscoding
* **deps:** replace p-map, p-list and p-queue with native code ([#1337](https://github.com/lerna-lite/lerna-lite/issues/1337)) ([d661044](https://github.com/lerna-lite/lerna-lite/commit/d6610445c6ad16558540fc91c064dbbc5a68d89e)) - by @ghiscoding

### Bug Fixes

* **core:** add missing fs-utils optional arguments ([#1335](https://github.com/lerna-lite/lerna-lite/issues/1335)) ([4dab97d](https://github.com/lerna-lite/lerna-lite/commit/4dab97de5b1e72e194dd304a801150976c77b587)) - by @ghiscoding
* **deps:** update inquirer packages ([#1339](https://github.com/lerna-lite/lerna-lite/issues/1339)) ([bee077e](https://github.com/lerna-lite/lerna-lite/commit/bee077e5d524b9ed16db8d9de3a183a9c95529f6)) - by @renovate[bot]

## [5.2.2](https://github.com/lerna-lite/lerna-lite/compare/v5.2.1...v5.2.2) (2026-05-25)

### Bug Fixes

* **deps:** replace `columnify` with native implementation ([#1330](https://github.com/lerna-lite/lerna-lite/issues/1330)) ([1887f43](https://github.com/lerna-lite/lerna-lite/commit/1887f437d763d4ff7d451b63d846321d8d7467a8)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1332](https://github.com/lerna-lite/lerna-lite/issues/1332)) ([9b980fe](https://github.com/lerna-lite/lerna-lite/commit/9b980fe4742400d72d6c7b2aa4900600ee95f26f)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1329](https://github.com/lerna-lite/lerna-lite/issues/1329)) ([f5e9829](https://github.com/lerna-lite/lerna-lite/commit/f5e9829e34651862793f926e9a56b12982af83b5)) - by @renovate[bot]

## [5.2.1](https://github.com/lerna-lite/lerna-lite/compare/v5.2.0...v5.2.1) (2026-05-01)

### Bug Fixes

* **deps:** replace `fs-extra` with native Node.js APIs ([#1318](https://github.com/lerna-lite/lerna-lite/issues/1318)) ([b1cd7f1](https://github.com/lerna-lite/lerna-lite/commit/b1cd7f176100a7dafc78b78db4ac34491f23b64d)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1322](https://github.com/lerna-lite/lerna-lite/issues/1322)) ([d1e80e5](https://github.com/lerna-lite/lerna-lite/commit/d1e80e57ee344b910917006c28b8bbec5ea19eda)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1321](https://github.com/lerna-lite/lerna-lite/issues/1321)) ([940af9a](https://github.com/lerna-lite/lerna-lite/commit/940af9add499af1ee5b7fb1c6908a8a7fe3ac3f1)) - by @renovate[bot]

## [5.2.0](https://github.com/lerna-lite/lerna-lite/compare/v5.1.0...v5.2.0) (2026-04-24)

### Features

* **deps:** migrate from execa to tinyexec ([#1316](https://github.com/lerna-lite/lerna-lite/issues/1316)) ([b3de36d](https://github.com/lerna-lite/lerna-lite/commit/b3de36d5d5a8d3ee2c6dec6aec8063c6b5ab6986)) - by @ghiscoding
* **run:** add --aggregate-output for child processes in large monorepo ([#1317](https://github.com/lerna-lite/lerna-lite/issues/1317)) ([bd1f908](https://github.com/lerna-lite/lerna-lite/commit/bd1f90818df972f4314217ce6f2ee57625a65b22)) - by @ghiscoding

### Bug Fixes

* **core:** replace deprecated url.parse with WHATWG URL API ([#1315](https://github.com/lerna-lite/lerna-lite/issues/1315)) ([4b76cd9](https://github.com/lerna-lite/lerna-lite/commit/4b76cd90e1f3023eece49f240f843fb95ac8d582)) - by @ghiscoding

## [5.1.0](https://github.com/lerna-lite/lerna-lite/compare/v5.0.0...v5.1.0) (2026-04-20)

### Features

* add `--no-shell` for lerna exec/watch to avoid DEP0190 warning ([#1309](https://github.com/lerna-lite/lerna-lite/issues/1309)) ([7b7e61c](https://github.com/lerna-lite/lerna-lite/commit/7b7e61c4a384b8e0a4cde8e709c944b80abb8113)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#1310](https://github.com/lerna-lite/lerna-lite/issues/1310)) ([d8fcd69](https://github.com/lerna-lite/lerna-lite/commit/d8fcd69f60d7dd14b8bda2ec969e1ee91f3f02fa)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1311](https://github.com/lerna-lite/lerna-lite/issues/1311)) ([1f96daf](https://github.com/lerna-lite/lerna-lite/commit/1f96daf7eecbaaa4a3bb2664f1db8d15f91df03a)) - by @renovate[bot]

## [5.0.0](https://github.com/lerna-lite/lerna-lite/compare/v4.11.5...v5.0.0) (2026-04-02)

### ⚠ BREAKING CHANGES

* use native import.meta.dirname/filename (#1302)
* **build:** use `module --nodenext` instead of bundler/esnext (#1301)
* bump NodeJS requirement to Node v22.17 (#1299)
* **deps:** upgrade all Inquirer dependencies to new major (#1297)
* remove deprecated code `--remove-package-fields` (#1295)
* **core:** replace tinyrainbow with native `util.styleText()` (#1293)

### Bug Fixes

* **core:** replace `glob-parent` with internal implementation ([#1282](https://github.com/lerna-lite/lerna-lite/issues/1282)) ([b1ebb59](https://github.com/lerna-lite/lerna-lite/commit/b1ebb597c41b7fc523cf6ed798eaac299acd11f2)) - by @ghiscoding

### Miscellaneous Chores

* **deps:** upgrade all Inquirer dependencies to new major ([#1297](https://github.com/lerna-lite/lerna-lite/issues/1297)) ([9180bc7](https://github.com/lerna-lite/lerna-lite/commit/9180bc7d0588cc5fe8db62633122a0ebc381850a)) - by @ghiscoding

### Code Refactoring

* **build:** use `module --nodenext` instead of bundler/esnext ([#1301](https://github.com/lerna-lite/lerna-lite/issues/1301)) ([14990ba](https://github.com/lerna-lite/lerna-lite/commit/14990bae3a6c3d300d8c0fd46a05d44a8b726cdf)) - by @ghiscoding
* bump NodeJS requirement to Node v22.17 ([#1299](https://github.com/lerna-lite/lerna-lite/issues/1299)) ([91ca715](https://github.com/lerna-lite/lerna-lite/commit/91ca715121915d64a0e08dca28758268eba0de77)) - by @ghiscoding
* **core:** replace tinyrainbow with native `util.styleText()` ([#1293](https://github.com/lerna-lite/lerna-lite/issues/1293)) ([1d36057](https://github.com/lerna-lite/lerna-lite/commit/1d360571668a99fb30dac1b4877c2ee0d4453773)) - by @ghiscoding
* remove deprecated code `--remove-package-fields` ([#1295](https://github.com/lerna-lite/lerna-lite/issues/1295)) ([072c863](https://github.com/lerna-lite/lerna-lite/commit/072c8635401be56f7e9d8a04645bc9923688c7d2)) - by @ghiscoding
* use native import.meta.dirname/filename ([#1302](https://github.com/lerna-lite/lerna-lite/issues/1302)) ([9a4f686](https://github.com/lerna-lite/lerna-lite/commit/9a4f6867faada0611f8fd2f5097eb01f8f83eb9d)) - by @ghiscoding

## [4.11.5](https://github.com/lerna-lite/lerna-lite/compare/v4.11.4...v4.11.5) (2026-03-14)

### Bug Fixes

* **deps:** replace write-pkg with internal writePackage utility ([#1277](https://github.com/lerna-lite/lerna-lite/issues/1277)) ([819c5c9](https://github.com/lerna-lite/lerna-lite/commit/819c5c9500b155bf152222ba90de6b7747615e99)) - by @ghiscoding

## [4.11.4](https://github.com/lerna-lite/lerna-lite/compare/v4.11.3...v4.11.4) (2026-03-07)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1269](https://github.com/lerna-lite/lerna-lite/issues/1269)) ([6c82fab](https://github.com/lerna-lite/lerna-lite/commit/6c82fabb25b273b4cdd2b4e0b7870eb80ad52cb5)) - by @renovate[bot]

## [4.11.3](https://github.com/lerna-lite/lerna-lite/compare/v4.11.2...v4.11.3) (2026-02-19)

**Note:** Version bump only for package @lerna-lite/core

## [4.11.2](https://github.com/lerna-lite/lerna-lite/compare/v4.11.1...v4.11.2) (2026-02-07)

**Note:** Version bump only for package @lerna-lite/core

## [4.11.0](https://github.com/lerna-lite/lerna-lite/compare/v4.10.5...v4.11.0) (2026-01-16)

### ✨ Features

* add customizable remote Release Header & Footer messages ([#1243](https://github.com/lerna-lite/lerna-lite/issues/1243)) ([5ad8425](https://github.com/lerna-lite/lerna-lite/commit/5ad8425ca9c3539a9548d88aa6d311a3bd64578e)) - by @ghiscoding

### 🐞 Bug Fixes

* **deps:** update all non-major dependencies ([#1228](https://github.com/lerna-lite/lerna-lite/issues/1228)) ([1af11c7](https://github.com/lerna-lite/lerna-lite/commit/1af11c706479569228a34498cb2a48599e21b301)) - by @renovate[bot]
* support `catalogs.default` if provided in `resolveDependencyCatalogProtocol` ([#1241](https://github.com/lerna-lite/lerna-lite/issues/1241)) ([0bf2248](https://github.com/lerna-lite/lerna-lite/commit/0bf2248333b50741e50b24e185757d3350e76fe4)) - by @ghoullier

## [4.10.5](https://github.com/lerna-lite/lerna-lite/compare/v4.10.4...v4.10.5) (2026-01-07)

### 🐞 Bug Fixes

* auth token provided from `.npmrc` should still work, fixes [#1229](https://github.com/lerna-lite/lerna-lite/issues/1229) ([#1232](https://github.com/lerna-lite/lerna-lite/issues/1232)) ([81338cf](https://github.com/lerna-lite/lerna-lite/commit/81338cfbd210f646a71e6c971bccc6c531984289)) - by @ghiscoding

## [4.10.4](https://github.com/lerna-lite/lerna-lite/compare/v4.10.3...v4.10.4) (2026-01-06)

### 🐞 Bug Fixes

* custom registry authentication failure, fixes [#1229](https://github.com/lerna-lite/lerna-lite/issues/1229) ([#1230](https://github.com/lerna-lite/lerna-lite/issues/1230)) ([551a56f](https://github.com/lerna-lite/lerna-lite/commit/551a56f50515d2a84d6cad73198c77a09faa1da7)) - by @ghiscoding
* **version:** comment on issues/PRs should work on Windows ([#1227](https://github.com/lerna-lite/lerna-lite/issues/1227)) ([f7e18da](https://github.com/lerna-lite/lerna-lite/commit/f7e18daa205c3877da19c44f654396db9454e302)) - by @ghiscoding

## [4.10.3](https://github.com/lerna-lite/lerna-lite/compare/v4.10.2...v4.10.3) (2025-12-27)

### 🐞 Bug Fixes

* use args to run git show command ([#1216](https://github.com/lerna-lite/lerna-lite/issues/1216)) ([9c255e5](https://github.com/lerna-lite/lerna-lite/commit/9c255e5ac1903c2234886487b72793593c49b8ad)) - by @ghoullier

## [4.10.2](https://github.com/lerna-lite/lerna-lite/compare/v4.10.1...v4.10.2) (2025-12-13)

**Note:** Version bump only for package @lerna-lite/core

## [4.10.1](https://github.com/lerna-lite/lerna-lite/compare/v4.10.0...v4.10.1) (2025-12-12)

### Bug Fixes

* move Comments on Issues/PRs from lerna publish to version ([#1208](https://github.com/lerna-lite/lerna-lite/issues/1208)) ([c2d8e7a](https://github.com/lerna-lite/lerna-lite/commit/c2d8e7ae71ee58fccd6ff5213c309b7c2b954569)) - by @ghiscoding

## [4.10.0](https://github.com/lerna-lite/lerna-lite/compare/v4.9.4...v4.10.0) (2025-12-12)

### Features

* **publish:** Comment on issues/PRs resolved by release, fix [#1198](https://github.com/lerna-lite/lerna-lite/issues/1198) ([#1200](https://github.com/lerna-lite/lerna-lite/issues/1200)) ([5b0cef9](https://github.com/lerna-lite/lerna-lite/commit/5b0cef9f86cf3c798927dcd2cdb73444e9d00b80)) - by @ghiscoding
* verify OIDC in both dry-run and normal publish mode ([#1195](https://github.com/lerna-lite/lerna-lite/issues/1195)) ([4286a59](https://github.com/lerna-lite/lerna-lite/commit/4286a59b7e18f6006022e204d23c50d5e79bb8e5)) - by @jcpoirier20

## [4.9.4](https://github.com/lerna-lite/lerna-lite/compare/v4.9.3...v4.9.4) (2025-11-27)

**Note:** Version bump only for package @lerna-lite/core

## [4.9.3](https://github.com/lerna-lite/lerna-lite/compare/v4.9.2...v4.9.3) (2025-11-20)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1184](https://github.com/lerna-lite/lerna-lite/issues/1184)) ([ed17bf7](https://github.com/lerna-lite/lerna-lite/commit/ed17bf7d1e1ebe8af53b321b83ac774e20454d96)) - by @renovate[bot]
* **deps:** update all non-major dependencies ([#1188](https://github.com/lerna-lite/lerna-lite/issues/1188)) ([aea4b22](https://github.com/lerna-lite/lerna-lite/commit/aea4b22f4b13ad5bddc2b87e335f707084f7011e)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1187](https://github.com/lerna-lite/lerna-lite/issues/1187)) ([45fccea](https://github.com/lerna-lite/lerna-lite/commit/45fccea8a2610bf351668a20ce05feee3efce783)) - by @renovate[bot]

## [4.9.2](https://github.com/lerna-lite/lerna-lite/compare/v4.9.1...v4.9.2) (2025-11-04)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1183](https://github.com/lerna-lite/lerna-lite/issues/1183)) ([d28556c](https://github.com/lerna-lite/lerna-lite/commit/d28556ce6713a049fee697299541f00a9f1805a4)) - by @renovate[bot]
* **deps:** update dependency write-file-atomic to v7 ([#1179](https://github.com/lerna-lite/lerna-lite/issues/1179)) ([1610903](https://github.com/lerna-lite/lerna-lite/commit/1610903d35cf027358574b81d4607f561eb7d145)) - by @renovate[bot]
* Suppress ExitPromptError when leaving the prompt ([#1174](https://github.com/lerna-lite/lerna-lite/issues/1174)) ([d8223a6](https://github.com/lerna-lite/lerna-lite/commit/d8223a61b358788f132db91cbe5d38086efd7007)) - by @heavenshell
* supress log file generation when terminating the prompt ([#1176](https://github.com/lerna-lite/lerna-lite/issues/1176)) ([0ef1b71](https://github.com/lerna-lite/lerna-lite/commit/0ef1b719cff50c7ab15d5d962f2da12b8220a1bc)) - by @heavenshell

## [4.9.1](https://github.com/lerna-lite/lerna-lite/compare/v4.9.0...v4.9.1) (2025-10-17)

### Bug Fixes

* allow Bun "catalog" and "catalogs" in top-level `package.json` ([#1165](https://github.com/lerna-lite/lerna-lite/issues/1165)) ([2e3cf4b](https://github.com/lerna-lite/lerna-lite/commit/2e3cf4bdf186961eda5d8243fc5e32173bc168ab)) - by @ghiscoding
* **deps:** migrate from picomatch to zeptomatch to filter packages ([#1155](https://github.com/lerna-lite/lerna-lite/issues/1155)) ([09588f8](https://github.com/lerna-lite/lerna-lite/commit/09588f805c46484e70522e769883cefdf81bbffe)) - by @ghiscoding
* **deps:** replace `resolve-from` with native code ([#1156](https://github.com/lerna-lite/lerna-lite/issues/1156)) ([433cdb5](https://github.com/lerna-lite/lerna-lite/commit/433cdb532109bcfb4c9bd26ea6c1f3cf1e5523b8)) - by @ghiscoding
* **deps:** replace console-control-strings/color-support w/tinyrainbow in npmlog ([#1159](https://github.com/lerna-lite/lerna-lite/issues/1159)) ([b553861](https://github.com/lerna-lite/lerna-lite/commit/b55386119ca2f3ba71ae1f6e9a65c2e5020feb1a)) - by @ghiscoding
* **deps:** update dependency p-queue to v9 ([#1162](https://github.com/lerna-lite/lerna-lite/issues/1162)) ([a70688b](https://github.com/lerna-lite/lerna-lite/commit/a70688b7324db11c69d61b11f8389c0eef89d22b)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1172](https://github.com/lerna-lite/lerna-lite/issues/1172)) ([b51e654](https://github.com/lerna-lite/lerna-lite/commit/b51e654bc0e7d2e5b4aba4aab224e1b471329ea9)) - by @renovate[bot]

## [4.9.0](https://github.com/lerna-lite/lerna-lite/compare/v4.8.0...v4.9.0) (2025-09-26)

### Features

* support OIDC trusted publishing ([#1150](https://github.com/lerna-lite/lerna-lite/issues/1150)) ([0cd23a8](https://github.com/lerna-lite/lerna-lite/commit/0cd23a87fb2b9198d6b9e4f488ff7915d0580db2)) - by @ghiscoding

## [4.8.0](https://github.com/lerna-lite/lerna-lite/compare/v4.7.3...v4.8.0) (2025-09-20)

### Features

* support Yarn Catalogs, fixes [#1146](https://github.com/lerna-lite/lerna-lite/issues/1146) ([#1148](https://github.com/lerna-lite/lerna-lite/issues/1148)) ([64a48b1](https://github.com/lerna-lite/lerna-lite/commit/64a48b1f30a769da9569ea7b826d719e41416ea4)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#1126](https://github.com/lerna-lite/lerna-lite/issues/1126)) ([a9728f7](https://github.com/lerna-lite/lerna-lite/commit/a9728f71ffe82553e33b3c7ee0b3cacdc804112f)) - by @renovate[bot]
* **deps:** update dependency @npmcli/run-script to v10 ([#1135](https://github.com/lerna-lite/lerna-lite/issues/1135)) ([480837b](https://github.com/lerna-lite/lerna-lite/commit/480837b9660e7903ceac10301ff2db1d8981fd8b)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1138](https://github.com/lerna-lite/lerna-lite/issues/1138)) ([9ae13cd](https://github.com/lerna-lite/lerna-lite/commit/9ae13cd35e30c714abd88b3d9832c0b6bd663e20)) - by @renovate[bot]
* supports catalogs.default ([#1141](https://github.com/lerna-lite/lerna-lite/issues/1141)) ([ba5f5ec](https://github.com/lerna-lite/lerna-lite/commit/ba5f5ec110e5b28186f883e34858233215fe9c74)) - by @dvcolomban

## [4.7.3](https://github.com/lerna-lite/lerna-lite/compare/v4.7.2...v4.7.3) (2025-08-29)

### Bug Fixes

* **deps:** update inquirer packages ([#1122](https://github.com/lerna-lite/lerna-lite/issues/1122)) ([7445d62](https://github.com/lerna-lite/lerna-lite/commit/7445d6212bcc7f43ba8fc1f2f98cee257b61393b)) - by @renovate[bot]
* peer deps with `workspace:` shouldn't duplicate version to devDeps ([#1119](https://github.com/lerna-lite/lerna-lite/issues/1119)) ([089becf](https://github.com/lerna-lite/lerna-lite/commit/089becf649d9791cc3927d56c7bb4bf755153bab)) - by @ghiscoding

## [4.7.2](https://github.com/lerna-lite/lerna-lite/compare/v4.7.1...v4.7.2) (2025-08-16)

### Bug Fixes

* all dependencies with Catalog protocol should be replaced ([#1115](https://github.com/lerna-lite/lerna-lite/issues/1115)) ([922c228](https://github.com/lerna-lite/lerna-lite/commit/922c228f473c96593fe68b9f6392178d904b9fef)) - by @ghiscoding

## [4.7.1](https://github.com/lerna-lite/lerna-lite/compare/v4.7.0...v4.7.1) (2025-08-13)

### Bug Fixes

* dep w/wo Catalog should work with 2 different devDeps/peerDeps ([#1110](https://github.com/lerna-lite/lerna-lite/issues/1110)) ([4b78d82](https://github.com/lerna-lite/lerna-lite/commit/4b78d824da96655a5af927aae1db7eb792615a5e)) - by @ghiscoding

## [4.7.0](https://github.com/lerna-lite/lerna-lite/compare/v4.6.2...v4.7.0) (2025-08-08)

**Note:** Version bump only for package @lerna-lite/core

## [4.6.2](https://github.com/lerna-lite/lerna-lite/compare/v4.6.1...v4.6.2) (2025-07-25)

### Bug Fixes

* **deps:** update inquirer packages ([#1093](https://github.com/lerna-lite/lerna-lite/issues/1093)) ([57c599a](https://github.com/lerna-lite/lerna-lite/commit/57c599a9838ac8185bc98378a32678edd3075ee2)) - by @renovate[bot]

## [4.6.1](https://github.com/lerna-lite/lerna-lite/compare/v4.6.0...v4.6.1) (2025-07-11)

### Bug Fixes

* **core:** reimplement custom strong-log-transformer, fixes [#1089](https://github.com/lerna-lite/lerna-lite/issues/1089) ([#1090](https://github.com/lerna-lite/lerna-lite/issues/1090)) ([f225fff](https://github.com/lerna-lite/lerna-lite/commit/f225fff755f07c2a870ef7b3d5df4d247ce095f2)) - by @ghiscoding
* **publish:** deprecate/rename removePackageFields to stripPackageKeys ([#1088](https://github.com/lerna-lite/lerna-lite/issues/1088)) ([a4d8772](https://github.com/lerna-lite/lerna-lite/commit/a4d877266b8e6627e15547672de7ec938869c631)) - by @ghiscoding

## [4.6.0](https://github.com/lerna-lite/lerna-lite/compare/v4.5.1...v4.6.0) (2025-07-08)

### Features

* **deps:** drop `strong-log-transformer` dependency ([#1085](https://github.com/lerna-lite/lerna-lite/issues/1085)) ([b0d8adb](https://github.com/lerna-lite/lerna-lite/commit/b0d8adb074c833c7afabed6bc850a6fdbba2f06a)) - by @ghiscoding
* **deps:** replace `multimatch` with `picomatch` ([#1084](https://github.com/lerna-lite/lerna-lite/issues/1084)) ([0855731](https://github.com/lerna-lite/lerna-lite/commit/0855731435d2217c053074b7a5720b7b8d618c2a)) - by @ghiscoding

### Bug Fixes

* **core:** root pkg might not have version to show in lifecycle scripts ([d8c54c5](https://github.com/lerna-lite/lerna-lite/commit/d8c54c5042d6a1081f5a2e8cb68de55020ad1e6b)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1080](https://github.com/lerna-lite/lerna-lite/issues/1080)) ([8b4ff06](https://github.com/lerna-lite/lerna-lite/commit/8b4ff069a5b41ec0be39774c1aa9c960b70f63c7)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1081](https://github.com/lerna-lite/lerna-lite/issues/1081)) ([a223df2](https://github.com/lerna-lite/lerna-lite/commit/a223df27f19a0445b56dfdde9ad9011945a393ce)) - by @renovate[bot]

## [4.5.1](https://github.com/lerna-lite/lerna-lite/compare/v4.5.0...v4.5.1) (2025-06-29)

### Bug Fixes

* zeptomatch should be install as dependency not devDeps, fix [#1076](https://github.com/lerna-lite/lerna-lite/issues/1076) ([#1078](https://github.com/lerna-lite/lerna-lite/issues/1078)) ([c18aaea](https://github.com/lerna-lite/lerna-lite/commit/c18aaeaaf2744e1b00351d5ab2b63a3d62cbc346)) - by @ghiscoding

## [4.5.0](https://github.com/lerna-lite/lerna-lite/compare/v4.4.1...v4.5.0) (2025-06-27)

### Features

* **deps:** replace `cosmiconfig` with `lilconfig` ([#1073](https://github.com/lerna-lite/lerna-lite/issues/1073)) ([719358e](https://github.com/lerna-lite/lerna-lite/commit/719358e8fbae7f0513b9118d28bae2349d7c87de)) - by @ghiscoding
* **deps:** replace `minimatch` with `zeptomatch` ([#1074](https://github.com/lerna-lite/lerna-lite/issues/1074)) ([8bc67cb](https://github.com/lerna-lite/lerna-lite/commit/8bc67cbcbd66ddc20356d978c5e6e089bcf34fb6)) - by @ghiscoding

## [4.4.1](https://github.com/lerna-lite/lerna-lite/compare/v4.4.0...v4.4.1) (2025-06-13)

### Bug Fixes

* add missing npmClient needed for Catalog while newing QueryGraph ([#1070](https://github.com/lerna-lite/lerna-lite/issues/1070)) ([eda2aac](https://github.com/lerna-lite/lerna-lite/commit/eda2aac1f7ea6387df39cf4c969ad6c7ae4f2681)) - by @ghiscoding

## [4.4.0](https://github.com/lerna-lite/lerna-lite/compare/v4.3.0...v4.4.0) (2025-06-13)

### Features

* support Bun Catalogs, fixes [#1063](https://github.com/lerna-lite/lerna-lite/issues/1063) ([#1065](https://github.com/lerna-lite/lerna-lite/issues/1065)) ([4f1e1aa](https://github.com/lerna-lite/lerna-lite/commit/4f1e1aacf0fcf00f42700cda73e7b9f735d17f2e)) - by @ghiscoding

### Bug Fixes

* pnpm catalog should detect git changes with named catalog ([#1064](https://github.com/lerna-lite/lerna-lite/issues/1064)) ([4d994ed](https://github.com/lerna-lite/lerna-lite/commit/4d994ed54f2c8b481a8bd09f40c3de0967e3c753)) - by @ghiscoding

## [4.3.0](https://github.com/lerna-lite/lerna-lite/compare/v4.2.0...v4.3.0) (2025-05-29)

### Features

* **deps:** replace `temp-dir`, `tempy` and `make-dir` with native code ([#1056](https://github.com/lerna-lite/lerna-lite/issues/1056)) ([60d1669](https://github.com/lerna-lite/lerna-lite/commit/60d16693f0aedeb6a65648c75ffb5f7ec9f5f445)) - by @ghiscoding

### Bug Fixes

* **deps:** replace `is-ci` with `ci-info.isCI` ([#1057](https://github.com/lerna-lite/lerna-lite/issues/1057)) ([0ac0aaa](https://github.com/lerna-lite/lerna-lite/commit/0ac0aaaedaf87b21e332e8e5779e1390c0ec4996)) - by @ghiscoding
* **deps:** update inquirer packages ([#1058](https://github.com/lerna-lite/lerna-lite/issues/1058)) ([33b1ccf](https://github.com/lerna-lite/lerna-lite/commit/33b1ccf59377bb92d08ebad04dcc7d8934986d30)) - by @renovate[bot]

## [4.2.0](https://github.com/lerna-lite/lerna-lite/compare/v4.1.2...v4.2.0) (2025-05-23)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1038](https://github.com/lerna-lite/lerna-lite/issues/1038)) ([b285218](https://github.com/lerna-lite/lerna-lite/commit/b285218259b45c73b3aa3f9627adb7057b589bd6)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1047](https://github.com/lerna-lite/lerna-lite/issues/1047)) ([aa49ff8](https://github.com/lerna-lite/lerna-lite/commit/aa49ff8b653fa4e3978bbe5ef9ca3396e37e2407)) - by @renovate[bot]

## [4.1.2](https://github.com/lerna-lite/lerna-lite/compare/v4.1.1...v4.1.2) (2025-05-12)

### Bug Fixes

* **deps:** update inquirer packages ([#1035](https://github.com/lerna-lite/lerna-lite/issues/1035)) ([16b6745](https://github.com/lerna-lite/lerna-lite/commit/16b67458e086b320badf951c961ffad7408987b0)) - by @renovate[bot]

## [4.1.1](https://github.com/lerna-lite/lerna-lite/compare/v4.1.0...v4.1.1) (2025-04-29)

### Bug Fixes

* pnpm local catalog changes should be reflected in packages ([#1028](https://github.com/lerna-lite/lerna-lite/issues/1028)) ([20479ca](https://github.com/lerna-lite/lerna-lite/commit/20479ca8f6a33b4f930af7198222e60bf914c2e7)) - by @ghiscoding

## [4.1.0](https://github.com/lerna-lite/lerna-lite/compare/v4.0.0...v4.1.0) (2025-04-29)

### Features

* **core:** upgrade to Execa v9 ([#1019](https://github.com/lerna-lite/lerna-lite/issues/1019)) ([0e41889](https://github.com/lerna-lite/lerna-lite/commit/0e41889d15ddb6e968b987598406d666749298ec)) - by @ghiscoding

### Bug Fixes

* **core:** fix wrong regexp about workspace protocol ([#1012](https://github.com/lerna-lite/lerna-lite/issues/1012)) ([eb4c47c](https://github.com/lerna-lite/lerna-lite/commit/eb4c47ca5ab08866f0abbab842b24d7c85b240a9)) - by @Mister-Hope
* **deps:** update all non-major dependencies ([#1014](https://github.com/lerna-lite/lerna-lite/issues/1014)) ([cbf1ff0](https://github.com/lerna-lite/lerna-lite/commit/cbf1ff0681cb0ec3f76dc9f7de54d5531d3415af)) - by @renovate[bot]
* **deps:** update dependency @inquirer/select to ^4.2.0 ([#1022](https://github.com/lerna-lite/lerna-lite/issues/1022)) ([ba1b380](https://github.com/lerna-lite/lerna-lite/commit/ba1b3806a9f59fa8038d5e2dec4c47365d06f04f)) - by @renovate[bot]
* **deps:** update inquirer packages ([#1015](https://github.com/lerna-lite/lerna-lite/issues/1015)) ([c16622a](https://github.com/lerna-lite/lerna-lite/commit/c16622ae73580b77cbc44de88cd9032acf2d9c0a)) - by @renovate[bot]
* **version:** pnpm catalog changes should be reflected in packages ([#1023](https://github.com/lerna-lite/lerna-lite/issues/1023)) ([1058573](https://github.com/lerna-lite/lerna-lite/commit/10585739a0c85191d7a8f5aa0aaa7f97b34d2752)) - by @ghiscoding

## [4.0.0](https://github.com/lerna-lite/lerna-lite/compare/v3.12.3...v4.0.0) (2025-03-28)

> [!NOTE]
> Please visit the [v4.0.0](https://github.com/lerna-lite/lerna-lite/releases/tag/v4.0.0) release for more details about the migration.

### ⚠ BREAKING CHANGES

* **deps:** update all major npm & other deps (#1008)
* **deps:** bump minimum Node version to ^20.17.0 || >=22.9.0 (#1000)
* **version:** change default "describe [Git] tag" pattern to `v*` (#1001)
* **watch:** upgrade Chokidar to v4.0 major version (#1004)

### Bug Fixes

* **deps:** bump minimum Node version to ^20.17.0 || >=22.9.0 ([#1000](https://github.com/lerna-lite/lerna-lite/issues/1000)) ([9a87d82](https://github.com/lerna-lite/lerna-lite/commit/9a87d82ff71f274dd41a0cd85f9036f11c2525b7)) - by @ghiscoding
* **deps:** update all major npm & other deps ([#1008](https://github.com/lerna-lite/lerna-lite/issues/1008)) ([332a1c0](https://github.com/lerna-lite/lerna-lite/commit/332a1c0c06dbb2d7354fecf53c3433e8d1d5e2bf)) - by @ghiscoding
* **deps:** update inquirer packages ([#996](https://github.com/lerna-lite/lerna-lite/issues/996)) ([6eb5a80](https://github.com/lerna-lite/lerna-lite/commit/6eb5a80d9dd42898b8028712cd15abc7959ade3b)) - by @renovate[bot]
* **publish:** replace +{SHA} with .{SHA} in lerna publish --canary ([#999](https://github.com/lerna-lite/lerna-lite/issues/999)) ([26da1a9](https://github.com/lerna-lite/lerna-lite/commit/26da1a9ba36a2fb71b082786572f1edb5ee19efc)) - by @ghiscoding
* **version:** change default "describe [Git] tag" pattern to `v*` ([#1001](https://github.com/lerna-lite/lerna-lite/issues/1001)) ([6b0f1e9](https://github.com/lerna-lite/lerna-lite/commit/6b0f1e90ac50437f355fd2c92fe9e4e964ecadc4)) - by @ghiscoding
* **watch:** upgrade Chokidar to v4.0 major version ([#1004](https://github.com/lerna-lite/lerna-lite/issues/1004)) ([d376975](https://github.com/lerna-lite/lerna-lite/commit/d3769750b63446f83f04ae797fbdb8863a18c311)) - by @ghiscoding

## [3.12.3](https://github.com/lerna-lite/lerna-lite/compare/v3.12.2...v3.12.3) (2025-03-12)

### Bug Fixes

* **deps:** update inquirer packages ([#994](https://github.com/lerna-lite/lerna-lite/issues/994)) ([a6bfed2](https://github.com/lerna-lite/lerna-lite/commit/a6bfed284e65be34b41d12947b8897aeb861f472)) - by @renovate[bot]
* use cosmiconfig global searchStrategy to fix breaking behaviour ([#992](https://github.com/lerna-lite/lerna-lite/issues/992)) ([5f1cd42](https://github.com/lerna-lite/lerna-lite/commit/5f1cd42fe9b2057c726ae57463cbac8ca2b68a42)) - by @ghiscoding

## [3.12.1](https://github.com/lerna-lite/lerna-lite/compare/v3.12.0...v3.12.1) (2025-02-18)

### Bug Fixes

* **deps:** update inquirer packages ([#980](https://github.com/lerna-lite/lerna-lite/issues/980)) ([2c7eb45](https://github.com/lerna-lite/lerna-lite/commit/2c7eb45e2185a4ebf4bb203d43c47f24d2f8b808)) - by @renovate[bot]

## [3.12.0](https://github.com/lerna-lite/lerna-lite/compare/v3.11.0...v3.12.0) (2025-01-31)

### Features

* **publish:** support pnpm `catalog:` protocol with lerna publish ([#975](https://github.com/lerna-lite/lerna-lite/issues/975)) ([1dd3dc7](https://github.com/lerna-lite/lerna-lite/commit/1dd3dc74f2021a049cffb9f11af89a6890176d17)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#971](https://github.com/lerna-lite/lerna-lite/issues/971)) ([24d1bbc](https://github.com/lerna-lite/lerna-lite/commit/24d1bbccb3c263c53212e373ffe7d2fe1692551e)) - by @renovate[bot]
* **deps:** update dependency tinyrainbow to v2 ([#973](https://github.com/lerna-lite/lerna-lite/issues/973)) ([2c14288](https://github.com/lerna-lite/lerna-lite/commit/2c14288407e12d82b02fa2641c0d0b46990b7f6a)) - by @renovate[bot]
* **deps:** update inquirer packages ([#970](https://github.com/lerna-lite/lerna-lite/issues/970)) ([dc737b6](https://github.com/lerna-lite/lerna-lite/commit/dc737b6403f8cc6c24d3bc4ca161eff359f0b653)) - by @renovate[bot]
* **deps:** update inquirer packages ([#974](https://github.com/lerna-lite/lerna-lite/issues/974)) ([2e6caf6](https://github.com/lerna-lite/lerna-lite/commit/2e6caf6c1a2fe5f3d897e9303076636d9faba3a6)) - by @renovate[bot]

## [3.11.0](https://github.com/lerna-lite/lerna-lite/compare/v3.10.1...v3.11.0) (2025-01-02)

### Features

* **core:** support `catalog:` protocol ([#965](https://github.com/lerna-lite/lerna-lite/issues/965)) ([4d739e2](https://github.com/lerna-lite/lerna-lite/commit/4d739e25a44c46e5df24df156fc8b36ad49d0989)) - by @Mister-Hope

### Bug Fixes

* **deps:** update all non-major dependencies ([#966](https://github.com/lerna-lite/lerna-lite/issues/966)) ([956ad09](https://github.com/lerna-lite/lerna-lite/commit/956ad098754c6869263afb92ec629be1ad968bbc)) - by @renovate[bot]
* **deps:** update dependency is-ci to v4 ([#968](https://github.com/lerna-lite/lerna-lite/issues/968)) ([d8424a7](https://github.com/lerna-lite/lerna-lite/commit/d8424a7bcedf7ae445977e198e706e642180ee27)) - by @renovate[bot]
* **deps:** update inquirer packages ([#967](https://github.com/lerna-lite/lerna-lite/issues/967)) ([3bc8dff](https://github.com/lerna-lite/lerna-lite/commit/3bc8dff3712c35a2ad86f49b51ad036e171c7805)) - by @renovate[bot]

## [3.10.1](https://github.com/lerna-lite/lerna-lite/compare/v3.10.0...v3.10.1) (2024-11-28)

### Bug Fixes

* **deps:** update inquirer packages to ^4.0.1 ([#956](https://github.com/lerna-lite/lerna-lite/issues/956)) ([55de3de](https://github.com/lerna-lite/lerna-lite/commit/55de3de4a623dd09c281c83c7f7e95c482144477)) - by @renovate[bot]
* **deps:** update inquirer packages to ^4.0.2 ([#961](https://github.com/lerna-lite/lerna-lite/issues/961)) ([eca73dc](https://github.com/lerna-lite/lerna-lite/commit/eca73dc72220910cd28e41413c20d62e3fac7a08)) - by @renovate[bot]

## [3.10.0](https://github.com/lerna-lite/lerna-lite/compare/v3.9.3...v3.10.0) (2024-10-15)

### Features

* support --scope filter options in all lerna commands ([#948](https://github.com/lerna-lite/lerna-lite/issues/948)) ([f72f893](https://github.com/lerna-lite/lerna-lite/commit/f72f893beb5b9c3c23c861caba06dab801c37435)) - by @farfromrefug

## [3.9.3](https://github.com/lerna-lite/lerna-lite/compare/v3.9.2...v3.9.3) (2024-10-08)

### Bug Fixes

* **deps:** replace `globby` with `tinyglobby` ([#941](https://github.com/lerna-lite/lerna-lite/issues/941)) ([be8d050](https://github.com/lerna-lite/lerna-lite/commit/be8d050dbe72b42ff98c8acbfdc0b3665396ed28)) - by @ghiscoding
* **deps:** replace `picocolors` with `tinyrainbow` ([#942](https://github.com/lerna-lite/lerna-lite/issues/942)) ([75fc4df](https://github.com/lerna-lite/lerna-lite/commit/75fc4dffca0f618c60a5932dab1a4a14ab8ee0ed)) - by @ghiscoding
* **deps:** update inquirer packages to v4 ([#944](https://github.com/lerna-lite/lerna-lite/issues/944)) ([c9be87d](https://github.com/lerna-lite/lerna-lite/commit/c9be87df2d650b334eafed4bfc077b0ccac29619)) - by @renovate[bot]

## [3.9.2](https://github.com/lerna-lite/lerna-lite/compare/v3.9.1...v3.9.2) (2024-09-28)

### Bug Fixes

* **deps:** replace `chalk` with `picocolors` ([#940](https://github.com/lerna-lite/lerna-lite/issues/940)) ([7850c65](https://github.com/lerna-lite/lerna-lite/commit/7850c655bf138a38a9c9fbd90a84c594c0138ef0)) - by @ghiscoding
* **deps:** update inquirer packages to v3 (major) ([#937](https://github.com/lerna-lite/lerna-lite/issues/937)) ([c53390a](https://github.com/lerna-lite/lerna-lite/commit/c53390a2e3e200daead8e04ddc6765fb12e29804)) - by @renovate[bot]

## [3.9.1](https://github.com/lerna-lite/lerna-lite/compare/v3.9.0...v3.9.1) (2024-09-07)

### Bug Fixes

* **deps:** update all non-major dependencies ([#927](https://github.com/lerna-lite/lerna-lite/issues/927)) ([a7a69e7](https://github.com/lerna-lite/lerna-lite/commit/a7a69e782e7e60a8ccda66a13c28d93b169a5b8d)) - by @renovate[bot]

## [3.9.0](https://github.com/lerna-lite/lerna-lite/compare/v3.8.0...v3.9.0) (2024-08-30)

### Features

* **publish:** support full file path for --summary-file ([#919](https://github.com/lerna-lite/lerna-lite/issues/919)) ([25b3718](https://github.com/lerna-lite/lerna-lite/commit/25b37184adff216655700cdc27cc9ec47ae291b7)) - by @ghiscoding

### Bug Fixes

* **core:** don't include other deps when `graphType` is provided ([#922](https://github.com/lerna-lite/lerna-lite/issues/922)) ([8fe05bc](https://github.com/lerna-lite/lerna-lite/commit/8fe05bcbb6572d63fcb832c921879bdb27654fce)) - by @ghiscoding
* **version:** enable changing commit message when using amend ([#920](https://github.com/lerna-lite/lerna-lite/issues/920)) ([d00c87e](https://github.com/lerna-lite/lerna-lite/commit/d00c87e356a0e97cafdabbe57a658d054ce096fe)) - by @ghiscoding

## [3.8.0](https://github.com/lerna-lite/lerna-lite/compare/v3.7.1...v3.8.0) (2024-08-05)

### Features

* **publish:** enable throttling when publishing modules ([#907](https://github.com/lerna-lite/lerna-lite/issues/907)) ([51e0ace](https://github.com/lerna-lite/lerna-lite/commit/51e0acebf79c9ee1f3352eed3a68eb09d8df6276)) - by @ghiscoding

### Bug Fixes

* **core:** use inquirer new modern approach to move away from legacy ([#897](https://github.com/lerna-lite/lerna-lite/issues/897)) ([4d07ed0](https://github.com/lerna-lite/lerna-lite/commit/4d07ed04962e2ffd04cfdb3c704e2b12cb5fe122)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#899](https://github.com/lerna-lite/lerna-lite/issues/899)) ([6e1f45a](https://github.com/lerna-lite/lerna-lite/commit/6e1f45a8d29cb76cbc9c19d8d18fb9b488284215)) - by @renovate[bot]
* **deps:** update all non-major dependencies ([#903](https://github.com/lerna-lite/lerna-lite/issues/903)) ([7dc9e7a](https://github.com/lerna-lite/lerna-lite/commit/7dc9e7ae021a6dbbac8c2eba1b117ba5ca85a514)) - by @renovate[bot]
* **deps:** update all non-major dependencies ([#908](https://github.com/lerna-lite/lerna-lite/issues/908)) ([2502959](https://github.com/lerna-lite/lerna-lite/commit/250295988c753d8bc6785bdb39b66fe843153500)) - by @renovate[bot]
* **deps:** update dependency write-json-file to v6 ([#905](https://github.com/lerna-lite/lerna-lite/issues/905)) ([754c57f](https://github.com/lerna-lite/lerna-lite/commit/754c57f591261ed7d25dd28f4a898688df5aee1a)) - by @renovate[bot]

## [3.7.1](https://github.com/lerna-lite/lerna-lite/compare/v3.7.0...v3.7.1) (2024-07-13)

### Bug Fixes

* **deps:** update all non-major dependencies ([#894](https://github.com/lerna-lite/lerna-lite/issues/894)) ([c2c40fa](https://github.com/lerna-lite/lerna-lite/commit/c2c40fa73c263dc73efbe2b16710f26854102eda)) - by @renovate[bot]
* **deps:** update dependency inquirer to v10 ([#896](https://github.com/lerna-lite/lerna-lite/issues/896)) ([d0f5298](https://github.com/lerna-lite/lerna-lite/commit/d0f52983ac2a4d02c69eb803fec806d5843192e6)) - by @ghiscoding

## [3.7.0](https://github.com/lerna-lite/lerna-lite/compare/v3.6.0...v3.7.0) (2024-07-05)

### Features

* add support for Yarn patch protocol ([#887](https://github.com/lerna-lite/lerna-lite/issues/887)) ([05579ab](https://github.com/lerna-lite/lerna-lite/commit/05579ab949fbdf8a83300a637aba0e5e89cb6a93)), closes [#223](https://github.com/lerna-lite/lerna-lite/issues/223) - by @petermetz
* **publish:** add `arboristLoadOptions` for optional `ignoreMissing` ([#889](https://github.com/lerna-lite/lerna-lite/issues/889)) ([f8417d1](https://github.com/lerna-lite/lerna-lite/commit/f8417d1eee5ecc8acbdff97afc7a044841a90920)) - by @ghiscoding

## [3.6.0](https://github.com/lerna-lite/lerna-lite/compare/v3.5.2...v3.6.0) (2024-06-27)

### Features

* **version:** option to not ignore scripts on lock update, fixes [#877](https://github.com/lerna-lite/lerna-lite/issues/877) ([#881](https://github.com/lerna-lite/lerna-lite/issues/881)) ([1b78b53](https://github.com/lerna-lite/lerna-lite/commit/1b78b53a19e20b21b589025ff2b287d583390975)) - by @ghiscoding

### Bug Fixes

* inline deprecated `npmlog` util dependency ([#882](https://github.com/lerna-lite/lerna-lite/issues/882)) ([9243e8e](https://github.com/lerna-lite/lerna-lite/commit/9243e8e0078c07add85dc997a4a04bfaf77a44e5)) - by @ghiscoding

## [3.5.1](https://github.com/lerna-lite/lerna-lite/compare/v3.5.0...v3.5.1) (2024-06-07)

### Bug Fixes

* **publish:** always bump & publish peer deps with `workspace:` protocol ([#873](https://github.com/lerna-lite/lerna-lite/issues/873)) ([0325539](https://github.com/lerna-lite/lerna-lite/commit/03255399018b19bd3a7de1f0ef9ee0c82ed6137e)) - by @ghiscoding

## [3.5.0](https://github.com/lerna-lite/lerna-lite/compare/v3.4.0...v3.5.0) (2024-06-03)

### Features

* **version:** add `--push-tags-one-by-one`, fixes [#701](https://github.com/lerna-lite/lerna-lite/issues/701) ([#871](https://github.com/lerna-lite/lerna-lite/issues/871)) ([88ad61b](https://github.com/lerna-lite/lerna-lite/commit/88ad61b11e87565d1615d451aef09b9b2d7b533c)) - by @ghiscoding

### Bug Fixes

* **version:** throw when using `workspace:` without allow peer bump, fixes [#869](https://github.com/lerna-lite/lerna-lite/issues/869) ([#870](https://github.com/lerna-lite/lerna-lite/issues/870)) ([12b29ee](https://github.com/lerna-lite/lerna-lite/commit/12b29ee67968522f090964d3f7c7ea221bbc2c68))

## [3.4.0](https://github.com/lerna-lite/lerna-lite/compare/v3.3.3...v3.4.0) (2024-05-15)

### Bug Fixes

* **deps:** update all non-major dependencies ([#849](https://github.com/lerna-lite/lerna-lite/issues/849)) ([bf23757](https://github.com/lerna-lite/lerna-lite/commit/bf23757941b7b334d1e2feb5f64b39b6748e5a1c)) - by @renovate[bot]
* **deps:** update dependency @npmcli/run-script to v8 ([#847](https://github.com/lerna-lite/lerna-lite/issues/847)) ([de2b7ca](https://github.com/lerna-lite/lerna-lite/commit/de2b7ca3a786f2921565e73225c0dcc9141b7636)) - by @renovate[bot]
* **deps:** update dependency npm-registry-fetch to v17 ([#862](https://github.com/lerna-lite/lerna-lite/issues/862)) ([413f75c](https://github.com/lerna-lite/lerna-lite/commit/413f75cd0b275fb49f6bebdac4e3c1750d73020e)) - by @renovate[bot]
* **versions:** support `changelogPreset.header`, fixes [#852](https://github.com/lerna-lite/lerna-lite/issues/852) ([#864](https://github.com/lerna-lite/lerna-lite/issues/864)) ([358324c](https://github.com/lerna-lite/lerna-lite/commit/358324cd8d4fd0dd92f90eed91625cbb6179488b)) - by @ghiscoding

## [3.3.3](https://github.com/lerna-lite/lerna-lite/compare/v3.3.2...v3.3.3) (2024-04-15)

### Bug Fixes

* **deps:** update all non-major dependencies ([#841](https://github.com/lerna-lite/lerna-lite/issues/841)) ([86945b9](https://github.com/lerna-lite/lerna-lite/commit/86945b989840b9608bf7873afad7ec1183f3a740)) - by @renovate[bot]

## [3.3.2](https://github.com/lerna-lite/lerna-lite/compare/v3.3.1...v3.3.2) (2024-04-02)

**Note:** Version bump only for package @lerna-lite/core

## [3.3.1](https://github.com/lerna-lite/lerna-lite/compare/v3.3.0...v3.3.1) (2024-03-04)

### Bug Fixes

* **deps:** update all non-major dependencies ([#824](https://github.com/lerna-lite/lerna-lite/issues/824)) ([ef9a442](https://github.com/lerna-lite/lerna-lite/commit/ef9a4427473a13044e9131b8cb7ec1fb5770bdb0)) - by @renovate[bot]
* **version:** describeTag in lerna config version cmd/root, fix [#826](https://github.com/lerna-lite/lerna-lite/issues/826) ([#827](https://github.com/lerna-lite/lerna-lite/issues/827)) ([878091d](https://github.com/lerna-lite/lerna-lite/commit/878091d08390cc479914ef0bf901a13dc1c1ee3b)) - by @ghiscoding

## [3.3.0](https://github.com/lerna-lite/lerna-lite/compare/v3.2.1...v3.3.0) (2024-02-10)

### Features

* **version:** custom tag-version-separator for independent projects ([#814](https://github.com/lerna-lite/lerna-lite/issues/814)) ([3cd5824](https://github.com/lerna-lite/lerna-lite/commit/3cd582451bd8fbf23c7b79c0aa24952a162e8167)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#808](https://github.com/lerna-lite/lerna-lite/issues/808)) ([cec587b](https://github.com/lerna-lite/lerna-lite/commit/cec587bd5571f1a536d17b917dcd2a9b82665526)) - by @renovate[bot]
* improve git binary error message ([#816](https://github.com/lerna-lite/lerna-lite/issues/816)) ([441313d](https://github.com/lerna-lite/lerna-lite/commit/441313d4565d48aeded9c28752683fbba6eb2579)) - by @ghiscoding

## [3.2.1](https://github.com/lerna-lite/lerna-lite/compare/v3.2.0...v3.2.1) (2024-01-13)

### Bug Fixes

* **publish:** lerna publish --canary --dry-run shouldn't throw ([#801](https://github.com/lerna-lite/lerna-lite/issues/801)) ([9f44c71](https://github.com/lerna-lite/lerna-lite/commit/9f44c716c8ff84f731dc1db2bf078bc4d9015f43)) - by @ghiscoding

## [3.2.0](https://github.com/lerna-lite/lerna-lite/compare/v3.1.0...v3.2.0) (2024-01-06)

### Features

* **version:** add `--generate-release-notes` for GitHub release ([#798](https://github.com/lerna-lite/lerna-lite/issues/798)) ([96d4a61](https://github.com/lerna-lite/lerna-lite/commit/96d4a61e9c234d17d91b8b6c77f771af5e7d59e1))

### Bug Fixes

* **deps:** update all non-major dependencies ([#794](https://github.com/lerna-lite/lerna-lite/issues/794)) ([4683b51](https://github.com/lerna-lite/lerna-lite/commit/4683b518bf7e06febfa19204f3ec032d7371fca5))

## [3.1.0](https://github.com/lerna-lite/lerna-lite/compare/v3.0.0...v3.1.0) (2023-12-08)

### Bug Fixes

* **core:** avoid reading empty `.config.json`, upgrade `cosmiconfig` v9, fixes [#729](https://github.com/lerna-lite/lerna-lite/issues/729) ([#754](https://github.com/lerna-lite/lerna-lite/issues/754)) ([e47ed90](https://github.com/lerna-lite/lerna-lite/commit/e47ed9018fde0c7d6aeaa3a83912b2558ff9837a)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#783](https://github.com/lerna-lite/lerna-lite/issues/783)) ([fa026de](https://github.com/lerna-lite/lerna-lite/commit/fa026deb9de67c21de10ad985e339530b4d17cca)) - by @renovate[bot]
* **deps:** update dependency p-map to v7 ([#784](https://github.com/lerna-lite/lerna-lite/issues/784)) ([2644c23](https://github.com/lerna-lite/lerna-lite/commit/2644c23f563f5dafc60d2380802ef8bc81ba808c)) - by @renovate[bot]
* **deps:** update dependency p-queue to v8 ([#787](https://github.com/lerna-lite/lerna-lite/issues/787)) ([5c0d470](https://github.com/lerna-lite/lerna-lite/commit/5c0d470a24551c9ab2b679ebb5885c14184492a6)) - by @renovate[bot]

## [3.0.0](https://github.com/lerna-lite/lerna-lite/compare/v2.7.2...v3.0.0) (2023-11-26)

### ⚠ BREAKING CHANGES

* **core:** upgrade deps to Node 18 and higher (#777)
* **run:** remove `--use-nx` (powered by Nx) option from `run` command (#776)

### Features

* **core:** upgrade deps to Node 18 and higher ([#777](https://github.com/lerna-lite/lerna-lite/issues/777)) ([70225e8](https://github.com/lerna-lite/lerna-lite/commit/70225e8d0ec396d5ce9565fafcecba851650d0d8)) - by @ghiscoding
* **core:** use corepack when enabled to sync lockfile/run npm script ([#775](https://github.com/lerna-lite/lerna-lite/issues/775)) ([3f5624c](https://github.com/lerna-lite/lerna-lite/commit/3f5624cbee9c846981d5231b56c9c5936dc25b3e)) - by @ghiscoding
* **run:** remove `--use-nx` (powered by Nx) option from `run` command ([#776](https://github.com/lerna-lite/lerna-lite/issues/776)) ([2653907](https://github.com/lerna-lite/lerna-lite/commit/265390759c0f0abea8dec122c57bc419a5f6effe)) - by @ghiscoding
* **version:** add --premajor-version-bump option to force patch bumps ([#774](https://github.com/lerna-lite/lerna-lite/issues/774)) ([d092fc6](https://github.com/lerna-lite/lerna-lite/commit/d092fc660c7c5fbf6b7da7ce4e1feb8827e93267)) - by @ghiscoding

## [2.7.2](https://github.com/lerna-lite/lerna-lite/compare/v2.7.1...v2.7.2) (2023-11-20)

### Bug Fixes

* **version:** writing to lerna.json5 should keep json5 format ([#768](https://github.com/lerna-lite/lerna-lite/issues/768)) ([fd66852](https://github.com/lerna-lite/lerna-lite/commit/fd66852ea3ec40b51070e76f25aca4e7d6c99e88)) - by @ghiscoding

## 2.7.1 (2023-11-19)

**Note:** Version bump only for package @lerna-lite/core

## 2.7.0 (2023-11-16)

### Features

* **core:** add (`.jsonc`, `.json5`) support to Lerna-Lite config ([#760](https://github.com/lerna-lite/lerna-lite/issues/760)) ([311c297](https://github.com/lerna-lite/lerna-lite/commit/311c2978f16648db3a041493c2b0be9b1f031a94)) - by @ghiscoding

## [2.6.0](https://github.com/lerna-lite/lerna-lite/compare/v2.5.1...v2.6.0) (2023-10-14)

### Features

* **version:** add `--force-conventional-graduate` to force update ([#743](https://github.com/lerna-lite/lerna-lite/issues/743)) ([d9de881](https://github.com/lerna-lite/lerna-lite/commit/d9de88154be32bd2de8c28acfda774c7e9985ffd)) - by @ghiscoding

## [2.5.1](https://github.com/lerna-lite/lerna-lite/compare/v2.5.0...v2.5.1) (2023-09-09)

### Bug Fixes

* CJS fallbacks should be at the end not at beginning ([#675](https://github.com/lerna-lite/lerna-lite/issues/675)) ([e3d7b9f](https://github.com/lerna-lite/lerna-lite/commit/e3d7b9f0028997a9ad24328f5e2d52de0ec91030)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#718](https://github.com/lerna-lite/lerna-lite/issues/718)) ([7c2897f](https://github.com/lerna-lite/lerna-lite/commit/7c2897fc23eb0b3c47cbd3a78d0a1e8592be35e2)) - by @renovate[bot]
* **deps:** update dependency @npmcli/run-script to v7 ([#705](https://github.com/lerna-lite/lerna-lite/issues/705)) ([bf45173](https://github.com/lerna-lite/lerna-lite/commit/bf4517304220eb7159a91729f23e275d900bcf85)) - by @renovate[bot]
* **deps:** update dependency dedent to ^1.3.0 ([#682](https://github.com/lerna-lite/lerna-lite/issues/682)) ([4c94183](https://github.com/lerna-lite/lerna-lite/commit/4c9418327058b04210474314b9f675e13fb5efd7)) - by @renovate[bot]
* **deps:** update dependency dedent to v1 and fix method call ([#673](https://github.com/lerna-lite/lerna-lite/issues/673)) ([fd543fe](https://github.com/lerna-lite/lerna-lite/commit/fd543fe8ba048e3fd5525df9c77872c865f4af40)) - by @ghiscoding
* **deps:** update dependency inquirer to ^9.2.8 ([#672](https://github.com/lerna-lite/lerna-lite/issues/672)) ([d92d224](https://github.com/lerna-lite/lerna-lite/commit/d92d2246a0ce45b5d9be798a4c174a3decee2732)) - by @renovate[bot]
* **deps:** update dependency minimatch to ^9.0.3 ([#665](https://github.com/lerna-lite/lerna-lite/issues/665)) ([18c78ea](https://github.com/lerna-lite/lerna-lite/commit/18c78ea6299d2a157512da907d17245af1f42cb1)) - by @renovate[bot]
* **deps:** update dependency npm-package-arg to v11 ([#692](https://github.com/lerna-lite/lerna-lite/issues/692)) ([2b69331](https://github.com/lerna-lite/lerna-lite/commit/2b693315ffa900c3ad047c29b68708e727fd2f43)) - by @renovate[bot]
* **deps:** update dependency npm-registry-fetch to v15 ([#684](https://github.com/lerna-lite/lerna-lite/issues/684)) ([94baefd](https://github.com/lerna-lite/lerna-lite/commit/94baefdac2b4945bb28b0d913710322eed8297a3)) - by @renovate[bot]
* **deps:** update dependency npm-registry-fetch to v16 ([#693](https://github.com/lerna-lite/lerna-lite/issues/693)) ([1f19ec5](https://github.com/lerna-lite/lerna-lite/commit/1f19ec51da959ec2ae16c7728816a474d597de6d)) - by @renovate[bot]
* **version:** skipBumpOnlyReleases reimplementation, fixes [#703](https://github.com/lerna-lite/lerna-lite/issues/703) ([#721](https://github.com/lerna-lite/lerna-lite/issues/721)) ([4fc2f55](https://github.com/lerna-lite/lerna-lite/commit/4fc2f552efedc1df98c6a1fd4aeac0959c0ab46e)) - by @ghiscoding

## [2.5.0](https://github.com/lerna-lite/lerna-lite/compare/v2.4.3...v2.5.0) (2023-07-06)

### Bug Fixes

* **deps:** update all non-major dependencies ([#662](https://github.com/lerna-lite/lerna-lite/issues/662)) ([009a47c](https://github.com/lerna-lite/lerna-lite/commit/009a47c191d75b89a8bc68860ec83369a21bea91)) - by @renovate[bot]
* **deps:** update dependency chalk to ^5.3.0 ([#660](https://github.com/lerna-lite/lerna-lite/issues/660)) ([96c80a9](https://github.com/lerna-lite/lerna-lite/commit/96c80a9aace6f10967f0f6f31880b177ecd6e0f5)) - by @renovate[bot]
* strict-ssl mapping for node-fetch-registry during unpublished projects lookup ([#655](https://github.com/lerna-lite/lerna-lite/issues/655)) ([9b6a400](https://github.com/lerna-lite/lerna-lite/commit/9b6a400ab0cb0edc1efab5c45f2dded2856c0cff)) - by @ghiscoding

## [2.4.2](https://github.com/lerna-lite/lerna-lite/compare/v2.4.1...v2.4.2) (2023-06-20)

### Bug Fixes

* **deps:** update all non-major dependencies ([#648](https://github.com/lerna-lite/lerna-lite/issues/648)) ([a54b90f](https://github.com/lerna-lite/lerna-lite/commit/a54b90f91d1888c72c23b16321b1f5947472e74b)) - by @renovate[bot]
* **deps:** update dependency semver to ^7.5.2 ([#646](https://github.com/lerna-lite/lerna-lite/issues/646)) ([449358b](https://github.com/lerna-lite/lerna-lite/commit/449358b9db37b94e3e1ebcf3af4ad8cc0b2ae9ca)) - by @renovate[bot]
* **publish:** skip lifecycle scripts on pkg fields removal, fixes [#637](https://github.com/lerna-lite/lerna-lite/issues/637) ([#647](https://github.com/lerna-lite/lerna-lite/issues/647)) ([5b2a15a](https://github.com/lerna-lite/lerna-lite/commit/5b2a15afcb36c62fe9d3b9f49c59bea86613c633)) - by @ghiscoding

## [2.4.1](https://github.com/lerna-lite/lerna-lite/compare/v2.4.0...v2.4.1) (2023-06-07)

### Bug Fixes

* **deps:** update all non-major dependencies ([#615](https://github.com/lerna-lite/lerna-lite/issues/615)) ([e5b28bf](https://github.com/lerna-lite/lerna-lite/commit/e5b28bfd89060ffa31a41c25eae2134b8c317d4a)) - by @renovate[bot]

## [2.4.0](https://github.com/lerna-lite/lerna-lite/compare/v2.3.0...v2.4.0) (2023-05-18)

### Features

* **version:** add new `--create-release-discussion` option ([#604](https://github.com/lerna-lite/lerna-lite/issues/604)) ([c246d0d](https://github.com/lerna-lite/lerna-lite/commit/c246d0da01dac1c8241a357f1280c873d39f981c)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#601](https://github.com/lerna-lite/lerna-lite/issues/601)) ([65fa856](https://github.com/lerna-lite/lerna-lite/commit/65fa8568e721fc7b4db4dff60396d99e419e69f6)) - by @renovate[bot]
* **deps:** update all non-major dependencies ([#608](https://github.com/lerna-lite/lerna-lite/issues/608)) ([b000303](https://github.com/lerna-lite/lerna-lite/commit/b000303e0bf66b1f1fbdd939124b0b97a828deea)) - by @renovate[bot]

## [2.3.0](https://github.com/lerna-lite/lerna-lite/compare/v2.2.0...v2.3.0) (2023-05-05)

### Bug Fixes

* **deps:** update dependency inquirer to ^9.2.1 ([#599](https://github.com/lerna-lite/lerna-lite/issues/599)) ([b043c78](https://github.com/lerna-lite/lerna-lite/commit/b043c7886e3745b6ae0ca4bedbc8e42e918ee2db)) - by @renovate[bot]

## [2.2.0](https://github.com/lerna-lite/lerna-lite/compare/v2.1.0...v2.2.0) (2023-05-02)

### Features

* **core:** accept comments in lerna.json config via JSON5 format ([#586](https://github.com/lerna-lite/lerna-lite/issues/586)) ([2aed0c0](https://github.com/lerna-lite/lerna-lite/commit/2aed0c016f0805d44dc1607c20a5226c4b6886f1)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#592](https://github.com/lerna-lite/lerna-lite/issues/592)) ([27c3a90](https://github.com/lerna-lite/lerna-lite/commit/27c3a908a6151197d78ad43c3f977ebe76135632)) - by @renovate[bot]
* **deps:** update dependency p-map to v6 ([#589](https://github.com/lerna-lite/lerna-lite/issues/589)) ([13c4c04](https://github.com/lerna-lite/lerna-lite/commit/13c4c04a4286f6833f3d1edf8e80f66140868fb8)) - by @renovate[bot]
* **version:** allowPeerDependenciesUpdate should work w/`workspace:^`, fix [#590](https://github.com/lerna-lite/lerna-lite/issues/590) ([#591](https://github.com/lerna-lite/lerna-lite/issues/591)) ([0de00e1](https://github.com/lerna-lite/lerna-lite/commit/0de00e16c29145a297a612c427d88f5ea263b8b5)) - by @ghiscoding

## [2.1.0](https://github.com/lerna-lite/lerna-lite/compare/v2.0.0...v2.1.0) (2023-04-21)

### Bug Fixes

* **deps:** update all non-major dependencies ([#583](https://github.com/lerna-lite/lerna-lite/issues/583)) ([43c156c](https://github.com/lerna-lite/lerna-lite/commit/43c156cb64cef9bb9cbd800b8decbed9137e80a3)) - by @renovate[bot]

## [2.0.0](https://github.com/lerna-lite/lerna-lite/compare/v1.17.0...v2.0.0) (2023-04-14)

### ⚠ BREAKING CHANGES

* **build:** prepare official Lerna-Lite 2.0 release (#567)

### Features

* **build:** prepare official Lerna-Lite 2.0 release ([#567](https://github.com/lerna-lite/lerna-lite/issues/567)) ([2865a60](https://github.com/lerna-lite/lerna-lite/commit/2865a604fe85e498cc8c4410cead51ad067a41e0)), closes [#537](https://github.com/lerna-lite/lerna-lite/issues/537) - by @ghiscoding

### Bug Fixes

* **config:** catch initialization errors, update cosmiconfig ([#519](https://github.com/lerna-lite/lerna-lite/issues/519)) ([66299a2](https://github.com/lerna-lite/lerna-lite/commit/66299a22084a668f0712745269d71a493c470e18)) - by @d-fischer
* **core:** ignore globby pattern type should be an array not a string ([#529](https://github.com/lerna-lite/lerna-lite/issues/529)) ([c45dcb1](https://github.com/lerna-lite/lerna-lite/commit/c45dcb1bfaecd4bd306d2a057f150797381f7bee)) - by @ghiscoding
* **deps:** update dependency cosmiconfig to ^8.1.3 ([#523](https://github.com/lerna-lite/lerna-lite/issues/523)) ([6870489](https://github.com/lerna-lite/lerna-lite/commit/68704899973067d51b1afb76bd06e3d23b697770)) - by @renovate[bot]

## [2.0.0-alpha.2](https://github.com/lerna-lite/lerna-lite/compare/v2.0.0-alpha.1...v2.0.0-alpha.2) (2023-04-07)

**Note:** Version bump only for package @lerna-lite/core

## [2.0.0-alpha.1](https://github.com/lerna-lite/lerna-lite/compare/v2.0.0-alpha.0...v2.0.0-alpha.1) (2023-04-07)

**Note:** Version bump only for package @lerna-lite/core

## [2.0.0-alpha.0](https://github.com/lerna-lite/lerna-lite/compare/v1.17.0...v2.0.0-alpha.0) (2023-04-07)

### ⚠ BREAKING CHANGES

* **run:** remove `--use-nx` (powered by Nx) option from `run` command (#554)
* **build:** migrate to ESM build & switch to Vitest for ESM support (#537)

### Features

* **build:** migrate to ESM build & switch to Vitest for ESM support ([#537](https://github.com/lerna-lite/lerna-lite/issues/537)) ([308fc2e](https://github.com/lerna-lite/lerna-lite/commit/308fc2e2d72d90f62b3a3954cbeeb3810b767a35)) - by @ghiscoding
* **cli:** remove listable dependency from CLI ([#553](https://github.com/lerna-lite/lerna-lite/issues/553)) ([1baa0d1](https://github.com/lerna-lite/lerna-lite/commit/1baa0d19b7116dac56c9326934c7cc9e07caec8c)) - by @ghiscoding
* **publish:** remove `--require-scripts`, keep npm scripts lifecycle ([#542](https://github.com/lerna-lite/lerna-lite/issues/542)) ([6559aec](https://github.com/lerna-lite/lerna-lite/commit/6559aec9e517fb073583d7684191449e78b809f5)) - by @ghiscoding
* remove all deprecated options tagged to be removed in next major ([#545](https://github.com/lerna-lite/lerna-lite/issues/545)) ([a6f44b3](https://github.com/lerna-lite/lerna-lite/commit/a6f44b36038e5663d8c14fa062569b0f105a02f4)) - by @ghiscoding
* **run:** remove `--use-nx` (powered by Nx) option from `run` command ([#554](https://github.com/lerna-lite/lerna-lite/issues/554)) ([b5ff9c9](https://github.com/lerna-lite/lerna-lite/commit/b5ff9c90bf73b221cb30c9dbc184bf34354222fd)) - by @ghiscoding
* **version:** remove deprecated `--changelog-version-message` option ([#543](https://github.com/lerna-lite/lerna-lite/issues/543)) ([d125eef](https://github.com/lerna-lite/lerna-lite/commit/d125eef8d1689403ed8959d60514aec29ca08886)) - by @ghiscoding

### Bug Fixes

* **config:** catch initialization errors, update cosmiconfig ([#519](https://github.com/lerna-lite/lerna-lite/issues/519)) ([66299a2](https://github.com/lerna-lite/lerna-lite/commit/66299a22084a668f0712745269d71a493c470e18)) - by @d-fischer
* **core:** ignore globby pattern type should be an array not a string ([#529](https://github.com/lerna-lite/lerna-lite/issues/529)) ([c45dcb1](https://github.com/lerna-lite/lerna-lite/commit/c45dcb1bfaecd4bd306d2a057f150797381f7bee)) - by @ghiscoding
* **deps:** update dependency cosmiconfig to ^8.1.3 ([#523](https://github.com/lerna-lite/lerna-lite/issues/523)) ([6870489](https://github.com/lerna-lite/lerna-lite/commit/68704899973067d51b1afb76bd06e3d23b697770)) - by @renovate[bot]
* **deps:** update dependency minimatch to v8 and couple other deps patch ([#550](https://github.com/lerna-lite/lerna-lite/issues/550)) ([e7d29f1](https://github.com/lerna-lite/lerna-lite/commit/e7d29f105c4757526e059bc5ae1eaa24a6eeaa59)) - by @ghiscoding

# [1.17.0](https://github.com/lerna-lite/lerna-lite/compare/v1.16.2...v1.17.0) (2023-03-16)

### Features

* **version:** support git "describeTag" configuration in version/publish commands ([#515](https://github.com/lerna-lite/lerna-lite/issues/515)) ([6a041e4](https://github.com/lerna-lite/lerna-lite/commit/6a041e4e864a4868b2d1c213a561ad57a4053a11)) - by @xueran

## [1.16.2](https://github.com/lerna-lite/lerna-lite/compare/v1.16.1...v1.16.2) (2023-03-13)

### Bug Fixes

* **cli:** TypeScript should be saved & published as LF, fixes [#513](https://github.com/lerna-lite/lerna-lite/issues/513) ([#514](https://github.com/lerna-lite/lerna-lite/issues/514)) ([1c62eb7](https://github.com/lerna-lite/lerna-lite/commit/1c62eb7d222db3e7be426d402fbfceff622615fe)) - by @ghiscoding

## [1.16.1](https://github.com/lerna-lite/lerna-lite/compare/v1.16.0...v1.16.1) (2023-03-11)

**Note:** Version bump only for package @lerna-lite/core

# [1.16.0](https://github.com/lerna-lite/lerna-lite/compare/v1.15.2...v1.16.0) (2023-03-03)

### Bug Fixes

* **deps:** update all non-major dependencies ([#488](https://github.com/lerna-lite/lerna-lite/issues/488)) ([126bdb7](https://github.com/lerna-lite/lerna-lite/commit/126bdb7713c7fe5444f755f9f719d07a483cf146)) - by @renovate[bot]
* **deps:** update dependency minimatch to v7 ([#489](https://github.com/lerna-lite/lerna-lite/issues/489)) ([4fd3ac0](https://github.com/lerna-lite/lerna-lite/commit/4fd3ac0c6b848cd2c3e2417441b36cbd35e05fd3)) - by @renovate[bot]
* **version:** highlight version prop required in `lerna.json` ([#486](https://github.com/lerna-lite/lerna-lite/issues/486)) ([8720397](https://github.com/lerna-lite/lerna-lite/commit/872039788f22d95b04f237b983013be3c63833c0)), closes [#485](https://github.com/lerna-lite/lerna-lite/issues/485) - by @ghiscoding

### Features

* **version:** add `--independent-subpackages` option, closes [#491](https://github.com/lerna-lite/lerna-lite/issues/491) ([#495](https://github.com/lerna-lite/lerna-lite/issues/495)) ([dfd0a78](https://github.com/lerna-lite/lerna-lite/commit/dfd0a781cb895d6abe00288aee0a51d1abaaaa3d)) - by @ghiscoding
* **version:** add user-defined build metadata to bumped packages ([#504](https://github.com/lerna-lite/lerna-lite/issues/504)) ([b8fbf2c](https://github.com/lerna-lite/lerna-lite/commit/b8fbf2c7344c2fd5d0d0f3dee5c883eaa3b4be67)) - by @ghiscoding

## [1.15.1](https://github.com/lerna-lite/lerna-lite/compare/v1.15.0...v1.15.1) (2023-02-08)

### Bug Fixes

* **deps:** update dependency minimatch to v6 ([#481](https://github.com/lerna-lite/lerna-lite/issues/481)) ([b97ecee](https://github.com/lerna-lite/lerna-lite/commit/b97ecee5ed59663680a41579d341b03c467c6c55)) - by @renovate[bot]

# [1.15.0](https://github.com/lerna-lite/lerna-lite/compare/v1.14.2...v1.15.0) (2023-02-04)

### Bug Fixes

* **publish:** deprecate publish --require-scripts ([#463](https://github.com/lerna-lite/lerna-lite/issues/463)) ([e8ef54e](https://github.com/lerna-lite/lerna-lite/commit/e8ef54ed18581e092cdd9da89d547635f7792249)) - by @ghiscoding
* **watch:** use a better debounce option name for the watch ([#476](https://github.com/lerna-lite/lerna-lite/issues/476)) ([eb0bbc1](https://github.com/lerna-lite/lerna-lite/commit/eb0bbc136133e47881a5ef38ad5e3feb45675e56)) - by @ghiscoding

### Features

* **publish:** add `--cleanup-temp-files` option to cleanup packed tmp ([#474](https://github.com/lerna-lite/lerna-lite/issues/474)) ([6781c79](https://github.com/lerna-lite/lerna-lite/commit/6781c7938a3594b5cd0f6da28f02e3c230d4e045)) - by @ghiscoding
* **version:** move all version related methods under version package ([#456](https://github.com/lerna-lite/lerna-lite/issues/456)) ([2c0921a](https://github.com/lerna-lite/lerna-lite/commit/2c0921aecb52330f853d08b453f3cd1a61a0857e)) - by @ghiscoding
* **watch:** add optional stdin key to exit watch mode cleanly ([#472](https://github.com/lerna-lite/lerna-lite/issues/472)) ([d0cf2d9](https://github.com/lerna-lite/lerna-lite/commit/d0cf2d9d8286f8016867cfd79e3b1146b96b747d)) - by @ghiscoding

## [1.14.2](https://github.com/lerna-lite/lerna-lite/compare/v1.14.1...v1.14.2) (2023-01-21)

### Bug Fixes

* **watch:** add missing --stream option ([#448](https://github.com/lerna-lite/lerna-lite/issues/448)) ([b249c7c](https://github.com/lerna-lite/lerna-lite/commit/b249c7c8570f3e08c43e2387f6ccc1d21bed5d7f)) - by @ghiscoding
* **watch:** add missing Chokidar option awaitWriteFinish as a boolean ([#449](https://github.com/lerna-lite/lerna-lite/issues/449)) ([6ed56dc](https://github.com/lerna-lite/lerna-lite/commit/6ed56dcac65a03ea2730142806541c679633edd8)) - by @ghiscoding
* **watch:** lerna watch should ignore git, dist & node_modules folders ([#452](https://github.com/lerna-lite/lerna-lite/issues/452)) ([fa34c58](https://github.com/lerna-lite/lerna-lite/commit/fa34c58ecbc342c547f5f6d50d416c10aa1adcf6)) - by @ghiscoding
* **watch:** queue watch callbacks to avoid breaking previous run ([#453](https://github.com/lerna-lite/lerna-lite/issues/453)) ([bd892ac](https://github.com/lerna-lite/lerna-lite/commit/bd892acffdbef89247f50eab5a297c8ac89f24ad)) - by @ghiscoding

## [1.14.1](https://github.com/lerna-lite/lerna-lite/compare/v1.14.0...v1.14.1) (2023-01-19)

**Note:** Version bump only for package @lerna-lite/core

# [1.14.0](https://github.com/lerna-lite/lerna-lite/compare/v1.13.0...v1.14.0) (2023-01-18)

### Bug Fixes

* **core:** more detailed error message when version cannot be found ([#431](https://github.com/lerna-lite/lerna-lite/issues/431)) ([7f3dffb](https://github.com/lerna-lite/lerna-lite/commit/7f3dffb23d75630226a5a4474651200eec6f136d)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#423](https://github.com/lerna-lite/lerna-lite/issues/423)) ([b965cc7](https://github.com/lerna-lite/lerna-lite/commit/b965cc79eca285a39ac420fd1c1e3e7614c9c6e0)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#425](https://github.com/lerna-lite/lerna-lite/issues/425)) ([3793929](https://github.com/lerna-lite/lerna-lite/commit/3793929488365180a7da3e03686bf42eb2172482)) - by @renovate-bot

### Features

* **publish:** add --summary-file option ([#428](https://github.com/lerna-lite/lerna-lite/issues/428)) ([3de55ef](https://github.com/lerna-lite/lerna-lite/commit/3de55ef1ad7127b4e86f4c2f5accfa009c10d79b)) - by @ghiscoding
* **version:** support custom command for git tag ([#430](https://github.com/lerna-lite/lerna-lite/issues/430)) ([246ac57](https://github.com/lerna-lite/lerna-lite/commit/246ac57953239771a22901a32bd5be77447b8b43)) - by @ghiscoding
* **watch:** Add `lerna watch` command ([#441](https://github.com/lerna-lite/lerna-lite/issues/441)) ([a244128](https://github.com/lerna-lite/lerna-lite/commit/a24412848129fcfebd593e3c323d69f8f3172112)) - by @ghiscoding

# [1.13.0](https://github.com/lerna-lite/lerna-lite/compare/v1.12.0...v1.13.0) (2022-11-22)

### Bug Fixes

* **deps:** npm-package-arg now normalize x, x@, x@* ([#400](https://github.com/lerna-lite/lerna-lite/issues/400)) ([41b6eaa](https://github.com/lerna-lite/lerna-lite/commit/41b6eaa7077801084c8cb6308aba4cf2285f7063)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#402](https://github.com/lerna-lite/lerna-lite/issues/402)) ([3feeea9](https://github.com/lerna-lite/lerna-lite/commit/3feeea9559cafdf84f4b025950d7e4a862104284)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#405](https://github.com/lerna-lite/lerna-lite/issues/405)) ([084da4f](https://github.com/lerna-lite/lerna-lite/commit/084da4f409b38f66bc1c5d4d2ef43f9a221ca80b)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#414](https://github.com/lerna-lite/lerna-lite/issues/414)) ([267fced](https://github.com/lerna-lite/lerna-lite/commit/267fced53045193e6a3a7b53fcfc58b6a961bcdc)) - by @renovate-bot
* **deps:** update dependency @npmcli/run-script to v6 ([#406](https://github.com/lerna-lite/lerna-lite/issues/406)) ([02c998e](https://github.com/lerna-lite/lerna-lite/commit/02c998e6ac3187c3f20807431f6c1ffe3bc7e5ea)) - by @renovate-bot
* **deps:** update dependency cosmiconfig to v8 ([#419](https://github.com/lerna-lite/lerna-lite/issues/419)) ([b31dfe7](https://github.com/lerna-lite/lerna-lite/commit/b31dfe7471d7a6e6572336414bc0c9a47458acc6)) - by @renovate-bot

### Features

* **publish:** apply publishConfig overrides, closes [#404](https://github.com/lerna-lite/lerna-lite/issues/404) ([#415](https://github.com/lerna-lite/lerna-lite/issues/415)) ([03e8157](https://github.com/lerna-lite/lerna-lite/commit/03e81571b8e68bc54fa69afbbc00f6338b39b19f)) - by @ghiscoding
* **version:** bump prerelease versions from conventional commits ([#409](https://github.com/lerna-lite/lerna-lite/issues/409)) ([dad936e](https://github.com/lerna-lite/lerna-lite/commit/dad936e9cc42252028175f08de73c8554d3f7cf1)) - by @ghiscoding
* **version:** use npmClientArgs in npm install after lerna version ([#417](https://github.com/lerna-lite/lerna-lite/issues/417)) ([43e5dcd](https://github.com/lerna-lite/lerna-lite/commit/43e5dcde6bfce0edc062fce4dc3431771423d77c)) - by @ghiscoding

# [1.12.0](https://github.com/lerna-lite/lerna-lite/compare/v1.11.3...v1.12.0) (2022-10-14)

### Bug Fixes

* bump min Node version to >=14.17.0 to align with external deps ([#387](https://github.com/lerna-lite/lerna-lite/issues/387)) ([2f804e9](https://github.com/lerna-lite/lerna-lite/commit/2f804e92bd319e2b27b1406ca82ec1fdab09c449)) - by @ghiscoding
* **deps:** update dependency @npmcli/run-script to v5 ([#388](https://github.com/lerna-lite/lerna-lite/issues/388)) ([f8a8995](https://github.com/lerna-lite/lerna-lite/commit/f8a8995a4a23f5b4e0aa21de79f6be490acd46a1)) - by @renovate-bot
* **deps:** update dependency @octokit/rest to ^19.0.5 ([#380](https://github.com/lerna-lite/lerna-lite/issues/380)) ([18155d8](https://github.com/lerna-lite/lerna-lite/commit/18155d89b078aebcea2ef55704910bea56e8514a)) - by @renovate-bot
* **deps:** update dependency npm-packlist to v6 ([4241c2f](https://github.com/lerna-lite/lerna-lite/commit/4241c2f8b530538fc2ea1dec3dbfebb438056470)) - by @renovate-bot
* **deps:** update dependency npmlog to v7 ([#389](https://github.com/lerna-lite/lerna-lite/issues/389)) ([d2110f1](https://github.com/lerna-lite/lerna-lite/commit/d2110f1aebe4b6cd44bcae2691fbd18fefc78299)) - by @renovate-bot
* **deps:** update dependency write-file-atomic to v5 ([#386](https://github.com/lerna-lite/lerna-lite/issues/386)) ([ffdea0d](https://github.com/lerna-lite/lerna-lite/commit/ffdea0d16e03c0f63e5de4cd61ac53d5eda907e9)) - by @renovate-bot
* **deps:** upgrading pacote & npm-packlist to v7 requires arborist tree ([#367](https://github.com/lerna-lite/lerna-lite/issues/367)) ([8c34a3b](https://github.com/lerna-lite/lerna-lite/commit/8c34a3bccf582f90543b80253d065b22bddd8e35)) - by @ghiscoding
* **run:** allow for loading of env files to be skipped ([#391](https://github.com/lerna-lite/lerna-lite/issues/391)) ([440611e](https://github.com/lerna-lite/lerna-lite/commit/440611ed3acceaef8a3cd4dcfa877591388d83a4)) - by @ghiscoding

### Features

* **commands:** rename `git-dry-run` and `cmd-dry-run` to simply `dry-run` ([#377](https://github.com/lerna-lite/lerna-lite/issues/377)) ([3a55f5e](https://github.com/lerna-lite/lerna-lite/commit/3a55f5e8f7c26f3890f1c7099ca85c9d72cd2674)) - by @ghiscoding
* **publish:** add new option `--remove-package-fields` before publish ([#359](https://github.com/lerna-lite/lerna-lite/issues/359)) ([45a2107](https://github.com/lerna-lite/lerna-lite/commit/45a2107aa8862546a261a0c377c3fc704248bc5a)) - by @ghiscoding
* **run:** add `--use-nx` as CLI option and add Nx profiler ([9da003e](https://github.com/lerna-lite/lerna-lite/commit/9da003e6b570f969c5da437c71f3a8f9753e4704)) - by @ghiscoding
* **version:** add `--allow-peer-dependencies-update`, closes [#333](https://github.com/lerna-lite/lerna-lite/issues/333) ([#363](https://github.com/lerna-lite/lerna-lite/issues/363)) ([efaf011](https://github.com/lerna-lite/lerna-lite/commit/efaf0111e2e687718d33b42418abd701447a7031)) - by @ghiscoding
* **version:** use manual GitHub web interface when `GH_TOKEN` undefined ([83e9cce](https://github.com/lerna-lite/lerna-lite/commit/83e9cce5e45a12ccf7028d453a9fcddf965443a1)) - by @ghiscoding

## [1.11.3](https://github.com/lerna-lite/lerna-lite/compare/v1.11.2...v1.11.3) (2022-09-20)

### Bug Fixes

* **deps:** update dependency git-url-parse to ^13.1.0 ([bcce5ae](https://github.com/lerna-lite/lerna-lite/commit/bcce5ae8fc5b6f04a46d41d4c1c1210398bfb933)) - by @renovate-bot
* **deps:** update dependency git-url-parse to v13 ([3bf8155](https://github.com/lerna-lite/lerna-lite/commit/3bf815527390531be221e14f10a4f61d33aa1bde)) - by @renovate-bot
* **deps:** update dependency uuid to v9 ([e97efb6](https://github.com/lerna-lite/lerna-lite/commit/e97efb605dc7d94bbd1ecfa6a3c07e371e5013c4)) - by @renovate-bot
* **run:** exclude dependencies with `--scope` when `nx.json` is not present ([3c222ed](https://github.com/lerna-lite/lerna-lite/commit/3c222eda560722b2540c8fd29906f4f04c44ca4e)) - by @ghiscoding

## [1.11.2](https://github.com/lerna-lite/lerna-lite/compare/v1.11.1...v1.11.2) (2022-08-30)

### Bug Fixes

* **version:** --changelog-include-commits-[x] in cli should be truthy ([1ddde05](https://github.com/lerna-lite/lerna-lite/commit/1ddde050ccfb285725efb84869adfba733a4dc0c)) - by @ghiscoding
* **version:** `--changelog-header-message` should be added to all logs ([c27a97d](https://github.com/lerna-lite/lerna-lite/commit/c27a97d77d58e09ba746848f93e4a66237231473)) - by @ghiscoding

## [1.11.1](https://github.com/lerna-lite/lerna-lite/compare/v1.11.0...v1.11.1) (2022-08-24)

### Bug Fixes

* **core:** fix parsing commit date with different time zone ([2dc37ec](https://github.com/lerna-lite/lerna-lite/commit/2dc37ec5974c6d82967cd4e11b26ab0f90857185)) - by @ahrbil

# [1.11.0](https://github.com/lerna-lite/lerna-lite/compare/v1.10.0...v1.11.0) (2022-08-19)

### Bug Fixes

* **core:** use match pattern to get last tag date with independent mode ([cebcecf](https://github.com/lerna-lite/lerna-lite/commit/cebcecf95afe30db35995749a9b2a558be176314)) - by @ghiscoding
* **deps:** update all non-major dependencies ([e3b379c](https://github.com/lerna-lite/lerna-lite/commit/e3b379cc1b2bc9632801950e24ebf964780c8aaf)) - by @renovate-bot
* **deps:** update all non-major dependencies ([e8dcfec](https://github.com/lerna-lite/lerna-lite/commit/e8dcfece2a45eb6648c3b76f4938d521078673e8)) - by @renovate-bot
* **version:** changelog client login not need  linkRefs in template ([57047ab](https://github.com/lerna-lite/lerna-lite/commit/57047abe188325cb70bbfa0a8b3edee6b303ef7d)) - by @ghiscoding
* **version:** commit user login, oldest commit might be undefined ([4132f43](https://github.com/lerna-lite/lerna-lite/commit/4132f436d9ed8a0d826920749f3b76a1f3e0c7cc)) - by @ghiscoding
* **version:** use `%aI` to pull oldest commit author date ([e033e05](https://github.com/lerna-lite/lerna-lite/commit/e033e05982be3a590ede21cdbc9f839c4d871ab3)) - by @ghiscoding

### Features

* **cli:** add JSON schema for `lerna.json` ([fd93826](https://github.com/lerna-lite/lerna-lite/commit/fd93826f8476dc1cfeba33a46b045fa95a7c38c7)) - by @ghiscoding

# [1.10.0](https://github.com/lerna-lite/lerna-lite/compare/v1.9.1...v1.10.0) (2022-08-06)

### Bug Fixes

* **core:** ensure to touch all nodes in package-graph ([f4f7bbc](https://github.com/lerna-lite/lerna-lite/commit/f4f7bbc60a7331a4077e2bf974bb5abffdb4e804)) - by @ghiscoding
* **deps:** update all non-major dependencies ([abe1eff](https://github.com/lerna-lite/lerna-lite/commit/abe1eff71fe211c36d05518a43f74da33967a450)) - by @renovate-bot
* **version:** get oldest commit data for changelog include commit login ([5d7464b](https://github.com/lerna-lite/lerna-lite/commit/5d7464b9224b3da39be2accefe5524ef820980d7)) - by @ghiscoding

### Features

* **version:** use conventional commit changelog writer for perf ([e9d7c52](https://github.com/lerna-lite/lerna-lite/commit/e9d7c52bdd70cac8d1c6a918c0475b613cf9817d)) - by @ghiscoding

## [1.9.1](https://github.com/lerna-lite/lerna-lite/compare/v1.9.0...v1.9.1) (2022-08-01)

**Note:** Version bump only for package @lerna-lite/core

# [1.9.0](https://github.com/lerna-lite/lerna-lite/compare/v1.8.0...v1.9.0) (2022-07-28)

### Bug Fixes

* **run-lifecycle:** lifecycle events should run to completion in series ([#275](https://github.com/lerna-lite/lerna-lite/issues/275)) ([8e45a1e](https://github.com/lerna-lite/lerna-lite/commit/8e45a1ef62dfca3a0f30f6375efc496d57f3ddc1)) - by @ghiscoding
* **version:** make sure we always have regex match array ([#271](https://github.com/lerna-lite/lerna-lite/issues/271)) ([ba34849](https://github.com/lerna-lite/lerna-lite/commit/ba348495cdefc1acbce3cec82b1c68333761cece)) - by @ghiscoding
* **version:** rename option to `--changelog-include-commits-git-author` ([b095637](https://github.com/lerna-lite/lerna-lite/commit/b095637cdf1ce57f7ecaabf06480f86623e0553e)) - by @ghiscoding

### Features

* **publish:** disable legacy `verifyAccess` behavior by default ([#274](https://github.com/lerna-lite/lerna-lite/issues/274)) ([fb1852d](https://github.com/lerna-lite/lerna-lite/commit/fb1852d09470cc6d3f74c9a8af87881686eabc34)) - by @ghiscoding
* **publish:** include all deps in package graph by default, allow no-sort ([#277](https://github.com/lerna-lite/lerna-lite/issues/277)) ([3229e77](https://github.com/lerna-lite/lerna-lite/commit/3229e7765907bf3bcf208baca876054a5a1cec5e)) - by @ghiscoding
* **version:** option to add commit login username on each changelog entry, closes [#248](https://github.com/lerna-lite/lerna-lite/issues/248) ([#272](https://github.com/lerna-lite/lerna-lite/issues/272)) ([2ca0dca](https://github.com/lerna-lite/lerna-lite/commit/2ca0dcaa005cac6306d7d24ffa4d0d8f1a45e320)) - by @ghiscoding

# [1.8.0](https://github.com/lerna-lite/lerna-lite/compare/v1.6.0...v1.8.0) (2022-07-21)

### Bug Fixes

* **deps:** update all non-major dependencies ([ed1db35](https://github.com/lerna-lite/lerna-lite/commit/ed1db352cd0853dd338bb4a7ebf7998b99eb9f36)) (by _Renovate Bot_)
* **deps:** update all non-major dependencies ([#254](https://github.com/lerna-lite/lerna-lite/issues/254)) ([2d9a0d5](https://github.com/lerna-lite/lerna-lite/commit/2d9a0d563af74ad64cafad9225199668f6f6daf4)) (by _WhiteSource Renovate_)
* **deps:** update dependency @octokit/rest to v19 ([#251](https://github.com/lerna-lite/lerna-lite/issues/251)) ([d0018d7](https://github.com/lerna-lite/lerna-lite/commit/d0018d73f3b17e0d802aa998ce87004f45201d5d)) (by _WhiteSource Renovate_)
* **deps:** update dependency git-url-parse to v12 ([978bf36](https://github.com/lerna-lite/lerna-lite/commit/978bf3666c0d0cdc78e133066b3caf69d127213c)) (by _Renovate Bot_)

### Features

* filter for lerna tags in independent mode ([#267](https://github.com/lerna-lite/lerna-lite/issues/267)) ([8c3cdb3](https://github.com/lerna-lite/lerna-lite/commit/8c3cdb38528baf7a4075c846bc33c8933a1a5c0b)) (by _Ghislain B_)
* **version:** add flag to include changelog commit author, close [#248](https://github.com/lerna-lite/lerna-lite/issues/248) ([#253](https://github.com/lerna-lite/lerna-lite/issues/253)) ([7fd8db1](https://github.com/lerna-lite/lerna-lite/commit/7fd8db1c80c1da9d857cdac13c6c6cea1c5b8a69)) (by _Ghislain B_)
* **version:** provide custom format to include commit author fullname ([#269](https://github.com/lerna-lite/lerna-lite/issues/269)) ([1f5a94e](https://github.com/lerna-lite/lerna-lite/commit/1f5a94e06de01ceb8143886b5c00fe845173ee9f)) (by _Ghislain B_)

# [1.6.0](https://github.com/lerna-lite/lerna-lite/compare/v1.5.1...v1.6.0) (2022-06-30)

### Bug Fixes

* **deps:** update all non-major dependencies ([27921f4](https://github.com/lerna-lite/lerna-lite/commit/27921f4a027bac239eb13d99fd2ab268781cf36c))
* **run:** Nx correctly detect if target dependencies default are set ([4720351](https://github.com/lerna-lite/lerna-lite/commit/47203516ce87830bce8ce6275f5414190c842480))
* **version:** remove `workspace:` prefix on peerDeps & few refactor ([6e4e5b7](https://github.com/lerna-lite/lerna-lite/commit/6e4e5b7b75effb8f48957bc098edb47a6251cee2))

### Features

* **changed:** add Lerna `changed` as optional command ([b08417c](https://github.com/lerna-lite/lerna-lite/commit/b08417c125e6dd4a5a7348e9a1e64b1415dbef90))
* **diff:** add Lerna `diff` as optional command ([44dabb2](https://github.com/lerna-lite/lerna-lite/commit/44dabb21de678822188929fd5effe27ddd7f1e6c))

## [1.5.1](https://github.com/lerna-lite/lerna-lite/compare/v1.5.0...v1.5.1) (2022-06-12)

### Bug Fixes

* **version:** remove `workspace:` prefix on external deps, fixes [#200](https://github.com/lerna-lite/lerna-lite/issues/200) ([8d89256](https://github.com/lerna-lite/lerna-lite/commit/8d89256705e6f70b07213d823d3175c0bcf65598))

# [1.5.0](https://github.com/lerna-lite/lerna-lite/compare/v1.4.0...v1.5.0) (2022-06-08)

### Bug Fixes

* **deps:** update all non-major dependencies ([c87e937](https://github.com/lerna-lite/lerna-lite/commit/c87e937da725a1d8fa1d685bc3957baf0bcedcee))
* **deps:** update dependency @npmcli/run-script to v4 ([29a09a9](https://github.com/lerna-lite/lerna-lite/commit/29a09a99204e7faafa626173d39ad9752efe891d))
* **lock:** add `--package-lockfile-only` to update lock file ([200e385](https://github.com/lerna-lite/lerna-lite/commit/200e38500e046fb99e716b5bc1fc9d87a9c14aab))
* **version:** keep operator in `workspace:` protocol, fixes [#198](https://github.com/lerna-lite/lerna-lite/issues/198) ([1794ccd](https://github.com/lerna-lite/lerna-lite/commit/1794ccd769d90a47671a5f4b62c065cec39a401a))
* **version:** support for updating pnpm-lock.yaml ([509ca33](https://github.com/lerna-lite/lerna-lite/commit/509ca3308a76557891feefa5a0f69e350a0687b7))

# [1.4.0](https://github.com/lerna-lite/lerna-lite/compare/v1.3.0...v1.4.0) (2022-05-30)

### Bug Fixes

* **core:** replace `npm-lifecycle` with `@npmcli/run-script` ([6ab0e8d](https://github.com/lerna-lite/lerna-lite/commit/6ab0e8d90098c7d4f70bf63552c0240ba9a93e10)), closes [#60](https://github.com/lerna-lite/lerna-lite/issues/60) [#3134](https://github.com/lerna-lite/lerna-lite/issues/3134)
* **init:** add missing packages/workspaces ([f78860d](https://github.com/lerna-lite/lerna-lite/commit/f78860d158dc4e3772ca8e33113f79508c4fda83))

### Features

* **list:** add Lerna `list` as optional command ([65f810c](https://github.com/lerna-lite/lerna-lite/commit/65f810cd748b7cd06cc2e649d8513aeb7012f0ec))
* **run:** add experimental support to `run` tasks via Nx ([743d434](https://github.com/lerna-lite/lerna-lite/commit/743d4347e37198ddd6c0915f99daaf852cf800de)), closes [#3139](https://github.com/lerna-lite/lerna-lite/issues/3139)

# [1.3.0](https://github.com/lerna-lite/lerna-lite/compare/v1.2.0...v1.3.0) (2022-05-13)

### Features

* **init:** add Lerna `init` command to get started ([dfc3311](https://github.com/lerna-lite/lerna-lite/commit/dfc33114e9f17310f36427bc4e0905c634a82bb5))
* **publish:** `workspace:*` (or ~) protocol should strictly match range ([acede60](https://github.com/lerna-lite/lerna-lite/commit/acede60425c9a9b136b86be74b2ef59c03b63646))

# [1.2.0](https://github.com/lerna-lite/lerna-lite/compare/v1.1.1...v1.2.0) (2022-05-11)

### Bug Fixes

* **url:** deprecation notice of git.io ([816b7cb](https://github.com/lerna-lite/lerna-lite/commit/816b7cbdaca6eb4411097c517c6e29c6a7008cdd)), closes [#3116](https://github.com/lerna-lite/lerna-lite/issues/3116)

### Features

* **core:** add version/publish `workspace:` protocol ([ee57dfb](https://github.com/lerna-lite/lerna-lite/commit/ee57dfbb3ad26cd4bd722e1b54941360ec22f698))
* **core:** Support the `workspace:` protocol ([67d8ba1](https://github.com/lerna-lite/lerna-lite/commit/67d8ba18be5ba915547b8d8eda2c46b13f6410d2))

# [1.1.0](https://github.com/lerna-lite/lerna-lite/compare/v1.0.5...v1.1.0) (2022-05-01)

**Note:** Version bump only for package @lerna-lite/core

## [1.0.5](https://github.com/lerna-lite/lerna-lite/compare/v1.0.4...v1.0.5) (2022-03-29)

### Bug Fixes

* **deps:** move ts-node to devDependencies ([dabb00f](https://github.com/lerna-lite/lerna-lite/commit/dabb00f008807c0dfba076b66c71ce3f8c2ede8f))

* relax "engines.node" version ([ee59fbc](https://github.com/lerna-lite/lerna-lite/commit/ee59fbcfc7eefa02c85ecff2babd50b1bec112ce))

## [1.0.4](https://github.com/lerna-lite/lerna-lite/compare/v1.0.3...v1.0.4) (2022-03-24)

**Note:** Version bump only for package @lerna-lite/core

## [1.0.3](https://github.com/lerna-lite/lerna-lite/compare/v1.0.2...v1.0.3) (2022-03-19)

**Note:** Version bump only for package @lerna-lite/core

## [1.0.2](https://github.com/lerna-lite/lerna-lite/compare/v1.0.1...v1.0.2) (2022-03-17)

### Bug Fixes

* **version:** shown repo info when Create Release is enabled in dry-run ([5b0cf6d](https://github.com/lerna-lite/lerna-lite/commit/5b0cf6d7ed9df1cfbae0072a9402f777403c6dd6))

## [1.0.1](https://github.com/lerna-lite/lerna-lite/compare/v1.0.0...v1.0.1) (2022-03-15)

**Note:** Version bump only for package @lerna-lite/core

# [1.0.0](https://github.com/lerna-lite/lerna-lite/compare/v0.3.7...v1.0.0) (2022-03-15)

**Note:** Version bump only for package @lerna-lite/core

## [0.3.7](https://github.com/lerna-lite/lerna-lite/compare/v0.3.5...v0.3.7) (2022-03-09)

### Bug Fixes

* **core:** better handling of possible missing pkg name ([ef9633d](https://github.com/lerna-lite/lerna-lite/commit/ef9633dfe623e1aca3e9350739317b9c57872b54))

## [0.3.6](https://github.com/lerna-lite/lerna-lite/compare/v0.3.4...v0.3.6) (2022-03-05)

### Bug Fixes

* **deps:** update few npm dependencies ([9175d48](https://github.com/lerna-lite/lerna-lite/commit/9175d48002ba7efb1b6b69506c3f6e864898b8a0))

## [0.3.5](https://github.com/lerna-lite/lerna-lite/compare/v0.3.4...v0.3.5) (2022-03-05)

### Bug Fixes

* **deps:** update few npm dependencies ([9175d48](https://github.com/lerna-lite/lerna-lite/commit/9175d48002ba7efb1b6b69506c3f6e864898b8a0))

## [0.3.4](https://github.com/lerna-lite/lerna-lite/compare/v0.3.3...v0.3.4) (2022-03-05)

### Bug Fixes

* **version:** add missing lifecycle code from lerna ([a0d9e95](https://github.com/lerna-lite/lerna-lite/commit/a0d9e95b4e1cd80f6f6b933534364e85fa952817))

## [0.3.3](https://github.com/lerna-lite/lerna-lite/compare/v0.3.2...v0.3.3) (2022-02-27)

**Note:** Version bump only for package @lerna-lite/core

## [0.3.2](https://github.com/lerna-lite/lerna-lite/compare/v0.3.1...v0.3.2) (2022-02-22)

### Bug Fixes

* **core:** catch of error should work with `exitCode` and/or `code` ([461ec29](https://github.com/lerna-lite/lerna-lite/commit/461ec2943ccf48393dc5f0b105c76ee5c2260772))

* **core:** OTP please  method had non-strict code ([411f308](https://github.com/lerna-lite/lerna-lite/commit/411f3086d943e0c0d80d9c1a4745775ae7d803e9))

* **version:** add missing code conventional-preset legacy loading ([f0e105d](https://github.com/lerna-lite/lerna-lite/commit/f0e105df8acb267d00fbb46b5cc3b539af86d564))

## [0.3.1](https://github.com/lerna-lite/lerna-lite/compare/v0.3.0...v0.3.1) (2022-02-12)

### Bug Fixes

* **publish:** skip publish when using gitDryRun ([9408167](https://github.com/lerna-lite/lerna-lite/commit/9408167d0dbd8a8c962a166bd71c86220610acfd))

# [0.3.0](https://github.com/lerna-lite/lerna-lite/compare/v0.2.3...v0.3.0) (2022-02-12)

## BREAKING CHANGE

Rename the lib to Lerna-Lite

## [0.2.3](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.2.2...v0.2.3) (2022-02-11)

**Note:** Version bump only for package @ws-conventional-version-roller/core

## [0.2.2](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.2.1...v0.2.2) (2022-02-11)

**Note:** Version bump only for package @ws-conventional-version-roller/core

## [0.2.1](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.2.0...v0.2.1) (2022-02-11)

**Note:** Version bump only for package @ws-conventional-version-roller/core

# [0.2.0](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.8...v0.2.0) (2022-02-11)

### Bug Fixes

* **logs:** disabling the advanced terminal behavior when TERM is dumb ([9994130](https://github.com/ghiscoding/ws-conventional-version-roller/commit/99941301afe65ffd41f3f0cdc891b189cc19aed2)), closes [#2932](https://github.com/ghiscoding/ws-conventional-version-roller/issues/2932)

### Features

* **cli:** add `ws-roller` CLI for publish & version commands ([6201c1d](https://github.com/ghiscoding/ws-conventional-version-roller/commit/6201c1dc6d016b1c61b4f17855a16ca6562d013a))

* **core:** drastically reduce time taken to check for cycles ([ddbc9d5](https://github.com/ghiscoding/ws-conventional-version-roller/commit/ddbc9d5d17e021d48fe3fa0e39fcb730b27ab8fe)), closes [#2874](https://github.com/ghiscoding/ws-conventional-version-roller/issues/2874)

* **run:** add `run` command to help run workspace script in parallel ([a71191b](https://github.com/ghiscoding/ws-conventional-version-roller/commit/a71191b71b3af6ac64e9200c1ac1362efaa28b48))

## [0.1.8](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.7...v0.1.8) (2022-02-03)

**Note:** Version bump only for package @ws-conventional-version-roller/core

## [0.1.7](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.6...v0.1.7) (2022-02-03)

### Bug Fixes

* **version:** should update npm root lock file when lockfileVersion>=2 ([8bd41fc](https://github.com/ghiscoding/ws-conventional-version-roller/commit/8bd41fc76dea4e025b89380a5ef98c327f23368e))

## [0.1.4](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.3...v0.1.4) (2022-02-01)

**Note:** Version bump only for package @ws-conventional-version-roller/core

## [0.1.3](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.2...v0.1.3) (2022-01-30)

**Note:** Version bump only for package @ws-conventional-version-roller/core

## [0.1.2](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.1...v0.1.2) (2022-01-30)

### Bug Fixes

* **commands:** rename run to roll version/publish commands ([43e18e0](https://github.com/ghiscoding/ws-conventional-version-roller/commit/43e18e067031e6f1c7bde7aa7cfbc5ae76549f73))

* **publish:** add missing `publishConfig` to each package ([9924956](https://github.com/ghiscoding/ws-conventional-version-roller/commit/9924956f914361734d89a50f085151564ed33c02))

## [0.1.1](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.0...v0.1.1) (2022-01-30)

**Note:** Version bump only for package @ws-conventional-version-roller/core

# 0.1.0 (2022-01-30)

### Bug Fixes

* **version:** should not throw when changelog.md is missing ([eca9816](https://github.com/ghiscoding/ws-conventional-version-roller/commit/eca981632fc9611f5694cb8479b0711418506a5a))

### Features

* **build:** initial commit with publish & version roller ([37e32c0](https://github.com/ghiscoding/ws-conventional-version-roller/commit/37e32c0af59b01d2516a8ee89828bd35ad4054cb))
