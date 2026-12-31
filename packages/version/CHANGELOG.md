# Change Log
## Automate your Workspace Versioning, Publishing & Changelogs with [Lerna-Lite](https://github.com/lerna-lite/lerna-lite) 📦🚀

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.10.1](https://github.com/lerna-lite/lerna-lite/compare/v5.10.0...v5.10.1) (2026-12-31)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1492](https://github.com/lerna-lite/lerna-lite/issues/1492)) ([e09a8f8](https://github.com/lerna-lite/lerna-lite/commit/e09a8f8ee1e4466bb7562b27c80d7a5de64b031d)) - by @renovate[bot]
* **version:** keep `bin` and peer ranges when updating npm lock file ([#1490](https://github.com/lerna-lite/lerna-lite/issues/1490)) ([bb2eec6](https://github.com/lerna-lite/lerna-lite/commit/bb2eec60119717e5c086213bbec939adc0591685)) - by @leoschifrin

## [5.10.0](https://github.com/lerna-lite/lerna-lite/compare/v5.9.2...v5.10.0) (2026-12-21)

### Features

* **core:** add opt-in bumpDependents option to skip devDependency dependents ([#1486](https://github.com/lerna-lite/lerna-lite/issues/1486)) ([9fa10a1](https://github.com/lerna-lite/lerna-lite/commit/9fa10a152ed686eb153d39354791372d696ba49d)) - by @SBoudrias

## [5.9.2](https://github.com/lerna-lite/lerna-lite/compare/v5.9.1...v5.9.2) (2026-12-12)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1483](https://github.com/lerna-lite/lerna-lite/issues/1483)) ([7cf431c](https://github.com/lerna-lite/lerna-lite/commit/7cf431ca4cd3dae390c0e1d9708cb08399b646bf)) - by @renovate[bot]
* **deps:** update dependency git-url-parse to v17 ([#1482](https://github.com/lerna-lite/lerna-lite/issues/1482)) ([99cb966](https://github.com/lerna-lite/lerna-lite/commit/99cb966613189bdc1e911797962011f11945ada9)) - by @renovate[bot]

## [5.9.1](https://github.com/lerna-lite/lerna-lite/compare/v5.9.0...v5.9.1) (2026-12-04)

### Bug Fixes

* preserve package selection across renames and refresh changelog … ([#1470](https://github.com/lerna-lite/lerna-lite/issues/1470)) ([3b83661](https://github.com/lerna-lite/lerna-lite/commit/3b836611facd237ce5cbe047660a98184c9b89fb)) - by @ghiscoding

### Performance Improvements

* **core:** detect changed packages with a single git diff ([#1464](https://github.com/lerna-lite/lerna-lite/issues/1464)) ([f401991](https://github.com/lerna-lite/lerna-lite/commit/f40199106d4ef54137a501f6596bc2ba4370850f)) - by @ghoullier
* **version:** recommend conventional-commits versions concurrently ([#1462](https://github.com/lerna-lite/lerna-lite/issues/1462)) ([3c88089](https://github.com/lerna-lite/lerna-lite/commit/3c88089fdad5f388c51b23d8023a6501906476d1)) - by @ghoullier
* **version:** share a memoized git tags client per version run ([#1463](https://github.com/lerna-lite/lerna-lite/issues/1463)) ([22bc970](https://github.com/lerna-lite/lerna-lite/commit/22bc97073d0a34cb8ca78d110af3879266d4aa3f)) - by @ghoullier

## [5.9.0](https://github.com/lerna-lite/lerna-lite/compare/v5.8.0...v5.9.0) (2026-11-16)

**Note:** Version bump only for package @lerna-lite/version

## [5.8.0](https://github.com/lerna-lite/lerna-lite/compare/v5.7.0...v5.8.0) (2026-11-07)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1448](https://github.com/lerna-lite/lerna-lite/issues/1448)) ([e5e4e91](https://github.com/lerna-lite/lerna-lite/commit/e5e4e912f7a6e85adb95324b3cbeeffb66b0d9c6)) - by @renovate[bot]

## [5.7.0](https://github.com/lerna-lite/lerna-lite/compare/v5.6.4...v5.7.0) (2026-11-03)

### Features

* **version:** allow GitHub-generated release notes without conventional commits ([#1444](https://github.com/lerna-lite/lerna-lite/issues/1444)) ([f62bdba](https://github.com/lerna-lite/lerna-lite/commit/f62bdba7d69c982a0557bf93b6a35b6f2df03403)) - by @ghiscoding

### Bug Fixes

* enforce working tree checks before publishing and versioning ([#1440](https://github.com/lerna-lite/lerna-lite/issues/1440)) ([a16ba4d](https://github.com/lerna-lite/lerna-lite/commit/a16ba4d8fed6fe61ce4a7247343889dc2658e9da)) - by @ghiscoding
* **version:** fail when remote release creation fails ([#1445](https://github.com/lerna-lite/lerna-lite/issues/1445)) ([7c0beae](https://github.com/lerna-lite/lerna-lite/commit/7c0beaeff1dc867e8b47845aa24d608332ea4921)) - by @ghiscoding

## [5.6.4](https://github.com/lerna-lite/lerna-lite/compare/v5.6.3...v5.6.4) (2026-10-19)

### Bug Fixes

* **version:** preserve lockfile versions and propagate command failures ([#1427](https://github.com/lerna-lite/lerna-lite/issues/1427)) ([c7f0366](https://github.com/lerna-lite/lerna-lite/commit/c7f0366e18f1d924dc475fe42ac056ad8946d141)) - by @ghiscoding

## [5.6.3](https://github.com/lerna-lite/lerna-lite/compare/v5.6.2...v5.6.3) (2026-10-14)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1417](https://github.com/lerna-lite/lerna-lite/issues/1417)) ([c10ea55](https://github.com/lerna-lite/lerna-lite/commit/c10ea552abdc53a64cb2f4f35ff1abc9f438a92e)) - by @renovate[bot]
* **deps:** update dependency handlebars to v4.7.10 [security] ([#1420](https://github.com/lerna-lite/lerna-lite/issues/1420)) ([fc3ecf9](https://github.com/lerna-lite/lerna-lite/commit/fc3ecf907ed0f5049220aab79b93aaef71cc1b5e)) - by @ghiscoding

## [5.6.2](https://github.com/lerna-lite/lerna-lite/compare/v5.6.1...v5.6.2) (2026-09-25)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1413](https://github.com/lerna-lite/lerna-lite/issues/1413)) ([09e057c](https://github.com/lerna-lite/lerna-lite/commit/09e057cbc12c195d8d89999492c5ffceb1897d55)) - by @renovate[bot]
* **deps:** upgrade verkit to v0.5.0 ([#1409](https://github.com/lerna-lite/lerna-lite/issues/1409)) ([26a22b7](https://github.com/lerna-lite/lerna-lite/commit/26a22b7ed2046918efb277464e7971381126cc34)) - by @ghiscoding
* **version:** relax GitHub comment rate limiting ([#1405](https://github.com/lerna-lite/lerna-lite/issues/1405)) ([5b78e65](https://github.com/lerna-lite/lerna-lite/commit/5b78e6546bf7d0cb56cf6e7cd94c4668c9c5c3ec)) - by @ghiscoding

## [5.6.1](https://github.com/lerna-lite/lerna-lite/compare/v5.6.0...v5.6.1) (2026-08-21)

### Bug Fixes

* **version:** support modern changelog preset writer guards ([#1403](https://github.com/lerna-lite/lerna-lite/issues/1403)) ([04a6216](https://github.com/lerna-lite/lerna-lite/commit/04a621691743d38f365f61c34bcb102de43e4b9c)) - by @ghiscoding

## [5.6.0](https://github.com/lerna-lite/lerna-lite/compare/v5.5.0...v5.6.0) (2026-08-17)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1393](https://github.com/lerna-lite/lerna-lite/issues/1393)) ([6dc0a68](https://github.com/lerna-lite/lerna-lite/commit/6dc0a6894aeed57b0333ebd6fb0ea6b135074a7f)) - by @renovate[bot]

## [5.5.0](https://github.com/lerna-lite/lerna-lite/compare/v5.4.2...v5.5.0) (2026-08-10)

### Features

* **version:** migrate from `semver` to `verkit` ([#1388](https://github.com/lerna-lite/lerna-lite/issues/1388)) ([343abae](https://github.com/lerna-lite/lerna-lite/commit/343abaed8299399e5cd80dedd66bf25790c44e51)) - by @ghiscoding

### Bug Fixes

* **deps:** update dependency conventional-commits-parser to ^7.1.2 ([#1385](https://github.com/lerna-lite/lerna-lite/issues/1385)) ([c15c2ba](https://github.com/lerna-lite/lerna-lite/commit/c15c2ba658b903c9d61520ab4a0a93cb2c74d722)) - by @renovate[bot]

## [5.4.2](https://github.com/lerna-lite/lerna-lite/compare/v5.4.1...v5.4.2) (2026-07-24)

**Note:** Version bump only for package @lerna-lite/version

## [5.4.1](https://github.com/lerna-lite/lerna-lite/compare/v5.4.0...v5.4.1) (2026-07-13)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1361](https://github.com/lerna-lite/lerna-lite/issues/1361)) ([59c3f63](https://github.com/lerna-lite/lerna-lite/commit/59c3f63ba0daeac648f9d43155085a190b03ccf1)) - by @renovate[bot]
* **deps:** update conventional-changelog packages ([#1366](https://github.com/lerna-lite/lerna-lite/issues/1366)) ([fd47eae](https://github.com/lerna-lite/lerna-lite/commit/fd47eae2855ec01246d9355d2256959e7bc4d20c)) - by @renovate[bot]
* **version:** honor 0.x major-to-minor in prerelease bumps ([#1358](https://github.com/lerna-lite/lerna-lite/issues/1358)) ([3f44f59](https://github.com/lerna-lite/lerna-lite/commit/3f44f5911393588e96d5a33e0bdfdbcd2fbe3cc5)) - by @ghiscoding

## [5.4.0](https://github.com/lerna-lite/lerna-lite/compare/v5.3.0...v5.4.0) (2026-07-02)

### Features

* **deps:** support conventional-changelog new major versions w/fallback ([#1353](https://github.com/lerna-lite/lerna-lite/issues/1353)) ([cd6a6d0](https://github.com/lerna-lite/lerna-lite/commit/cd6a6d072bfb92404b17d223b8ef178428b03d10)) - by @ghiscoding

## [5.3.0](https://github.com/lerna-lite/lerna-lite/compare/v5.2.2...v5.3.0) (2026-06-04)

### Features

* **deps:** drop `new-github-release-url` replace with internal code ([#1342](https://github.com/lerna-lite/lerna-lite/issues/1342)) ([5fa8779](https://github.com/lerna-lite/lerna-lite/commit/5fa87799ffc0cbf99a417ba2d1420df2c57d62f7)) - by @ghiscoding
* **deps:** drop dedent replace with native code ([#1345](https://github.com/lerna-lite/lerna-lite/issues/1345)) ([9e8e9e7](https://github.com/lerna-lite/lerna-lite/commit/9e8e9e7c65390b57cabbe2ab59ecebba37cca878)) - by @ghiscoding
* **deps:** drop load-json-file replace with native code ([#1341](https://github.com/lerna-lite/lerna-lite/issues/1341)) ([272050d](https://github.com/lerna-lite/lerna-lite/commit/272050d4a9b80b789008c04a0296a3ac94c81467)) - by @ghiscoding
* **deps:** replace p-map, p-list and p-queue with native code ([#1337](https://github.com/lerna-lite/lerna-lite/issues/1337)) ([d661044](https://github.com/lerna-lite/lerna-lite/commit/d6610445c6ad16558540fc91c064dbbc5a68d89e)) - by @ghiscoding

## [5.2.2](https://github.com/lerna-lite/lerna-lite/compare/v5.2.1...v5.2.2) (2026-05-25)

**Note:** Version bump only for package @lerna-lite/version

## [5.2.1](https://github.com/lerna-lite/lerna-lite/compare/v5.2.0...v5.2.1) (2026-05-01)

### Bug Fixes

* **deps:** drop normalize-path and normalize-newline dependencies ([#1319](https://github.com/lerna-lite/lerna-lite/issues/1319)) ([4d39d12](https://github.com/lerna-lite/lerna-lite/commit/4d39d125f8a200d2bde30834e610449deb2a0589)) - by @ghiscoding
* **deps:** replace `fs-extra` with native Node.js APIs ([#1318](https://github.com/lerna-lite/lerna-lite/issues/1318)) ([b1cd7f1](https://github.com/lerna-lite/lerna-lite/commit/b1cd7f176100a7dafc78b78db4ac34491f23b64d)) - by @ghiscoding

## [5.2.0](https://github.com/lerna-lite/lerna-lite/compare/v5.1.0...v5.2.0) (2026-04-24)

### Features

* **deps:** migrate from execa to tinyexec ([#1316](https://github.com/lerna-lite/lerna-lite/issues/1316)) ([b3de36d](https://github.com/lerna-lite/lerna-lite/commit/b3de36d5d5a8d3ee2c6dec6aec8063c6b5ab6986)) - by @ghiscoding

## [5.1.0](https://github.com/lerna-lite/lerna-lite/compare/v5.0.0...v5.1.0) (2026-04-20)

### Bug Fixes

* **deps:** update dependency @conventional-changelog/git-client to ^2.7.0 ([#1312](https://github.com/lerna-lite/lerna-lite/issues/1312)) ([d6689fb](https://github.com/lerna-lite/lerna-lite/commit/d6689fba640bedef6fa573c222b0e3de23787cdb)) - by @renovate[bot]

## [5.0.0](https://github.com/lerna-lite/lerna-lite/compare/v4.11.5...v5.0.0) (2026-04-02)

> [!NOTE]
> Please visit the [v5.0.0](https://github.com/lerna-lite/lerna-lite/releases/tag/v5.0.0) release for more details about the migration.

### ⚠ BREAKING CHANGES

* use native import.meta.dirname/filename (#1302)
* bump NodeJS requirement to Node v22.17 (#1299)
* drop conventional-changelog legacy API for local preset file (#1296)
* **core:** replace tinyrainbow with native `util.styleText()` (#1293)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1304](https://github.com/lerna-lite/lerna-lite/issues/1304)) ([ee684a7](https://github.com/lerna-lite/lerna-lite/commit/ee684a7ad14989bd0b84d8bc5cc035d5fa755af4)) - by @renovate[bot]

### Code Refactoring

* bump NodeJS requirement to Node v22.17 ([#1299](https://github.com/lerna-lite/lerna-lite/issues/1299)) ([91ca715](https://github.com/lerna-lite/lerna-lite/commit/91ca715121915d64a0e08dca28758268eba0de77)) - by @ghiscoding
* **core:** replace tinyrainbow with native `util.styleText()` ([#1293](https://github.com/lerna-lite/lerna-lite/issues/1293)) ([1d36057](https://github.com/lerna-lite/lerna-lite/commit/1d360571668a99fb30dac1b4877c2ee0d4453773)) - by @ghiscoding
* drop conventional-changelog legacy API for local preset file ([#1296](https://github.com/lerna-lite/lerna-lite/issues/1296)) ([c299059](https://github.com/lerna-lite/lerna-lite/commit/c2990595c7398b486c4be7fcc66b846745687b78)) - by @ghiscoding
* use native import.meta.dirname/filename ([#1302](https://github.com/lerna-lite/lerna-lite/issues/1302)) ([9a4f686](https://github.com/lerna-lite/lerna-lite/commit/9a4f6867faada0611f8fd2f5097eb01f8f83eb9d)) - by @ghiscoding

## [4.11.5](https://github.com/lerna-lite/lerna-lite/compare/v4.11.4...v4.11.5) (2026-03-14)

### Bug Fixes

* **core:** remove p-pipe, p-reduce ([#1280](https://github.com/lerna-lite/lerna-lite/issues/1280)) ([d298ef1](https://github.com/lerna-lite/lerna-lite/commit/d298ef1dd6a197c55b11896b5f6b290d7608d845)) - by @ghiscoding
* **deps:** remove set-blocking, is-stream ([#1276](https://github.com/lerna-lite/lerna-lite/issues/1276)) ([8f0d1e3](https://github.com/lerna-lite/lerna-lite/commit/8f0d1e3e7aa0a1c972609c8a0f964c3fec4251fd)) - by @ghiscoding
* **deps:** replace uuid, pify with native Node.js APIs ([#1275](https://github.com/lerna-lite/lerna-lite/issues/1275)) ([7bd09e2](https://github.com/lerna-lite/lerna-lite/commit/7bd09e28d8b3dd8bae57cccb5a7a27f10c3a67e0)) - by @ghiscoding
* **deps:** replace write-pkg with internal writePackage utility ([#1277](https://github.com/lerna-lite/lerna-lite/issues/1277)) ([819c5c9](https://github.com/lerna-lite/lerna-lite/commit/819c5c9500b155bf152222ba90de6b7747615e99)) - by @ghiscoding

## [4.11.4](https://github.com/lerna-lite/lerna-lite/compare/v4.11.3...v4.11.4) (2026-03-07)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1270](https://github.com/lerna-lite/lerna-lite/issues/1270)) ([dcd5910](https://github.com/lerna-lite/lerna-lite/commit/dcd5910954e383f3933e8f0baaabd7006cb0bbf9)) - by @renovate[bot]

## [4.11.3](https://github.com/lerna-lite/lerna-lite/compare/v4.11.2...v4.11.3) (2026-02-19)

**Note:** Version bump only for package @lerna-lite/version

## [4.11.2](https://github.com/lerna-lite/lerna-lite/compare/v4.11.1...v4.11.2) (2026-02-07)

### Bug Fixes

* add missing Comment issues/PRs count in --dry-run mode ([#1261](https://github.com/lerna-lite/lerna-lite/issues/1261)) ([5226ad1](https://github.com/lerna-lite/lerna-lite/commit/5226ad14eb4cb59e09aeb4967f97020bfab0f159)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#1251](https://github.com/lerna-lite/lerna-lite/issues/1251)) ([597828f](https://github.com/lerna-lite/lerna-lite/commit/597828f51153e5c20c8c71277b2f424c34423a41)) - by @renovate[bot]

## [4.11.1](https://github.com/lerna-lite/lerna-lite/compare/v4.11.0...v4.11.1) (2026-01-17)

### 🐞 Bug Fixes

* should comment on all linked issues/PRs ([#1245](https://github.com/lerna-lite/lerna-lite/issues/1245)) ([39e0f55](https://github.com/lerna-lite/lerna-lite/commit/39e0f55c6d71d3a9aa4265bb0096349a3f225114)) - by @ghiscoding

## [4.11.0](https://github.com/lerna-lite/lerna-lite/compare/v4.10.5...v4.11.0) (2026-01-16)

### ✨ Features

* add customizable remote Release Header & Footer messages ([#1243](https://github.com/lerna-lite/lerna-lite/issues/1243)) ([5ad8425](https://github.com/lerna-lite/lerna-lite/commit/5ad8425ca9c3539a9548d88aa6d311a3bd64578e)) - by @ghiscoding

## [4.10.5](https://github.com/lerna-lite/lerna-lite/compare/v4.10.4...v4.10.5) (2026-01-07)

**Note:** Version bump only for package @lerna-lite/version

## [4.10.4](https://github.com/lerna-lite/lerna-lite/compare/v4.10.3...v4.10.4) (2026-01-06)

### 🐞 Bug Fixes

* add delay to log Version --yes auto-confirm ([#1223](https://github.com/lerna-lite/lerna-lite/issues/1223)) ([fe6be74](https://github.com/lerna-lite/lerna-lite/commit/fe6be748fa0f9ac581c446def4a2bdf8271fe6d9)) - by @ghiscoding
* comment on issues/PRs only related to current branch ([#1231](https://github.com/lerna-lite/lerna-lite/issues/1231)) ([c4e81d3](https://github.com/lerna-lite/lerna-lite/commit/c4e81d31f80ba0ffd822811b3cdfedfaf2a76944)) - by @ghiscoding
* **version:** comment on issues/PRs should work on Windows ([#1227](https://github.com/lerna-lite/lerna-lite/issues/1227)) ([f7e18da](https://github.com/lerna-lite/lerna-lite/commit/f7e18daa205c3877da19c44f654396db9454e302)) - by @ghiscoding

## [4.10.3](https://github.com/lerna-lite/lerna-lite/compare/v4.10.2...v4.10.3) (2025-12-27)

### 🐞 Bug Fixes

* Version/Publish --yes log should show only after all Changes logged ([#1214](https://github.com/lerna-lite/lerna-lite/issues/1214)) ([cd1e474](https://github.com/lerna-lite/lerna-lite/commit/cd1e47462c16f2cec74d7aef9fce470dc54a3b51)) - by @ghiscoding
* **version:** `whatBump` must be a function, fixes [#1217](https://github.com/lerna-lite/lerna-lite/issues/1217) ([#1219](https://github.com/lerna-lite/lerna-lite/issues/1219)) ([c87336c](https://github.com/lerna-lite/lerna-lite/commit/c87336c512a74f5f3f8f96a5d0cc7397f1e936b9)) - by @ghiscoding
* **version:** avoid duplicate issue/PR comments ([#1222](https://github.com/lerna-lite/lerna-lite/issues/1222)) ([4835ba9](https://github.com/lerna-lite/lerna-lite/commit/4835ba94d287a0e465ee74bcf6b2b5acc4a5d75a)) - by @ghiscoding

## [4.10.2](https://github.com/lerna-lite/lerna-lite/compare/v4.10.1...v4.10.2) (2025-12-13)

### Bug Fixes

* **version:** use new version tag in issue comment & add rate limiter ([#1210](https://github.com/lerna-lite/lerna-lite/issues/1210)) ([c2ba04e](https://github.com/lerna-lite/lerna-lite/commit/c2ba04ee8b7676b0f06007c1d32ac5c96f3f08a4)) - by @ghiscoding

## [4.10.1](https://github.com/lerna-lite/lerna-lite/compare/v4.10.0...v4.10.1) (2025-12-12)

### Bug Fixes

* delay issue comments between each creation calls & add permissions ([6079ea1](https://github.com/lerna-lite/lerna-lite/commit/6079ea12fea3d320772a907a08f7197d21b21194)) - by @ghiscoding
* move Comments on Issues/PRs from lerna publish to version ([#1208](https://github.com/lerna-lite/lerna-lite/issues/1208)) ([c2d8e7a](https://github.com/lerna-lite/lerna-lite/commit/c2d8e7ae71ee58fccd6ff5213c309b7c2b954569)) - by @ghiscoding
* **version:** use last tag date for comment issues/PRs querying ([#1209](https://github.com/lerna-lite/lerna-lite/issues/1209)) ([92627de](https://github.com/lerna-lite/lerna-lite/commit/92627dec57daf0154b85ac71e44ef8cce39a563f)) - by @ghiscoding

## [4.10.0](https://github.com/lerna-lite/lerna-lite/compare/v4.9.4...v4.10.0) (2025-12-12)

### Features

* **publish:** Comment on issues/PRs resolved by release, fix [#1198](https://github.com/lerna-lite/lerna-lite/issues/1198) ([#1200](https://github.com/lerna-lite/lerna-lite/issues/1200)) ([5b0cef9](https://github.com/lerna-lite/lerna-lite/commit/5b0cef9f86cf3c798927dcd2cdb73444e9d00b80)) - by @ghiscoding

## [4.9.4](https://github.com/lerna-lite/lerna-lite/compare/v4.9.3...v4.9.4) (2025-11-27)

**Note:** Version bump only for package @lerna-lite/version

## [4.9.3](https://github.com/lerna-lite/lerna-lite/compare/v4.9.2...v4.9.3) (2025-11-20)

**Note:** Version bump only for package @lerna-lite/version

## [4.9.2](https://github.com/lerna-lite/lerna-lite/compare/v4.9.1...v4.9.2) (2025-11-04)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1183](https://github.com/lerna-lite/lerna-lite/issues/1183)) ([d28556c](https://github.com/lerna-lite/lerna-lite/commit/d28556ce6713a049fee697299541f00a9f1805a4)) - by @renovate[bot]
* **deps:** update conventional-changelog packages ([#1180](https://github.com/lerna-lite/lerna-lite/issues/1180)) ([38877f2](https://github.com/lerna-lite/lerna-lite/commit/38877f24b3cbd22fddd6fb4983760c0a23827e65)) - by @renovate[bot]

## [4.9.1](https://github.com/lerna-lite/lerna-lite/compare/v4.9.0...v4.9.1) (2025-10-17)

**Note:** Version bump only for package @lerna-lite/version

## [4.9.0](https://github.com/lerna-lite/lerna-lite/compare/v4.8.0...v4.9.0) (2025-09-26)

**Note:** Version bump only for package @lerna-lite/version

## [4.8.0](https://github.com/lerna-lite/lerna-lite/compare/v4.7.3...v4.8.0) (2025-09-20)

### Features

* support Yarn Catalogs, fixes [#1146](https://github.com/lerna-lite/lerna-lite/issues/1146) ([#1148](https://github.com/lerna-lite/lerna-lite/issues/1148)) ([64a48b1](https://github.com/lerna-lite/lerna-lite/commit/64a48b1f30a769da9569ea7b826d719e41416ea4)) - by @ghiscoding

## [4.7.3](https://github.com/lerna-lite/lerna-lite/compare/v4.7.2...v4.7.3) (2025-08-29)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1124](https://github.com/lerna-lite/lerna-lite/issues/1124)) ([827e1df](https://github.com/lerna-lite/lerna-lite/commit/827e1dfeca84985d80bcafa44c21e1e03ce37884)) - by @renovate[bot]
* peer deps with `workspace:` shouldn't duplicate version to devDeps ([#1119](https://github.com/lerna-lite/lerna-lite/issues/1119)) ([089becf](https://github.com/lerna-lite/lerna-lite/commit/089becf649d9791cc3927d56c7bb4bf755153bab)) - by @ghiscoding

## [4.7.2](https://github.com/lerna-lite/lerna-lite/compare/v4.7.1...v4.7.2) (2025-08-16)

### Bug Fixes

* **deps:** update dependency p-limit to v7 ([#1114](https://github.com/lerna-lite/lerna-lite/issues/1114)) ([d49dee9](https://github.com/lerna-lite/lerna-lite/commit/d49dee94be71bf654e3c67796ff9b0a8c10ff1ae)) - by @renovate[bot]

## [4.7.1](https://github.com/lerna-lite/lerna-lite/compare/v4.7.0...v4.7.1) (2025-08-13)

**Note:** Version bump only for package @lerna-lite/version

## [4.7.0](https://github.com/lerna-lite/lerna-lite/compare/v4.6.2...v4.7.0) (2025-08-08)

### Features

* add `syncWorkspaceLock` support for bun ([#1101](https://github.com/lerna-lite/lerna-lite/issues/1101)) ([c0639c9](https://github.com/lerna-lite/lerna-lite/commit/c0639c9008feac5876d00389e706481a4248c04a)) - by @ayZagen

## [4.6.2](https://github.com/lerna-lite/lerna-lite/compare/v4.6.1...v4.6.2) (2025-07-25)

**Note:** Version bump only for package @lerna-lite/version

## [4.6.1](https://github.com/lerna-lite/lerna-lite/compare/v4.6.0...v4.6.1) (2025-07-11)

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1087](https://github.com/lerna-lite/lerna-lite/issues/1087)) ([bbf5045](https://github.com/lerna-lite/lerna-lite/commit/bbf504576085150eb374911bee7afcaa6ab66619)) - by @renovate[bot]

## [4.6.0](https://github.com/lerna-lite/lerna-lite/compare/v4.5.1...v4.6.0) (2025-07-08)

**Note:** Version bump only for package @lerna-lite/version

## [4.5.1](https://github.com/lerna-lite/lerna-lite/compare/v4.5.0...v4.5.1) (2025-06-29)

### Bug Fixes

* zeptomatch should be install as dependency not devDeps, fix [#1076](https://github.com/lerna-lite/lerna-lite/issues/1076) ([#1078](https://github.com/lerna-lite/lerna-lite/issues/1078)) ([c18aaea](https://github.com/lerna-lite/lerna-lite/commit/c18aaeaaf2744e1b00351d5ab2b63a3d62cbc346)) - by @ghiscoding

## [4.5.0](https://github.com/lerna-lite/lerna-lite/compare/v4.4.1...v4.5.0) (2025-06-27)

### Features

* **deps:** replace `minimatch` with `zeptomatch` ([#1074](https://github.com/lerna-lite/lerna-lite/issues/1074)) ([8bc67cb](https://github.com/lerna-lite/lerna-lite/commit/8bc67cbcbd66ddc20356d978c5e6e089bcf34fb6)) - by @ghiscoding

### Bug Fixes

* **deps:** update conventional-changelog packages ([#1068](https://github.com/lerna-lite/lerna-lite/issues/1068)) ([8ea7944](https://github.com/lerna-lite/lerna-lite/commit/8ea794426ad8776af54c669d361c6f7bb7bebddb)) - by @renovate[bot]

## [4.4.1](https://github.com/lerna-lite/lerna-lite/compare/v4.4.0...v4.4.1) (2025-06-13)

### Bug Fixes

* add missing npmClient needed for Catalog while newing QueryGraph ([#1070](https://github.com/lerna-lite/lerna-lite/issues/1070)) ([eda2aac](https://github.com/lerna-lite/lerna-lite/commit/eda2aac1f7ea6387df39cf4c969ad6c7ae4f2681)) - by @ghiscoding

## [4.4.0](https://github.com/lerna-lite/lerna-lite/compare/v4.3.0...v4.4.0) (2025-06-13)

### Features

* support Bun Catalogs, fixes [#1063](https://github.com/lerna-lite/lerna-lite/issues/1063) ([#1065](https://github.com/lerna-lite/lerna-lite/issues/1065)) ([4f1e1aa](https://github.com/lerna-lite/lerna-lite/commit/4f1e1aacf0fcf00f42700cda73e7b9f735d17f2e)) - by @ghiscoding

## [4.3.0](https://github.com/lerna-lite/lerna-lite/compare/v4.2.0...v4.3.0) (2025-05-29)

### Features

* **deps:** replace `temp-dir`, `tempy` and `make-dir` with native code ([#1056](https://github.com/lerna-lite/lerna-lite/issues/1056)) ([60d1669](https://github.com/lerna-lite/lerna-lite/commit/60d16693f0aedeb6a65648c75ffb5f7ec9f5f445)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#1059](https://github.com/lerna-lite/lerna-lite/issues/1059)) ([d4d9416](https://github.com/lerna-lite/lerna-lite/commit/d4d94168d32faa1be03d9bf3bf3bfe24572528b1)) - by @renovate[bot]
* **deps:** update dependency @octokit/rest to v22 ([#1049](https://github.com/lerna-lite/lerna-lite/issues/1049)) ([09b7b81](https://github.com/lerna-lite/lerna-lite/commit/09b7b815eefd5691c9781b88665def40ebee6040)) - by @renovate[bot]

## [4.2.0](https://github.com/lerna-lite/lerna-lite/compare/v4.1.2...v4.2.0) (2025-05-23)

### Features

* upgrade `conventional-changelog` to v7 ([#1045](https://github.com/lerna-lite/lerna-lite/issues/1045)) ([dd34362](https://github.com/lerna-lite/lerna-lite/commit/dd34362f180d6783b74bd3425105c53689368e27)) - by @ghiscoding

## [4.1.2](https://github.com/lerna-lite/lerna-lite/compare/v4.1.1...v4.1.2) (2025-05-12)

**Note:** Version bump only for package @lerna-lite/version

## [4.1.1](https://github.com/lerna-lite/lerna-lite/compare/v4.1.0...v4.1.1) (2025-04-29)

**Note:** Version bump only for package @lerna-lite/version

## [4.1.0](https://github.com/lerna-lite/lerna-lite/compare/v4.0.0...v4.1.0) (2025-04-29)

### Bug Fixes

* **deps:** update all non-major dependencies ([#1014](https://github.com/lerna-lite/lerna-lite/issues/1014)) ([cbf1ff0](https://github.com/lerna-lite/lerna-lite/commit/cbf1ff0681cb0ec3f76dc9f7de54d5531d3415af)) - by @renovate[bot]

## [4.0.0](https://github.com/lerna-lite/lerna-lite/compare/v3.12.3...v4.0.0) (2025-03-28)

> [!NOTE]
> Please visit the [v4.0.0](https://github.com/lerna-lite/lerna-lite/releases/tag/v4.0.0) release for more details about the migration.

### ⚠ BREAKING CHANGES

* **deps:** update all major npm & other deps (#1008)
* **deps:** bump minimum Node version to ^20.17.0 || >=22.9.0 (#1000)
* **version:** change default "describe [Git] tag" pattern to `v*` (#1001)
* **watch:** upgrade Chokidar to v4.0 major version (#1004)
* **deps:** remove `node-fetch`, fixes punycode warning (#998)
* **deps:** upgrade all conventional-changelog-* to major versions (#997)

### Bug Fixes

* **deps:** bump minimum Node version to ^20.17.0 || >=22.9.0 ([#1000](https://github.com/lerna-lite/lerna-lite/issues/1000)) ([9a87d82](https://github.com/lerna-lite/lerna-lite/commit/9a87d82ff71f274dd41a0cd85f9036f11c2525b7)) - by @ghiscoding
* **deps:** update all major npm & other deps ([#1008](https://github.com/lerna-lite/lerna-lite/issues/1008)) ([332a1c0](https://github.com/lerna-lite/lerna-lite/commit/332a1c0c06dbb2d7354fecf53c3433e8d1d5e2bf)) - by @ghiscoding
* **deps:** upgrade all conventional-changelog-* to major versions ([#997](https://github.com/lerna-lite/lerna-lite/issues/997)) ([df2d462](https://github.com/lerna-lite/lerna-lite/commit/df2d46206b791064dd476bd20ec133766b6f8afa)) - by @ghiscoding
* **version:** change default "describe [Git] tag" pattern to `v*` ([#1001](https://github.com/lerna-lite/lerna-lite/issues/1001)) ([6b0f1e9](https://github.com/lerna-lite/lerna-lite/commit/6b0f1e90ac50437f355fd2c92fe9e4e964ecadc4)) - by @ghiscoding
* **watch:** upgrade Chokidar to v4.0 major version ([#1004](https://github.com/lerna-lite/lerna-lite/issues/1004)) ([d376975](https://github.com/lerna-lite/lerna-lite/commit/d3769750b63446f83f04ae797fbdb8863a18c311)) - by @ghiscoding

### Miscellaneous Chores

* **deps:** remove `node-fetch`, fixes punycode warning ([#998](https://github.com/lerna-lite/lerna-lite/issues/998)) ([f3c6388](https://github.com/lerna-lite/lerna-lite/commit/f3c6388f98875bba817a17fdfc0864e58cab1d11)) - by @ghiscoding

## [3.12.3](https://github.com/lerna-lite/lerna-lite/compare/v3.12.2...v3.12.3) (2025-03-12)

**Note:** Version bump only for package @lerna-lite/version

## [3.12.2](https://github.com/lerna-lite/lerna-lite/compare/v3.12.1...v3.12.2) (2025-02-28)

### Bug Fixes

* **deps:** update all non-major dependencies ([#986](https://github.com/lerna-lite/lerna-lite/issues/986)) ([1cc92ee](https://github.com/lerna-lite/lerna-lite/commit/1cc92ee781107f61f2e76e7bd5796b376b7674c8)) - by @renovate[bot]
* dry-run, don't throw no changelog w/o release, fixes [#988](https://github.com/lerna-lite/lerna-lite/issues/988) ([#990](https://github.com/lerna-lite/lerna-lite/issues/990)) ([0587015](https://github.com/lerna-lite/lerna-lite/commit/05870159422742fec8e62c97c66c9f46ad77841f)) - by @ghiscoding

## [3.12.1](https://github.com/lerna-lite/lerna-lite/compare/v3.12.0...v3.12.1) (2025-02-18)

### Bug Fixes

* **deps:** update all non-major dependencies ([#981](https://github.com/lerna-lite/lerna-lite/issues/981)) ([2be4207](https://github.com/lerna-lite/lerna-lite/commit/2be420786f571934d35c7a916aa564765e9f2084)) - by @renovate[bot]

## [3.12.0](https://github.com/lerna-lite/lerna-lite/compare/v3.11.0...v3.12.0) (2025-01-31)

### Features

* **publish:** support pnpm `catalog:` protocol with lerna publish ([#975](https://github.com/lerna-lite/lerna-lite/issues/975)) ([1dd3dc7](https://github.com/lerna-lite/lerna-lite/commit/1dd3dc74f2021a049cffb9f11af89a6890176d17)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#971](https://github.com/lerna-lite/lerna-lite/issues/971)) ([24d1bbc](https://github.com/lerna-lite/lerna-lite/commit/24d1bbccb3c263c53212e373ffe7d2fe1692551e)) - by @renovate[bot]
* **deps:** update dependency tinyrainbow to v2 ([#973](https://github.com/lerna-lite/lerna-lite/issues/973)) ([2c14288](https://github.com/lerna-lite/lerna-lite/commit/2c14288407e12d82b02fa2641c0d0b46990b7f6a)) - by @renovate[bot]

## [3.11.0](https://github.com/lerna-lite/lerna-lite/compare/v3.10.1...v3.11.0) (2025-01-02)

### Bug Fixes

* **deps:** update all non-major dependencies ([#966](https://github.com/lerna-lite/lerna-lite/issues/966)) ([956ad09](https://github.com/lerna-lite/lerna-lite/commit/956ad098754c6869263afb92ec629be1ad968bbc)) - by @renovate[bot]

## [3.10.1](https://github.com/lerna-lite/lerna-lite/compare/v3.10.0...v3.10.1) (2024-11-28)

### Bug Fixes

* **deps:** update dependency git-url-parse to v16 ([#960](https://github.com/lerna-lite/lerna-lite/issues/960)) ([c4d1833](https://github.com/lerna-lite/lerna-lite/commit/c4d1833971f799de77e873cf420f3abce52b5bbf)) - by @renovate[bot]
* **deps:** update dependency uuid to v11 ([#957](https://github.com/lerna-lite/lerna-lite/issues/957)) ([cbda4b6](https://github.com/lerna-lite/lerna-lite/commit/cbda4b6a5a4759c599b8d408ff8a54b3636f10c1)) - by @renovate[bot]
* drop `strip-ansi` in favor of native stripVTControlCharacters ([#950](https://github.com/lerna-lite/lerna-lite/issues/950)) ([2f23996](https://github.com/lerna-lite/lerna-lite/commit/2f23996fec6bcc695515a344957a7cf46edf90d4)) - by @ghiscoding

## [3.10.0](https://github.com/lerna-lite/lerna-lite/compare/v3.9.3...v3.10.0) (2024-10-15)

### Features

* support --scope filter options in all lerna commands ([#948](https://github.com/lerna-lite/lerna-lite/issues/948)) ([f72f893](https://github.com/lerna-lite/lerna-lite/commit/f72f893beb5b9c3c23c861caba06dab801c37435)) - by @farfromrefug

## [3.9.3](https://github.com/lerna-lite/lerna-lite/compare/v3.9.2...v3.9.3) (2024-10-08)

### Bug Fixes

* **deps:** replace `picocolors` with `tinyrainbow` ([#942](https://github.com/lerna-lite/lerna-lite/issues/942)) ([75fc4df](https://github.com/lerna-lite/lerna-lite/commit/75fc4dffca0f618c60a5932dab1a4a14ab8ee0ed)) - by @ghiscoding

## [3.9.2](https://github.com/lerna-lite/lerna-lite/compare/v3.9.1...v3.9.2) (2024-09-28)

### Bug Fixes

* **deps:** replace `chalk` with `picocolors` ([#940](https://github.com/lerna-lite/lerna-lite/issues/940)) ([7850c65](https://github.com/lerna-lite/lerna-lite/commit/7850c655bf138a38a9c9fbd90a84c594c0138ef0)) - by @ghiscoding

## [3.9.1](https://github.com/lerna-lite/lerna-lite/compare/v3.9.0...v3.9.1) (2024-09-07)

**Note:** Version bump only for package @lerna-lite/version

## [3.9.0](https://github.com/lerna-lite/lerna-lite/compare/v3.8.0...v3.9.0) (2024-08-30)

### Bug Fixes

* **deps:** update all non-major dependencies ([#916](https://github.com/lerna-lite/lerna-lite/issues/916)) ([42ee0e3](https://github.com/lerna-lite/lerna-lite/commit/42ee0e3218ec1e10517287a5eac713cf69d03e37)) - by @renovate[bot]
* **deps:** update dependency git-url-parse to v15 ([#918](https://github.com/lerna-lite/lerna-lite/issues/918)) ([5b4d649](https://github.com/lerna-lite/lerna-lite/commit/5b4d64970732c4fe848080053ccd31f61b1c682e)) - by @renovate[bot]
* **version:** enable changing commit message when using amend ([#920](https://github.com/lerna-lite/lerna-lite/issues/920)) ([d00c87e](https://github.com/lerna-lite/lerna-lite/commit/d00c87e356a0e97cafdabbe57a658d054ce096fe)) - by @ghiscoding

## [3.8.0](https://github.com/lerna-lite/lerna-lite/compare/v3.7.1...v3.8.0) (2024-08-05)

### Bug Fixes

* **deps:** update all non-major dependencies ([#899](https://github.com/lerna-lite/lerna-lite/issues/899)) ([6e1f45a](https://github.com/lerna-lite/lerna-lite/commit/6e1f45a8d29cb76cbc9c19d8d18fb9b488284215)) - by @renovate[bot]
* **deps:** update all non-major dependencies ([#903](https://github.com/lerna-lite/lerna-lite/issues/903)) ([7dc9e7a](https://github.com/lerna-lite/lerna-lite/commit/7dc9e7ae021a6dbbac8c2eba1b117ba5ca85a514)) - by @renovate[bot]
* **deps:** update dependency write-json-file to v6 ([#905](https://github.com/lerna-lite/lerna-lite/issues/905)) ([754c57f](https://github.com/lerna-lite/lerna-lite/commit/754c57f591261ed7d25dd28f4a898688df5aee1a)) - by @renovate[bot]
* **version:** truncate release body based on maximum size allowed ([#909](https://github.com/lerna-lite/lerna-lite/issues/909)) ([72b576f](https://github.com/lerna-lite/lerna-lite/commit/72b576fd16d0f28ca45eddec9c0a54e32294eab0)) - by @ghiscoding

## [3.7.1](https://github.com/lerna-lite/lerna-lite/compare/v3.7.0...v3.7.1) (2024-07-13)

### Bug Fixes

* **deps:** update all non-major dependencies ([#894](https://github.com/lerna-lite/lerna-lite/issues/894)) ([c2c40fa](https://github.com/lerna-lite/lerna-lite/commit/c2c40fa73c263dc73efbe2b16710f26854102eda)) - by @renovate[bot]
* **version:** don't throw when invalid since date found to query GraphQL ([#893](https://github.com/lerna-lite/lerna-lite/issues/893)) ([eee5bca](https://github.com/lerna-lite/lerna-lite/commit/eee5bcad884bb57b38968359cb226944d27bb88f)) - by @ghiscoding

## [3.7.0](https://github.com/lerna-lite/lerna-lite/compare/v3.6.0...v3.7.0) (2024-07-05)

### Bug Fixes

* **deps:** update dependency p-limit to v6 ([#888](https://github.com/lerna-lite/lerna-lite/issues/888)) ([bba892f](https://github.com/lerna-lite/lerna-lite/commit/bba892ff127323e0003a189ebdf224d5f8af1ed3)) - by @renovate[bot]

## [3.6.0](https://github.com/lerna-lite/lerna-lite/compare/v3.5.2...v3.6.0) (2024-06-27)

### Features

* **version:** option to not ignore scripts on lock update, fixes [#877](https://github.com/lerna-lite/lerna-lite/issues/877) ([#881](https://github.com/lerna-lite/lerna-lite/issues/881)) ([1b78b53](https://github.com/lerna-lite/lerna-lite/commit/1b78b53a19e20b21b589025ff2b287d583390975)) - by @ghiscoding

### Bug Fixes

* **deps:** update dependency @octokit/rest to v21 ([#880](https://github.com/lerna-lite/lerna-lite/issues/880)) ([17d7d8c](https://github.com/lerna-lite/lerna-lite/commit/17d7d8c53695d7c20ba8586085f232fd8c97ca56)) - by @renovate[bot]
* **deps:** update dependency uuid to v10 ([#879](https://github.com/lerna-lite/lerna-lite/issues/879)) ([5bc0d9a](https://github.com/lerna-lite/lerna-lite/commit/5bc0d9a753f1463340ed1b63d4585142dfa5a62f)) - by @renovate[bot]
* inline deprecated `npmlog` util dependency ([#882](https://github.com/lerna-lite/lerna-lite/issues/882)) ([9243e8e](https://github.com/lerna-lite/lerna-lite/commit/9243e8e0078c07add85dc997a4a04bfaf77a44e5)) - by @ghiscoding
* replace deprecated `read-package-json` with `@npmcli/package-json` ([#883](https://github.com/lerna-lite/lerna-lite/issues/883)) ([fe23cf7](https://github.com/lerna-lite/lerna-lite/commit/fe23cf7b471ce7b6f761b33a58b520082d539172)) - by @ghiscoding

## [3.5.2](https://github.com/lerna-lite/lerna-lite/compare/v3.5.1...v3.5.2) (2024-06-13)

### Bug Fixes

* **version:** update get last commit hash info regex to support all timezone ([#875](https://github.com/lerna-lite/lerna-lite/issues/875)) ([30bf0e7](https://github.com/lerna-lite/lerna-lite/commit/30bf0e7b20e445845c68c3b177d096c9ccde0e3b)) - by @njfamirm

## [3.5.1](https://github.com/lerna-lite/lerna-lite/compare/v3.5.0...v3.5.1) (2024-06-07)

### Bug Fixes

* **publish:** always bump & publish peer deps with `workspace:` protocol ([#873](https://github.com/lerna-lite/lerna-lite/issues/873)) ([0325539](https://github.com/lerna-lite/lerna-lite/commit/03255399018b19bd3a7de1f0ef9ee0c82ed6137e)) - by @ghiscoding

## [3.5.0](https://github.com/lerna-lite/lerna-lite/compare/v3.4.0...v3.5.0) (2024-06-03)

### Features

* **version:** add `--push-tags-one-by-one`, fixes [#701](https://github.com/lerna-lite/lerna-lite/issues/701) ([#871](https://github.com/lerna-lite/lerna-lite/issues/871)) ([88ad61b](https://github.com/lerna-lite/lerna-lite/commit/88ad61b11e87565d1615d451aef09b9b2d7b533c)) - by @ghiscoding

### Bug Fixes

* **version:** throw when using `workspace:` without allow peer bump, fixes [#869](https://github.com/lerna-lite/lerna-lite/issues/869) ([#870](https://github.com/lerna-lite/lerna-lite/issues/870)) ([12b29ee](https://github.com/lerna-lite/lerna-lite/commit/12b29ee67968522f090964d3f7c7ea221bbc2c68))

## [3.4.0](https://github.com/lerna-lite/lerna-lite/compare/v3.3.3...v3.4.0) (2024-05-15)

### Features

* **deps:** upgrade `temp-dir` to new major which is now ESM ([#863](https://github.com/lerna-lite/lerna-lite/issues/863)) ([2a93250](https://github.com/lerna-lite/lerna-lite/commit/2a93250ca5efe9b80775075b2d59f5759dbbdf03)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#849](https://github.com/lerna-lite/lerna-lite/issues/849)) ([bf23757](https://github.com/lerna-lite/lerna-lite/commit/bf23757941b7b334d1e2feb5f64b39b6748e5a1c)) - by @renovate[bot]
* **versions:** support `changelogPreset.header`, fixes [#852](https://github.com/lerna-lite/lerna-lite/issues/852) ([#864](https://github.com/lerna-lite/lerna-lite/issues/864)) ([358324c](https://github.com/lerna-lite/lerna-lite/commit/358324cd8d4fd0dd92f90eed91625cbb6179488b)) - by @ghiscoding

## [3.3.3](https://github.com/lerna-lite/lerna-lite/compare/v3.3.2...v3.3.3) (2024-04-15)

### Bug Fixes

* **deps:** update all non-major dependencies ([#841](https://github.com/lerna-lite/lerna-lite/issues/841)) ([86945b9](https://github.com/lerna-lite/lerna-lite/commit/86945b989840b9608bf7873afad7ec1183f3a740)) - by @renovate[bot]

## [3.3.2](https://github.com/lerna-lite/lerna-lite/compare/v3.3.1...v3.3.2) (2024-04-02)

### Bug Fixes

* **deps:** update dependency get-stream to v9 ([#836](https://github.com/lerna-lite/lerna-lite/issues/836)) ([c247658](https://github.com/lerna-lite/lerna-lite/commit/c247658904900389e548d52771362bcb7c18f972)) - by @renovate[bot]
* **version:** create release when using custom tag-version-separator ([#837](https://github.com/lerna-lite/lerna-lite/issues/837)) ([5fa6184](https://github.com/lerna-lite/lerna-lite/commit/5fa61841151b767671bda8c108206d5a0b412935)) - by @ghiscoding

## [3.3.1](https://github.com/lerna-lite/lerna-lite/compare/v3.3.0...v3.3.1) (2024-03-04)

### Bug Fixes

* **deps:** update all non-major dependencies ([#824](https://github.com/lerna-lite/lerna-lite/issues/824)) ([ef9a442](https://github.com/lerna-lite/lerna-lite/commit/ef9a4427473a13044e9131b8cb7ec1fb5770bdb0)) - by @renovate[bot]
* **deps:** update dependency is-stream to v4 ([#828](https://github.com/lerna-lite/lerna-lite/issues/828)) ([412deb3](https://github.com/lerna-lite/lerna-lite/commit/412deb374b52ea4f338550d0ae435a924503591c)) - by @renovate[bot]
* **version:** describeTag in lerna config version cmd/root, fix [#826](https://github.com/lerna-lite/lerna-lite/issues/826) ([#827](https://github.com/lerna-lite/lerna-lite/issues/827)) ([878091d](https://github.com/lerna-lite/lerna-lite/commit/878091d08390cc479914ef0bf901a13dc1c1ee3b)) - by @ghiscoding

## [3.3.0](https://github.com/lerna-lite/lerna-lite/compare/v3.2.1...v3.3.0) (2024-02-10)

### Features

* **version:** custom tag-version-separator for independent projects ([#814](https://github.com/lerna-lite/lerna-lite/issues/814)) ([3cd5824](https://github.com/lerna-lite/lerna-lite/commit/3cd582451bd8fbf23c7b79c0aa24952a162e8167)) - by @ghiscoding

## [3.2.1](https://github.com/lerna-lite/lerna-lite/compare/v3.2.0...v3.2.1) (2024-01-13)

### Bug Fixes

* **version:** allow generateReleaseNotes w/o changelog ([#800](https://github.com/lerna-lite/lerna-lite/issues/800)) ([aea5f1f](https://github.com/lerna-lite/lerna-lite/commit/aea5f1fe1b3ab10f9b0f1a1a45777c75e73a9e21)) - by @ghiscoding

## [3.2.0](https://github.com/lerna-lite/lerna-lite/compare/v3.1.0...v3.2.0) (2024-01-06)

### Features

* **version:** add `--generate-release-notes` for GitHub release ([#798](https://github.com/lerna-lite/lerna-lite/issues/798)) ([96d4a61](https://github.com/lerna-lite/lerna-lite/commit/96d4a61e9c234d17d91b8b6c77f771af5e7d59e1))

### Bug Fixes

* **deps:** update all non-major dependencies ([#794](https://github.com/lerna-lite/lerna-lite/issues/794)) ([4683b51](https://github.com/lerna-lite/lerna-lite/commit/4683b518bf7e06febfa19204f3ec032d7371fca5))
* **deps:** update dependency git-url-parse to v14 ([#795](https://github.com/lerna-lite/lerna-lite/issues/795)) ([549abfa](https://github.com/lerna-lite/lerna-lite/commit/549abfa09ddf8d1a7f84edd4efd13c413f7b9ad0))

## [3.1.0](https://github.com/lerna-lite/lerna-lite/compare/v3.0.0...v3.1.0) (2023-12-08)

### Features

* **version:** update conventional-changelog pks to latest w/factory ([#788](https://github.com/lerna-lite/lerna-lite/issues/788)) ([a24f3c6](https://github.com/lerna-lite/lerna-lite/commit/a24f3c641c6dc99157c8bff414e24029b6026b35)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#783](https://github.com/lerna-lite/lerna-lite/issues/783)) ([fa026de](https://github.com/lerna-lite/lerna-lite/commit/fa026deb9de67c21de10ad985e339530b4d17cca)) - by @renovate[bot]
* **deps:** update dependency p-map to v7 ([#784](https://github.com/lerna-lite/lerna-lite/issues/784)) ([2644c23](https://github.com/lerna-lite/lerna-lite/commit/2644c23f563f5dafc60d2380802ef8bc81ba808c)) - by @renovate[bot]

## [3.0.0](https://github.com/lerna-lite/lerna-lite/compare/v2.7.2...v3.0.0) (2023-11-26)

### ⚠ BREAKING CHANGES

> Refer to the [v3.0.0](https://github.com/lerna-lite/lerna-lite/releases/tag/v3.0.0) release for more info about the migration.

* **core:** upgrade deps to Node 18 and higher (#777)

### Features

* **core:** upgrade deps to Node 18 and higher ([#777](https://github.com/lerna-lite/lerna-lite/issues/777)) ([70225e8](https://github.com/lerna-lite/lerna-lite/commit/70225e8d0ec396d5ce9565fafcecba851650d0d8)) - by @ghiscoding
* **core:** use corepack when enabled to sync lockfile/run npm script ([#775](https://github.com/lerna-lite/lerna-lite/issues/775)) ([3f5624c](https://github.com/lerna-lite/lerna-lite/commit/3f5624cbee9c846981d5231b56c9c5936dc25b3e)) - by @ghiscoding
* **version:** add --premajor-version-bump option to force patch bumps ([#774](https://github.com/lerna-lite/lerna-lite/issues/774)) ([d092fc6](https://github.com/lerna-lite/lerna-lite/commit/d092fc660c7c5fbf6b7da7ce4e1feb8827e93267)) - by @ghiscoding

## [2.7.2](https://github.com/lerna-lite/lerna-lite/compare/v2.7.1...v2.7.2) (2023-11-20)

**Note:** Version bump only for package @lerna-lite/version

## 2.7.1 (2023-11-19)

### Bug Fixes

* support changelog-presets using async factory funcs ([#766](https://github.com/lerna-lite/lerna-lite/issues/766)) ([77c293f](https://github.com/lerna-lite/lerna-lite/commit/77c293f46cf6a8eacf4e2d2d4626e48471e82fc3)) - by @ghiscoding

## 2.7.0 (2023-11-16)

### Features

* **core:** add (`.jsonc`, `.json5`) support to Lerna-Lite config ([#760](https://github.com/lerna-lite/lerna-lite/issues/760)) ([311c297](https://github.com/lerna-lite/lerna-lite/commit/311c2978f16648db3a041493c2b0be9b1f031a94)) - by @ghiscoding

## [2.6.0](https://github.com/lerna-lite/lerna-lite/compare/v2.5.1...v2.6.0) (2023-10-14)

### Features

* add `GITHUB_TOKEN` as valid alias to `GH_TOKEN` ([#742](https://github.com/lerna-lite/lerna-lite/issues/742)) ([e31eddb](https://github.com/lerna-lite/lerna-lite/commit/e31eddb4c0ecddf1c10ec02e43da72675ddcd86c)) - by @ghiscoding
* **version:** add `--force-conventional-graduate` to force update ([#743](https://github.com/lerna-lite/lerna-lite/issues/743)) ([d9de881](https://github.com/lerna-lite/lerna-lite/commit/d9de88154be32bd2de8c28acfda774c7e9985ffd)) - by @ghiscoding

## [2.5.1](https://github.com/lerna-lite/lerna-lite/compare/v2.5.0...v2.5.1) (2023-09-09)

### Bug Fixes

* CJS fallbacks should be at the end not at beginning ([#675](https://github.com/lerna-lite/lerna-lite/issues/675)) ([e3d7b9f](https://github.com/lerna-lite/lerna-lite/commit/e3d7b9f0028997a9ad24328f5e2d52de0ec91030)) - by @ghiscoding
* **deps:** update all non-major dependencies ([#718](https://github.com/lerna-lite/lerna-lite/issues/718)) ([7c2897f](https://github.com/lerna-lite/lerna-lite/commit/7c2897fc23eb0b3c47cbd3a78d0a1e8592be35e2)) - by @renovate[bot]
* **deps:** update dependency conventional-commits-parser to v5 ([#709](https://github.com/lerna-lite/lerna-lite/issues/709)) ([af5b43a](https://github.com/lerna-lite/lerna-lite/commit/af5b43a8de8a10b81b7522550eebd5b29932259c)) - by @renovate[bot]
* **deps:** update dependency dedent to ^1.3.0 ([#682](https://github.com/lerna-lite/lerna-lite/issues/682)) ([4c94183](https://github.com/lerna-lite/lerna-lite/commit/4c9418327058b04210474314b9f675e13fb5efd7)) - by @renovate[bot]
* **deps:** update dependency dedent to v1 and fix method call ([#673](https://github.com/lerna-lite/lerna-lite/issues/673)) ([fd543fe](https://github.com/lerna-lite/lerna-lite/commit/fd543fe8ba048e3fd5525df9c77872c865f4af40)) - by @ghiscoding
* **deps:** update dependency get-stream to ^8.0.1 ([#698](https://github.com/lerna-lite/lerna-lite/issues/698)) ([3e7dcb7](https://github.com/lerna-lite/lerna-lite/commit/3e7dcb7fcc9bb5d56b57141f23572a67b8e3b073)) - by @renovate[bot]
* **deps:** update dependency get-stream to v8 ([#691](https://github.com/lerna-lite/lerna-lite/issues/691)) ([c6d8a5e](https://github.com/lerna-lite/lerna-lite/commit/c6d8a5eb3eab4af87c9a32d736b70d8e41a8a21e)) - by @renovate[bot]
* **deps:** update dependency minimatch to ^9.0.3 ([#665](https://github.com/lerna-lite/lerna-lite/issues/665)) ([18c78ea](https://github.com/lerna-lite/lerna-lite/commit/18c78ea6299d2a157512da907d17245af1f42cb1)) - by @renovate[bot]
* **deps:** update dependency npm-package-arg to v11 ([#692](https://github.com/lerna-lite/lerna-lite/issues/692)) ([2b69331](https://github.com/lerna-lite/lerna-lite/commit/2b693315ffa900c3ad047c29b68708e727fd2f43)) - by @renovate[bot]
* **version:** skipBumpOnlyReleases reimplementation, fixes [#703](https://github.com/lerna-lite/lerna-lite/issues/703) ([#721](https://github.com/lerna-lite/lerna-lite/issues/721)) ([4fc2f55](https://github.com/lerna-lite/lerna-lite/commit/4fc2f552efedc1df98c6a1fd4aeac0959c0ab46e)) - by @ghiscoding

## [2.5.0](https://github.com/lerna-lite/lerna-lite/compare/v2.4.3...v2.5.0) (2023-07-06)

### Features

* **version:** update conventional-changelog to new major versions ([#666](https://github.com/lerna-lite/lerna-lite/issues/666)) ([b29c647](https://github.com/lerna-lite/lerna-lite/commit/b29c647fe8b077e7c9ae13cc72f667979b45d97c)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#662](https://github.com/lerna-lite/lerna-lite/issues/662)) ([009a47c](https://github.com/lerna-lite/lerna-lite/commit/009a47c191d75b89a8bc68860ec83369a21bea91)) - by @renovate[bot]
* **deps:** update dependency chalk to ^5.3.0 ([#660](https://github.com/lerna-lite/lerna-lite/issues/660)) ([96c80a9](https://github.com/lerna-lite/lerna-lite/commit/96c80a9aace6f10967f0f6f31880b177ecd6e0f5)) - by @renovate[bot]
* **deps:** update dependency make-dir to v4 ([#659](https://github.com/lerna-lite/lerna-lite/issues/659)) ([81dd798](https://github.com/lerna-lite/lerna-lite/commit/81dd7982979febcd2453b8f0ec72f9a1c7e56413)) - by @renovate[bot]

## [2.4.2](https://github.com/lerna-lite/lerna-lite/compare/v2.4.1...v2.4.2) (2023-06-20)

### Bug Fixes

* **deps:** update all non-major dependencies ([#648](https://github.com/lerna-lite/lerna-lite/issues/648)) ([a54b90f](https://github.com/lerna-lite/lerna-lite/commit/a54b90f91d1888c72c23b16321b1f5947472e74b)) - by @renovate[bot]
* **deps:** update dependency semver to ^7.5.2 ([#646](https://github.com/lerna-lite/lerna-lite/issues/646)) ([449358b](https://github.com/lerna-lite/lerna-lite/commit/449358b9db37b94e3e1ebcf3af4ad8cc0b2ae9ca)) - by @renovate[bot]
* **publish:** skip lifecycle scripts on pkg fields removal, fixes [#637](https://github.com/lerna-lite/lerna-lite/issues/637) ([#647](https://github.com/lerna-lite/lerna-lite/issues/647)) ([5b2a15a](https://github.com/lerna-lite/lerna-lite/commit/5b2a15afcb36c62fe9d3b9f49c59bea86613c633)) - by @ghiscoding

## [2.4.1](https://github.com/lerna-lite/lerna-lite/compare/v2.4.0...v2.4.1) (2023-06-07)

### Bug Fixes

* **deps:** update all non-major dependencies ([#615](https://github.com/lerna-lite/lerna-lite/issues/615)) ([e5b28bf](https://github.com/lerna-lite/lerna-lite/commit/e5b28bfd89060ffa31a41c25eae2134b8c317d4a)) - by @renovate[bot]
* **deps:** update dependency get-stream to v7 ([#620](https://github.com/lerna-lite/lerna-lite/issues/620)) ([723ca54](https://github.com/lerna-lite/lerna-lite/commit/723ca542651c25e3a3eb9da41b6a8f09a088b9ce)) - by @renovate[bot]
* fix GitHub Enterprise plugin import path ([#625](https://github.com/lerna-lite/lerna-lite/issues/625)) ([acbfa43](https://github.com/lerna-lite/lerna-lite/commit/acbfa4361c18178c75c50e2d0fb76c01bb0778d1)) - by @p-chan

## [2.4.0](https://github.com/lerna-lite/lerna-lite/compare/v2.3.0...v2.4.0) (2023-05-18)

### Features

* **version:** add new `--create-release-discussion` option ([#604](https://github.com/lerna-lite/lerna-lite/issues/604)) ([c246d0d](https://github.com/lerna-lite/lerna-lite/commit/c246d0da01dac1c8241a357f1280c873d39f981c)) - by @ghiscoding

### Bug Fixes

* **deps:** update all non-major dependencies ([#601](https://github.com/lerna-lite/lerna-lite/issues/601)) ([65fa856](https://github.com/lerna-lite/lerna-lite/commit/65fa8568e721fc7b4db4dff60396d99e419e69f6)) - by @renovate[bot]
* **deps:** update all non-major dependencies ([#608](https://github.com/lerna-lite/lerna-lite/issues/608)) ([b000303](https://github.com/lerna-lite/lerna-lite/commit/b000303e0bf66b1f1fbdd939124b0b97a828deea)) - by @renovate[bot]

## [2.3.0](https://github.com/lerna-lite/lerna-lite/compare/v2.2.0...v2.3.0) (2023-05-05)

**Note:** Version bump only for package @lerna-lite/version

## [2.2.0](https://github.com/lerna-lite/lerna-lite/compare/v2.1.0...v2.2.0) (2023-05-02)

### Bug Fixes

* **deps:** update all non-major dependencies ([#592](https://github.com/lerna-lite/lerna-lite/issues/592)) ([27c3a90](https://github.com/lerna-lite/lerna-lite/commit/27c3a908a6151197d78ad43c3f977ebe76135632)) - by @renovate[bot]
* **deps:** update dependency p-map to v6 ([#589](https://github.com/lerna-lite/lerna-lite/issues/589)) ([13c4c04](https://github.com/lerna-lite/lerna-lite/commit/13c4c04a4286f6833f3d1edf8e80f66140868fb8)) - by @renovate[bot]
* **version:** allowPeerDependenciesUpdate should work w/`workspace:^`, fix [#590](https://github.com/lerna-lite/lerna-lite/issues/590) ([#591](https://github.com/lerna-lite/lerna-lite/issues/591)) ([0de00e1](https://github.com/lerna-lite/lerna-lite/commit/0de00e16c29145a297a612c427d88f5ea263b8b5)) - by @ghiscoding

## [2.1.0](https://github.com/lerna-lite/lerna-lite/compare/v2.0.0...v2.1.0) (2023-04-21)

### Bug Fixes

* **deps:** update all non-major dependencies ([#583](https://github.com/lerna-lite/lerna-lite/issues/583)) ([43c156c](https://github.com/lerna-lite/lerna-lite/commit/43c156cb64cef9bb9cbd800b8decbed9137e80a3)) - by @renovate[bot]
* **version:** invalid --conventional-prerelease should throw, fix [#569](https://github.com/lerna-lite/lerna-lite/issues/569) ([#577](https://github.com/lerna-lite/lerna-lite/issues/577)) ([b4d9e1f](https://github.com/lerna-lite/lerna-lite/commit/b4d9e1f45438436196891f471ddfafb25dced542)) - by @ghiscoding

## [2.0.0](https://github.com/lerna-lite/lerna-lite/compare/v1.17.0...v2.0.0) (2023-04-14)

### ⚠ BREAKING CHANGES

* **build:** prepare official Lerna-Lite 2.0 release (#567)

### Features

* **build:** prepare official Lerna-Lite 2.0 release ([#567](https://github.com/lerna-lite/lerna-lite/issues/567)) ([2865a60](https://github.com/lerna-lite/lerna-lite/commit/2865a604fe85e498cc8c4410cead51ad067a41e0)), closes [#537](https://github.com/lerna-lite/lerna-lite/issues/537) - by @ghiscoding
* **version** add `--skip-bump-only-release` to avoid empty gh releases ([#555](https://github.com/lerna-lite/lerna-lite/pull/555)) ([e93e6fd](https://github.com/lerna-lite/lerna-lite/commit/e93e6fd348170466d06c825193d4ec4b42cb3920)) - by @ghiscoding

## [2.0.0-alpha.2](https://github.com/lerna-lite/lerna-lite/compare/v2.0.0-alpha.1...v2.0.0-alpha.2) (2023-04-07)

**Note:** Version bump only for package @lerna-lite/version

## [2.0.0-alpha.1](https://github.com/lerna-lite/lerna-lite/compare/v2.0.0-alpha.0...v2.0.0-alpha.1) (2023-04-07)

**Note:** Version bump only for package @lerna-lite/version

## [2.0.0-alpha.0](https://github.com/lerna-lite/lerna-lite/compare/v1.17.0...v2.0.0-alpha.0) (2023-04-07)

### ⚠ BREAKING CHANGES

* **publish:** make version & publish commands optionnal, closes #450 (#552)
* **build:** migrate to ESM build & switch to Vitest for ESM support (#537)

### Features

* **build:** migrate to ESM build & switch to Vitest for ESM support ([#537](https://github.com/lerna-lite/lerna-lite/issues/537)) ([308fc2e](https://github.com/lerna-lite/lerna-lite/commit/308fc2e2d72d90f62b3a3954cbeeb3810b767a35)) - by @ghiscoding
* **cli:** remove listable dependency from CLI ([#553](https://github.com/lerna-lite/lerna-lite/issues/553)) ([1baa0d1](https://github.com/lerna-lite/lerna-lite/commit/1baa0d19b7116dac56c9326934c7cc9e07caec8c)) - by @ghiscoding
* **publish:** make version & publish commands optionnal, closes [#450](https://github.com/lerna-lite/lerna-lite/issues/450) ([#552](https://github.com/lerna-lite/lerna-lite/issues/552)) ([11e4dab](https://github.com/lerna-lite/lerna-lite/commit/11e4dab70185198692b30cc72a184512bdc0e55d)) - by @ghiscoding
* remove all deprecated options tagged to be removed in next major ([#545](https://github.com/lerna-lite/lerna-lite/issues/545)) ([a6f44b3](https://github.com/lerna-lite/lerna-lite/commit/a6f44b36038e5663d8c14fa062569b0f105a02f4)) - by @ghiscoding
* **version:** remove deprecated `--changelog-version-message` option ([#543](https://github.com/lerna-lite/lerna-lite/issues/543)) ([d125eef](https://github.com/lerna-lite/lerna-lite/commit/d125eef8d1689403ed8959d60514aec29ca08886)) - by @ghiscoding
* **version:** use await import instead of require() for GHE release ([#546](https://github.com/lerna-lite/lerna-lite/issues/546)) ([f6a2488](https://github.com/lerna-lite/lerna-lite/commit/f6a2488ac35f573e900674f74ace45e33d200968)) - by @ghiscoding

### Bug Fixes

* **deps:** update dependency minimatch to v8 and couple other deps patch ([#550](https://github.com/lerna-lite/lerna-lite/issues/550)) ([e7d29f1](https://github.com/lerna-lite/lerna-lite/commit/e7d29f105c4757526e059bc5ae1eaa24a6eeaa59)) - by @ghiscoding

# [1.17.0](https://github.com/lerna-lite/lerna-lite/compare/v1.16.2...v1.17.0) (2023-03-16)

### Features

* **version:** support git "describeTag" configuration in version/publish commands ([#515](https://github.com/lerna-lite/lerna-lite/issues/515)) ([6a041e4](https://github.com/lerna-lite/lerna-lite/commit/6a041e4e864a4868b2d1c213a561ad57a4053a11)) - by @xueran

## [1.16.2](https://github.com/lerna-lite/lerna-lite/compare/v1.16.1...v1.16.2) (2023-03-13)

### Bug Fixes

* **cli:** TypeScript should be saved & published as LF, fixes [#513](https://github.com/lerna-lite/lerna-lite/issues/513) ([#514](https://github.com/lerna-lite/lerna-lite/issues/514)) ([1c62eb7](https://github.com/lerna-lite/lerna-lite/commit/1c62eb7d222db3e7be426d402fbfceff622615fe)) - by @ghiscoding

## [1.16.1](https://github.com/lerna-lite/lerna-lite/compare/v1.16.0...v1.16.1) (2023-03-11)

### Bug Fixes

* sign tags sequentially to prevent gpg issues with many tags ([#511](https://github.com/lerna-lite/lerna-lite/issues/511)) ([5f300be](https://github.com/lerna-lite/lerna-lite/commit/5f300be84c827f4aab26bc82c28bbc8bda451355)) - by @heilmela

# [1.16.0](https://github.com/lerna-lite/lerna-lite/compare/v1.15.2...v1.16.0) (2023-03-03)

### Bug Fixes

* **deps:** update all non-major dependencies ([#488](https://github.com/lerna-lite/lerna-lite/issues/488)) ([126bdb7](https://github.com/lerna-lite/lerna-lite/commit/126bdb7713c7fe5444f755f9f719d07a483cf146)) - by @renovate[bot]
* **deps:** update dependency minimatch to v7 ([#489](https://github.com/lerna-lite/lerna-lite/issues/489)) ([4fd3ac0](https://github.com/lerna-lite/lerna-lite/commit/4fd3ac0c6b848cd2c3e2417441b36cbd35e05fd3)) - by @renovate[bot]
* **version:** highlight version prop required in `lerna.json` ([#486](https://github.com/lerna-lite/lerna-lite/issues/486)) ([8720397](https://github.com/lerna-lite/lerna-lite/commit/872039788f22d95b04f237b983013be3c63833c0)), closes [#485](https://github.com/lerna-lite/lerna-lite/issues/485) - by @ghiscoding
* **version:** validate yarn Berry gte 2.0 before running yarn sync lock ([#494](https://github.com/lerna-lite/lerna-lite/issues/494)) ([26d630e](https://github.com/lerna-lite/lerna-lite/commit/26d630ead0e2249418c29977070f89ad63034a5f)) - by @ghiscoding

### Features

* **version:** add `--independent-subpackages` option, closes [#491](https://github.com/lerna-lite/lerna-lite/issues/491) ([#495](https://github.com/lerna-lite/lerna-lite/issues/495)) ([dfd0a78](https://github.com/lerna-lite/lerna-lite/commit/dfd0a781cb895d6abe00288aee0a51d1abaaaa3d)) - by @ghiscoding
* **version:** add user-defined build metadata to bumped packages ([#504](https://github.com/lerna-lite/lerna-lite/issues/504)) ([b8fbf2c](https://github.com/lerna-lite/lerna-lite/commit/b8fbf2c7344c2fd5d0d0f3dee5c883eaa3b4be67)) - by @ghiscoding

## [1.15.1](https://github.com/lerna-lite/lerna-lite/compare/v1.15.0...v1.15.1) (2023-02-08)

### Bug Fixes

* **deps:** update dependency minimatch to v6 ([#481](https://github.com/lerna-lite/lerna-lite/issues/481)) ([b97ecee](https://github.com/lerna-lite/lerna-lite/commit/b97ecee5ed59663680a41579d341b03c467c6c55)) - by @renovate[bot]

# [1.15.0](https://github.com/lerna-lite/lerna-lite/compare/v1.14.2...v1.15.0) (2023-02-04)

### Features

* **version:** move all version related methods under version package ([#456](https://github.com/lerna-lite/lerna-lite/issues/456)) ([2c0921a](https://github.com/lerna-lite/lerna-lite/commit/2c0921aecb52330f853d08b453f3cd1a61a0857e)) - by @ghiscoding
* **watch:** add optional stdin key to exit watch mode cleanly ([#472](https://github.com/lerna-lite/lerna-lite/issues/472)) ([d0cf2d9](https://github.com/lerna-lite/lerna-lite/commit/d0cf2d9d8286f8016867cfd79e3b1146b96b747d)) - by @ghiscoding

## [1.14.2](https://github.com/lerna-lite/lerna-lite/compare/v1.14.1...v1.14.2) (2023-01-21)

**Note:** Version bump only for package @lerna-lite/version

## [1.14.1](https://github.com/lerna-lite/lerna-lite/compare/v1.14.0...v1.14.1) (2023-01-19)

**Note:** Version bump only for package @lerna-lite/version

# [1.14.0](https://github.com/lerna-lite/lerna-lite/compare/v1.13.0...v1.14.0) (2023-01-18)

### Bug Fixes

* **deps:** update all non-major dependencies ([#423](https://github.com/lerna-lite/lerna-lite/issues/423)) ([b965cc7](https://github.com/lerna-lite/lerna-lite/commit/b965cc79eca285a39ac420fd1c1e3e7614c9c6e0)) - by @renovate-bot

### Features

* **version:** allow passing multiple npmClientArgs as CSV ([#429](https://github.com/lerna-lite/lerna-lite/issues/429)) ([0f32a95](https://github.com/lerna-lite/lerna-lite/commit/0f32a950bd9309fd2aafe193dc4d4d64447af49f)) - by @ghiscoding
* **version:** support custom command for git tag ([#430](https://github.com/lerna-lite/lerna-lite/issues/430)) ([246ac57](https://github.com/lerna-lite/lerna-lite/commit/246ac57953239771a22901a32bd5be77447b8b43)) - by @ghiscoding

# [1.13.0](https://github.com/lerna-lite/lerna-lite/compare/v1.12.0...v1.13.0) (2022-11-22)

### Bug Fixes

* **deps:** update all non-major dependencies ([#402](https://github.com/lerna-lite/lerna-lite/issues/402)) ([3feeea9](https://github.com/lerna-lite/lerna-lite/commit/3feeea9559cafdf84f4b025950d7e4a862104284)) - by @renovate-bot
* **deps:** update all non-major dependencies ([#405](https://github.com/lerna-lite/lerna-lite/issues/405)) ([084da4f](https://github.com/lerna-lite/lerna-lite/commit/084da4f409b38f66bc1c5d4d2ef43f9a221ca80b)) - by @renovate-bot

### Features

* **version:** bump prerelease versions from conventional commits ([#409](https://github.com/lerna-lite/lerna-lite/issues/409)) ([dad936e](https://github.com/lerna-lite/lerna-lite/commit/dad936e9cc42252028175f08de73c8554d3f7cf1)) - by @ghiscoding
* **version:** use npmClientArgs in npm install after lerna version ([#417](https://github.com/lerna-lite/lerna-lite/issues/417)) ([43e5dcd](https://github.com/lerna-lite/lerna-lite/commit/43e5dcde6bfce0edc062fce4dc3431771423d77c)) - by @ghiscoding

# [1.12.0](https://github.com/lerna-lite/lerna-lite/compare/v1.11.3...v1.12.0) (2022-10-14)

### Bug Fixes

* bump min Node version to >=14.17.0 to align with external deps ([#387](https://github.com/lerna-lite/lerna-lite/issues/387)) ([2f804e9](https://github.com/lerna-lite/lerna-lite/commit/2f804e92bd319e2b27b1406ca82ec1fdab09c449)) - by @ghiscoding
* **deps:** update dependency npmlog to v7 ([#389](https://github.com/lerna-lite/lerna-lite/issues/389)) ([d2110f1](https://github.com/lerna-lite/lerna-lite/commit/d2110f1aebe4b6cd44bcae2691fbd18fefc78299)) - by @renovate-bot

### Features

* **commands:** rename `git-dry-run` and `cmd-dry-run` to simply `dry-run` ([#377](https://github.com/lerna-lite/lerna-lite/issues/377)) ([3a55f5e](https://github.com/lerna-lite/lerna-lite/commit/3a55f5e8f7c26f3890f1c7099ca85c9d72cd2674)) - by @ghiscoding
* **publish:** add new option `--remove-package-fields` before publish ([#359](https://github.com/lerna-lite/lerna-lite/issues/359)) ([45a2107](https://github.com/lerna-lite/lerna-lite/commit/45a2107aa8862546a261a0c377c3fc704248bc5a)) - by @ghiscoding
* **version:** add `--allow-peer-dependencies-update`, closes [#333](https://github.com/lerna-lite/lerna-lite/issues/333) ([#363](https://github.com/lerna-lite/lerna-lite/issues/363)) ([efaf011](https://github.com/lerna-lite/lerna-lite/commit/efaf0111e2e687718d33b42418abd701447a7031)) - by @ghiscoding
* **version:** use manual GitHub web interface when `GH_TOKEN` undefined ([83e9cce](https://github.com/lerna-lite/lerna-lite/commit/83e9cce5e45a12ccf7028d453a9fcddf965443a1)) - by @ghiscoding

## [1.11.3](https://github.com/lerna-lite/lerna-lite/compare/v1.11.2...v1.11.3) (2022-09-20)

**Note:** Version bump only for package @lerna-lite/version

## [1.11.2](https://github.com/lerna-lite/lerna-lite/compare/v1.11.1...v1.11.2) (2022-08-30)

### Bug Fixes

* **version:** --changelog-include-commits-[x] in cli should be truthy ([1ddde05](https://github.com/lerna-lite/lerna-lite/commit/1ddde050ccfb285725efb84869adfba733a4dc0c)) - by @ghiscoding
* **version:** `--changelog-header-message` should be added to all logs ([c27a97d](https://github.com/lerna-lite/lerna-lite/commit/c27a97d77d58e09ba746848f93e4a66237231473)) - by @ghiscoding

## [1.11.1](https://github.com/lerna-lite/lerna-lite/compare/v1.11.0...v1.11.1) (2022-08-24)

**Note:** Version bump only for package @lerna-lite/version

# [1.11.0](https://github.com/lerna-lite/lerna-lite/compare/v1.10.0...v1.11.0) (2022-08-19)

### Bug Fixes

* **core:** use match pattern to get last tag date with independent mode ([cebcecf](https://github.com/lerna-lite/lerna-lite/commit/cebcecf95afe30db35995749a9b2a558be176314)) - by @ghiscoding
* **deps:** update all non-major dependencies ([e3b379c](https://github.com/lerna-lite/lerna-lite/commit/e3b379cc1b2bc9632801950e24ebf964780c8aaf)) - by @renovate-bot
* **deps:** update all non-major dependencies ([e8dcfec](https://github.com/lerna-lite/lerna-lite/commit/e8dcfece2a45eb6648c3b76f4938d521078673e8)) - by @renovate-bot
* **version:** properly update dependencies npm lockfile v2 ([0abfa85](https://github.com/lerna-lite/lerna-lite/commit/0abfa85eec26b49f6af996bb4333eccd118072e0)) - by @ghiscoding

# [1.10.0](https://github.com/lerna-lite/lerna-lite/compare/v1.9.1...v1.10.0) (2022-08-06)

### Bug Fixes

* **core:** ensure to touch all nodes in package-graph ([f4f7bbc](https://github.com/lerna-lite/lerna-lite/commit/f4f7bbc60a7331a4077e2bf974bb5abffdb4e804)) - by @ghiscoding
* **deps:** update all non-major dependencies ([abe1eff](https://github.com/lerna-lite/lerna-lite/commit/abe1eff71fe211c36d05518a43f74da33967a450)) - by @renovate-bot

### Features

* **version:** use conventional commit changelog writer for perf ([e9d7c52](https://github.com/lerna-lite/lerna-lite/commit/e9d7c52bdd70cac8d1c6a918c0475b613cf9817d)) - by @ghiscoding

## [1.9.1](https://github.com/lerna-lite/lerna-lite/compare/v1.9.0...v1.9.1) (2022-08-01)

**Note:** Version bump only for package @lerna-lite/version

# [1.9.0](https://github.com/lerna-lite/lerna-lite/compare/v1.8.0...v1.9.0) (2022-07-28)

### Bug Fixes

* **version:** inherit stdio for lerna version lifecycle scripts ([#276](https://github.com/lerna-lite/lerna-lite/issues/276)) ([9c3625d](https://github.com/lerna-lite/lerna-lite/commit/9c3625dd06e59fc702b8eef52f2a14daf2095be5)) - by @ghiscoding
* **version:** make sure we always have regex match array ([#271](https://github.com/lerna-lite/lerna-lite/issues/271)) ([ba34849](https://github.com/lerna-lite/lerna-lite/commit/ba348495cdefc1acbce3cec82b1c68333761cece)) - by @ghiscoding
* **version:** rename option to `--changelog-include-commits-git-author` ([b095637](https://github.com/lerna-lite/lerna-lite/commit/b095637cdf1ce57f7ecaabf06480f86623e0553e)) - by @ghiscoding

### Features

* **publish:** include all deps in package graph by default, allow no-sort ([#277](https://github.com/lerna-lite/lerna-lite/issues/277)) ([3229e77](https://github.com/lerna-lite/lerna-lite/commit/3229e7765907bf3bcf208baca876054a5a1cec5e)) - by @ghiscoding
* **version:** option to add commit login username on each changelog entry, closes [#248](https://github.com/lerna-lite/lerna-lite/issues/248) ([#272](https://github.com/lerna-lite/lerna-lite/issues/272)) ([2ca0dca](https://github.com/lerna-lite/lerna-lite/commit/2ca0dcaa005cac6306d7d24ffa4d0d8f1a45e320)) - by @ghiscoding

# [1.8.0](https://github.com/lerna-lite/lerna-lite/compare/v1.6.0...v1.8.0) (2022-07-21)

### Bug Fixes

* **version:** Node14, import from "fs" instead of "node:fs", fixes [#260](https://github.com/lerna-lite/lerna-lite/issues/260) ([#261](https://github.com/lerna-lite/lerna-lite/issues/261)) ([5e420fd](https://github.com/lerna-lite/lerna-lite/commit/5e420fd4cff05011642f2a5fad4bb5e5f3e60694)) (by _Ghislain B_)
* **version:** rollback previous patch on pnpm lockfile update ([d9f933c](https://github.com/lerna-lite/lerna-lite/commit/d9f933c7c9c118727cb5108b3ef3b0527d0d3f2c)) (by _ghiscoding_)

### Features

* filter for lerna tags in independent mode ([#267](https://github.com/lerna-lite/lerna-lite/issues/267)) ([8c3cdb3](https://github.com/lerna-lite/lerna-lite/commit/8c3cdb38528baf7a4075c846bc33c8933a1a5c0b)) (by _Ghislain B_)
* **version:** add flag to include changelog commit author, close [#248](https://github.com/lerna-lite/lerna-lite/issues/248) ([#253](https://github.com/lerna-lite/lerna-lite/issues/253)) ([7fd8db1](https://github.com/lerna-lite/lerna-lite/commit/7fd8db1c80c1da9d857cdac13c6c6cea1c5b8a69)) (by _Ghislain B_)
* **version:** provide custom format to include commit author fullname ([#269](https://github.com/lerna-lite/lerna-lite/issues/269)) ([1f5a94e](https://github.com/lerna-lite/lerna-lite/commit/1f5a94e06de01ceb8143886b5c00fe845173ee9f)) (by _Ghislain B_)

# [1.6.0](https://github.com/lerna-lite/lerna-lite/compare/v1.5.1...v1.6.0) (2022-06-30)

### Bug Fixes

* **version:** use `--no-frozen-lockfile` instead of `--fix-lockfile` ([a6120b9](https://github.com/lerna-lite/lerna-lite/commit/a6120b9891b719b573ccc2e821cc9ece52d1781d))

## [1.5.1](https://github.com/lerna-lite/lerna-lite/compare/v1.5.0...v1.5.1) (2022-06-12)

### Bug Fixes

* **version:** add better msg for missing `npmClient` with sync lock ([01e26b1](https://github.com/lerna-lite/lerna-lite/commit/01e26b1df86ed09bf090df1d18e38bbbdce1fc1a))

# [1.5.0](https://github.com/lerna-lite/lerna-lite/compare/v1.4.0...v1.5.0) (2022-06-08)

### Bug Fixes

* correctly add npm package lock to git add list ([281586f](https://github.com/lerna-lite/lerna-lite/commit/281586f75e7e98d3d3410ccf95e49c428be2c889))
* **deps:** update all non-major dependencies ([c87e937](https://github.com/lerna-lite/lerna-lite/commit/c87e937da725a1d8fa1d685bc3957baf0bcedcee))
* **lock:** add `--package-lockfile-only` to update lock file ([200e385](https://github.com/lerna-lite/lerna-lite/commit/200e38500e046fb99e716b5bc1fc9d87a9c14aab))
* **version:** improve default git publish message, closes [#185](https://github.com/lerna-lite/lerna-lite/issues/185) ([735fbe6](https://github.com/lerna-lite/lerna-lite/commit/735fbe66069ef0b9389faf850ae7900ddd076f4d))
* **version:** support for updating pnpm-lock.yaml ([509ca33](https://github.com/lerna-lite/lerna-lite/commit/509ca3308a76557891feefa5a0f69e350a0687b7))

### Features

* **version:** support for updating `pnpm-lock.yaml`, expand on [#168](https://github.com/lerna-lite/lerna-lite/issues/168) ([ee1a964](https://github.com/lerna-lite/lerna-lite/commit/ee1a96432675886c887544a59dc88185f5ebbd21))

# [1.4.0](https://github.com/lerna-lite/lerna-lite/compare/v1.3.0...v1.4.0) (2022-05-30)

**Note:** Version bump only for package @lerna-lite/version

# [1.3.0](https://github.com/lerna-lite/lerna-lite/compare/v1.2.0...v1.3.0) (2022-05-13)

### Features

* **publish:** `workspace:*` (or ~) protocol should strictly match range ([acede60](https://github.com/lerna-lite/lerna-lite/commit/acede60425c9a9b136b86be74b2ef59c03b63646))

# [1.2.0](https://github.com/lerna-lite/lerna-lite/compare/v1.1.1...v1.2.0) (2022-05-11)

### Bug Fixes

* **version:** include the updated root package-lock.json file in commits ([d6dbc9a](https://github.com/lerna-lite/lerna-lite/commit/d6dbc9a3aec1f4460546582fad92c1e5d6ee901e))

### Features

* **core:** add version/publish `workspace:` protocol ([ee57dfb](https://github.com/lerna-lite/lerna-lite/commit/ee57dfbb3ad26cd4bd722e1b54941360ec22f698))

# [1.1.0](https://github.com/lerna-lite/lerna-lite/compare/v1.0.5...v1.1.0) (2022-05-01)

### Features

* **exec:** add Lerna `exec` command ([8e87ea1](https://github.com/lerna-lite/lerna-lite/commit/8e87ea1f3a9987e2700b07886e4f600af090f344))

* **info:** add `info` command to CLI ([6fa1154](https://github.com/lerna-lite/lerna-lite/commit/6fa1154a9412c78f26585f41d5612ad083d4494a))

## [1.0.5](https://github.com/lerna-lite/lerna-lite/compare/v1.0.4...v1.0.5) (2022-03-29)

### Bug Fixes

* relax "engines.node" version ([ee59fbc](https://github.com/lerna-lite/lerna-lite/commit/ee59fbcfc7eefa02c85ecff2babd50b1bec112ce))

## [1.0.4](https://github.com/lerna-lite/lerna-lite/compare/v1.0.3...v1.0.4) (2022-03-24)

### Bug Fixes

* **version:** load & write project root lockfile v2 only once ([7ad805a](https://github.com/lerna-lite/lerna-lite/commit/7ad805aaeadc2b7646e4e0aa3186830df7448242))

## [1.0.3](https://github.com/lerna-lite/lerna-lite/compare/v1.0.2...v1.0.3) (2022-03-19)

### Bug Fixes

* **version:** project root lockfile v2 should be updated correctly ([2689746](https://github.com/lerna-lite/lerna-lite/commit/2689746bd6515ce326bf5d6d678c706b08753300))

## [1.0.2](https://github.com/lerna-lite/lerna-lite/compare/v1.0.1...v1.0.2) (2022-03-17)

### Bug Fixes

* **version:** shown repo info when Create Release is enabled in dry-run ([5b0cf6d](https://github.com/lerna-lite/lerna-lite/commit/5b0cf6d7ed9df1cfbae0072a9402f777403c6dd6))

## [1.0.1](https://github.com/lerna-lite/lerna-lite/compare/v1.0.0...v1.0.1) (2022-03-15)

**Note:** Version bump only for package @lerna-lite/version

# [1.0.0](https://github.com/lerna-lite/lerna-lite/compare/v0.3.7...v1.0.0) (2022-03-15)

**Note:** Version bump only for package @lerna-lite/version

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

**Note:** Version bump only for package @lerna-lite/version

## [0.3.2](https://github.com/lerna-lite/lerna-lite/compare/v0.3.1...v0.3.2) (2022-02-22)

### Bug Fixes

* **core:** OTP please  method had non-strict code ([411f308](https://github.com/lerna-lite/lerna-lite/commit/411f3086d943e0c0d80d9c1a4745775ae7d803e9))

## [0.3.1](https://github.com/lerna-lite/lerna-lite/compare/v0.3.0...v0.3.1) (2022-02-12)

**Note:** Version bump only for package @lerna-lite/version

# [0.3.0](https://github.com/lerna-lite/lerna-lite/compare/v0.2.3...v0.3.0) (2022-02-12)

## BREAKING CHANGE

Rename the lib to Lerna-Lite

## [0.2.3](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.2.2...v0.2.3) (2022-02-11)

**Note:** Version bump only for package @ws-conventional-version-roller/version

## [0.2.2](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.2.1...v0.2.2) (2022-02-11)

**Note:** Version bump only for package @ws-conventional-version-roller/version

## [0.2.1](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.2.0...v0.2.1) (2022-02-11)

**Note:** Version bump only for package @ws-conventional-version-roller/version

# [0.2.0](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.8...v0.2.0) (2022-02-11)

### Bug Fixes

* **publish:** add version bump in a lockfile v2 format ([7907e81](https://github.com/ghiscoding/ws-conventional-version-roller/commit/7907e81c53f67eab5a29cd239bc58fd053cfd2a1)), closes [#2914](https://github.com/ghiscoding/ws-conventional-version-roller/issues/2914)

* **version:** better non-atomic push fallback condition ([7afacb1](https://github.com/ghiscoding/ws-conventional-version-roller/commit/7afacb1ca726350792b748bf21c939f8db12bb28)), closes [#2696](https://github.com/ghiscoding/ws-conventional-version-roller/issues/2696)

* **version:** fix overall exit code of 128 if git push --atomic fails ([175edc5](https://github.com/ghiscoding/ws-conventional-version-roller/commit/175edc5c778d03ca9cffbde0cdacf407d34cb115)), closes [#3005](https://github.com/ghiscoding/ws-conventional-version-roller/issues/3005)

### Features

* **cli:** add `ws-roller` CLI for publish & version commands ([6201c1d](https://github.com/ghiscoding/ws-conventional-version-roller/commit/6201c1dc6d016b1c61b4f17855a16ca6562d013a))

* **version:** add `--signoff` git flag ([8eea85a](https://github.com/ghiscoding/ws-conventional-version-roller/commit/8eea85a1e7b233cc8fd542582d61ff59fe597448)), closes [#2897](https://github.com/ghiscoding/ws-conventional-version-roller/issues/2897)

## [0.1.8](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.7...v0.1.8) (2022-02-03)

### Bug Fixes

* **build:** fix Promise return type ([31d2469](https://github.com/ghiscoding/ws-conventional-version-roller/commit/31d246998bb784b505d411a75b2cbf7fcc7742db))

* **version:** add npm lock file to git changed files for update ([1c50e5a](https://github.com/ghiscoding/ws-conventional-version-roller/commit/1c50e5af05825f3aed5b18fe4f273262db4aa9f5))

## [0.1.7](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.6...v0.1.7) (2022-02-03)

### Bug Fixes

* **version:** should update npm root lock file when lockfileVersion>=2 ([8bd41fc](https://github.com/ghiscoding/ws-conventional-version-roller/commit/8bd41fc76dea4e025b89380a5ef98c327f23368e))

## [0.1.4](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.3...v0.1.4) (2022-02-01)

**Note:** Version bump only for package @ws-conventional-version-roller/version

## [0.1.3](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.2...v0.1.3) (2022-01-30)

### Bug Fixes

* **changelog:** add missing options for changelog header msg ([506505e](https://github.com/ghiscoding/ws-conventional-version-roller/commit/506505ed330869c1792d2a4f9cbf345f4aa9731c))

## [0.1.2](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.1...v0.1.2) (2022-01-30)

### Bug Fixes

* **publish:** add missing `publishConfig` to each package ([9924956](https://github.com/ghiscoding/ws-conventional-version-roller/commit/9924956f914361734d89a50f085151564ed33c02))

## [0.1.1](https://github.com/ghiscoding/ws-conventional-version-roller/compare/v0.1.0...v0.1.1) (2022-01-30)

**Note:** Version bump only for package @ws-conventional-version-roller/version

# 0.1.0 (2022-01-30)

### Features

* **build:** initial commit with publish & version roller ([37e32c0](https://github.com/ghiscoding/ws-conventional-version-roller/commit/37e32c0af59b01d2516a8ee89828bd35ad4054cb))
