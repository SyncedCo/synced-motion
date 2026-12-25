# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Versioning policy

- **Recipe IDs are public API.** Removing or renaming one is a major change.
- **Recipe behaviour** carries its own `version` field in the manifest. A
  visual change to an existing recipe is a minor bump; a change to its root
  selector, required slots or parameter bounds is a major one.
- **The attribute prefix is `data-motion-`.** Renaming it is a major change.
- **Bundle budgets** in `scripts/check-size.mjs` are part of the contract. They
  are raised deliberately, never quietly.

## [0.3.1](https://github.com/SyncedCo/synced-motion/compare/v0.3.0...v0.3.1) (2026-12-25)


### Bug Fixes

* improve gallery feedback and public discovery ([2c45138](https://github.com/SyncedCo/synced-motion/commit/2c45138e92137b7085c463576bd995e701e9fb00))

## [0.3.0](https://github.com/SyncedCo/synced-motion/compare/v0.2.0...v0.3.0) (2026-12-19)


### Features

* add ten illustrated scenes and interface feedback recipes for Motion Studio ([#2](https://github.com/SyncedCo/synced-motion/issues/2)) ([faac7c7](https://github.com/SyncedCo/synced-motion/commit/faac7c7806a3a627cb87ea7aba2f7c9a6d48ccc8))


### Bug Fixes

* preserve menu focus and dismissal with reduced motion ([faac7c7](https://github.com/SyncedCo/synced-motion/commit/faac7c7806a3a627cb87ea7aba2f7c9a6d48ccc8))

## [0.2.0](https://github.com/SyncedCo/synced-motion/compare/v0.1.0...v0.2.0) (2026-09-25)


### Features

* ship an agent skill and install it per agent target ([48a5fcf](https://github.com/SyncedCo/synced-motion/commit/48a5fcf221ca8eb411c57f72db9ae54453da12ac))


### Bug Fixes

* **site:** publish every page and use relative links on GitHub Pages ([c1151ba](https://github.com/SyncedCo/synced-motion/commit/c1151bab0f15edc63397267059dee697e438d28d))

## [0.1.0] - 2026-09-25

Initial release: the recipe schema, compiler, registry and runtime; sixty
recipes across twelve families; the CLI and local MCP server; React, Vue,
Svelte, Astro and WordPress adapters; and the recipe gallery.

The notes below record what changed during pre-release hardening.

### Removed — breaking

- **The `data-sf-*` attribute vocabulary is gone.** Every authoring attribute
  is now `data-motion-*`, with no alias layer and no compatibility shim.
  Runtime state attributes are `data-motion-runtime`, `data-motion-reduced`,
  `data-motion-scroll-locked` and `data-motion-recipe`; custom events are
  `motion:*`; the package's own custom properties are `--motion-*`. Synced
  Flow's `--sf-colour-*`, `--sf-space-*` and `data-sf-theme` are untouched.

  To migrate, rename `data-sf-` to `data-motion-` in your markup. There is no
  deprecation period because the package has not been published.

- `normalizeMotionAliases`, `canonicalSelector`, `CANONICAL_ATTRIBUTE_PREFIX`
  and `LEGACY_ATTRIBUTE_PREFIX` are removed, along with the CLI's
  `--legacy-prefix` flag. Dropping the alias pass also removes a full-tree
  attribute walk from every mount.

### Added

- `@syncedco/motion/recipes` exports all sixty recipes individually, so a page
  can bundle only the ones it uses.
- `@syncedco/motion/full` registers every optional GSAP plugin in one import,
  preserving the previous batteries-included behaviour.
- `@syncedco/motion/plugins` exposes the optional plugin set for selective use.
- `data-motion-*` is the attribute vocabulary throughout. The runtime marks
  state with `data-motion-runtime`, `data-motion-reduced`,
  `data-motion-scroll-locked` and `data-motion-recipe`, and the package's own
  custom properties are `--motion-*`.
- `synced-motion add <id...>` prints ready-to-paste markup with every required
  slot, and warns when a recipe needs an optional plugin.
- `synced-motion --version` and per-command `--help`.
- Playwright browser tests covering one recipe per family: clean mount,
  perceivable content, teardown and reduced motion, plus menu focus behaviour.
- `npm run size:check` enforces per-scenario gzip budgets against the built
  package as a consumer installs it.
- `docs/RECIPE-REFERENCE.md`, generated from the registry and verified in CI.
- `docs/API.md` documenting the JavaScript surface: options, the runtime,
  registries, `inspect()` diagnostics, the `setup` context and exported types.
- `docs/PERFORMANCE.md` covering entry points, per-recipe imports, optional
  plugins, budgets and runtime cost.
- `CONTRIBUTING.md` and a `docs/README.md` index.
- Continuous integration across Node 20, 22 and 24, a browser-test job, a
  tag-driven publish workflow and a GitHub Pages build for the gallery.

### Changed

- **Authoring metadata no longer reaches the browser.** Recipes are split into
  lean runtime specs and separate authoring metadata; prose, preview data and
  fixture markup stay in the tooling path.
- **Optional GSAP plugins are opt-in.** The core imports gsap and ScrollTrigger
  only. The forty-three recipes needing nothing else are unaffected; the other
  seventeen are skipped with an actionable diagnostic until their plugin is
  supplied.
- `createMotionRegistry` and `validateMotionRecipe` accept a `mode` option. The
  default (`complete`) is unchanged.
- The menu moves focus when its entrance completes rather than on a fixed
  timer.

### Fixed

- The menu no longer fails to move focus into its panel. Focus was being set
  180 ms after opening, while the items were still `visibility: hidden` from
  their entrance tween, so the call silently did nothing.
- Destroying the runtime no longer leaves an expanded menu panel visible; the
  authored `hidden`, `aria-hidden` and `aria-expanded` state is restored.
- The menu closes on an outside click, and only returns focus to its trigger
  when focus was inside the panel.
- A font-loading or window `load` event resolving after `destroy()` no longer
  refreshes a torn-down runtime.
- Thirteen exports (`createMenus`, `createReveals`, `createSplitText` and
  others) shipped without type declarations. Declaration coverage is now
  verified against the real runtime exports of every entry point.
- The MCP server reports the real package version instead of a hard-coded one.

### Payload

| Scenario | Before | After |
| --- | --- | --- |
| Three recipes | 16.2 kB gzip | 5.8 kB gzip |
| All sixty recipes | 25.4 kB gzip | 16.9 kB gzip |
| GSAP plugins forced on consumers | 6 | 1 (ScrollTrigger) |
