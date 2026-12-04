# Changelog

## [2.0.0](https://github.com/deadrat-in/CVnt/compare/v1.0.0...v2.0.0) (2026-12-04)


### ⚠ BREAKING CHANGES

* **deps:** require Node.js 24+
* **deps:** require Node.js ^20.12 or 21.7+
* **pdf:** `export` is not an alias for the default `render` command anymore
* **deps:** require Node.js 20+
* **esm:** require Node.js 14.16+
* **theme:** remove theme auto-load ([#4](https://github.com/deadrat-in/CVnt/issues/4))

### Features

* add README name rotation workflow, --about flag, and @deadrat/cvnt scope ([50b644f](https://github.com/deadrat-in/CVnt/commit/50b644f1bd72e64b959e6ae3f9dd5e16e0aabf20))
* add README name rotation workflow, --about flag, and @deadrat/cvnt scope ([434c53e](https://github.com/deadrat-in/CVnt/commit/434c53edd559f5dba1fbd8362b0928de28df0b04))
* add release-please npm publishing and polish README ([3c437f9](https://github.com/deadrat-in/CVnt/commit/3c437f92f191256828fdf913110824897d923fc4))
* add release-please npm publishing and polish README ([a315bc2](https://github.com/deadrat-in/CVnt/commit/a315bc255181423ad8acdad9fe9445976da93634))
* **cli:** support reading resume from stdin ([1be15dd](https://github.com/deadrat-in/CVnt/commit/1be15dd0ac20fc52e4a256e7d44cf2c0efbb259c))
* **esm:** migrate to pure ESM ([#5](https://github.com/deadrat-in/CVnt/issues/5)) ([42a1a68](https://github.com/deadrat-in/CVnt/commit/42a1a689e2d8873d153a69eac71b460bbad663a3))
* **pdf:** add `--puppeteer-arg` option to `export` command ([#21](https://github.com/deadrat-in/CVnt/issues/21)) ([6ad140e](https://github.com/deadrat-in/CVnt/commit/6ad140ec0fe6912fbd3b32491995e57760129f13))
* **pdf:** add PDF `export` command ([#20](https://github.com/deadrat-in/CVnt/issues/20)) ([b54cbf9](https://github.com/deadrat-in/CVnt/commit/b54cbf943fbfd7a349b91b30b6690ca0add6ed86))
* **pdf:** support Puppeteer 25 ([#26](https://github.com/deadrat-in/CVnt/issues/26)) ([34f6d40](https://github.com/deadrat-in/CVnt/commit/34f6d4037a24cd91fbe8628ea53a519caef9544c))
* rebrand to folio and add single-page PDF export by default ([fdc1da8](https://github.com/deadrat-in/CVnt/commit/fdc1da8be01ad09942da0e488593eb1d97aee82a))
* rebrand to folio and add single-page PDF export by default ([2bb32c5](https://github.com/deadrat-in/CVnt/commit/2bb32c5411e1c9729446d9061c12be084e89717a))
* rename package and CLI to cvnt ([e502b17](https://github.com/deadrat-in/CVnt/commit/e502b17490efc09728bd97b2a08d1347d3583743))
* rename package and CLI to cvnt ([7ac4d88](https://github.com/deadrat-in/CVnt/commit/7ac4d88a3c15c3599ff4335c3fadb9c4140133f4))
* **resume:** support JSON comments ([#18](https://github.com/deadrat-in/CVnt/issues/18)) ([b5b4e58](https://github.com/deadrat-in/CVnt/commit/b5b4e58e2f6c17161e4064c8e8b374173811b60c))
* **theme:** remove theme auto-load ([#4](https://github.com/deadrat-in/CVnt/issues/4)) ([5c33c67](https://github.com/deadrat-in/CVnt/commit/5c33c6766671b37c3a26743d195001462cd4a462))


### Bug Fixes

* address PR review findings on single-page PDF, docs, and tests ([7b0aa2a](https://github.com/deadrat-in/CVnt/commit/7b0aa2a007f00fb85321e45c19519093ca7b7ccc))
* **ci:** pin action SHAs, ignore install scripts, and guard manual publish ([b496019](https://github.com/deadrat-in/CVnt/commit/b4960199f660e8a54fcee51a26c275ca74194fe2))
* **deps:** update dependencies ([18d31f0](https://github.com/deadrat-in/CVnt/commit/18d31f04c52f02dd9518b5cf743b4f84e6d75075))
* **deps:** update dependencies ([84fd767](https://github.com/deadrat-in/CVnt/commit/84fd767374aecc625efaa5942b5b4d5fdf3936ee)), closes [#10](https://github.com/deadrat-in/CVnt/issues/10)
* **deps:** update dependencies ([81bb813](https://github.com/deadrat-in/CVnt/commit/81bb8133360027cf8bc0f2389b1c2338f6e7fbf5))
* **init:** create `require` to import JSON ([b1b361f](https://github.com/deadrat-in/CVnt/commit/b1b361fe29bb5973b5a78fb689272672f101e54e))
* match Prettier blank-line formatting in rotate-name.js ([7fd0748](https://github.com/deadrat-in/CVnt/commit/7fd07480226a51ebc3dc98decf357882c1784dc7))
* move puppeteer to dependencies for out-of-the-box PDF export ([2ce2624](https://github.com/deadrat-in/CVnt/commit/2ce2624be0767b073efe8c90c0315d19ad82a809))
* move puppeteer to dependencies for out-of-the-box PDF export ([718aa37](https://github.com/deadrat-in/CVnt/commit/718aa3749b13aaeb1a093a5f0e1ad4f976807fef))
* **theme:** properly ignore duplicate themes ([10f4c77](https://github.com/deadrat-in/CVnt/commit/10f4c77a140ef1f14d08e8636ceb384202179af1))
* **theme:** search themes in current working dir ([29eca25](https://github.com/deadrat-in/CVnt/commit/29eca25c067b6dc4ea82e598aa751a80c387d8bd))
* update README and examples to @deadrat/cvnt and deadrat-in/CVnt ([0534ea2](https://github.com/deadrat-in/CVnt/commit/0534ea204e44d0c2b5b877d5e94a4fd8b04c266a))
* use Prettier underscore italics in README rotation script ([4047931](https://github.com/deadrat-in/CVnt/commit/40479319efbb3d28e266724dcc574fbcc870670f))


### Performance Improvements

* **deps:** replace `yoctocolors` with `util.styleText` ([56df26e](https://github.com/deadrat-in/CVnt/commit/56df26ebd62f49b84047f940c5f4c5a4b9a1b152))
