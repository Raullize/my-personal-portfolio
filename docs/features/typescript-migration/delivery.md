---
feature: typescript-migration
mode: auto
status: delivered-pending-validation
---

# Delivery - TypeScript migration

## Summary

Migrated all application source under `src/` from `.js`/`.jsx` to `.ts`/`.tsx`.
Added TypeScript 6 + React/Node type packages, replaced `jsconfig.json` with
`tsconfig.json`, added `pnpm typecheck`, extended `scripts/verify.mjs` to run
lint + typecheck + build, and updated Tailwind's content globs to include
`.ts`/`.tsx` so existing styles keep compiling. No behavior, copy, layout,
project data or visual interaction logic was intentionally changed.

## Validation evidence

Commands run from repository root:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm verify
```

Result: **pass**.
- `pnpm lint`: passed with one pre-existing warning in `Folder.tsx` about
  `<img>` usage (unchanged behavior; Next image optimization follow-up).
- `pnpm typecheck`: passed with `tsc --noEmit` and zero errors.
- `pnpm build`: compiled successfully, generated static routes `/` and
  `/_not-found`, dynamic route `/api/github-contributions`.
- `pnpm verify`: passed (runs lint -> typecheck -> build).
- `src/` check: no `.js` or `.jsx` files remain; only `.ts`, `.tsx`, `.json`
  and `.css` are present.
- `jsconfig.json` removed; `tsconfig.json` present with `@/*` alias and Next
  plugin; Tailwind content globs now include `.ts`/`.tsx`.

## Tests added or changed

- Added `typecheck` script and included it in the verify wrapper.
- No unit/component/e2e tests were added because the repository still has no
  test runner (queued as `test-harness` in `docs/backlog.md`).
- Headless Edge smoke test was attempted against the running app, but the
  animated/WebGL page kept the headless process from completing within the
  command timeout; no runtime failure was reported by build/lint/typecheck.

## Known gaps and risks

- `tsconfig.json` currently uses `strict: false`. Enabling strict checks
  for the whole project still reports 69 diagnostics outside the visual
  components; tightening the remaining modules is queued as
  `typescript-strict-mode` in the backlog.
- Manual browser verification is still recommended for the animated folder,
  project galleries, language toggle, hero scroll cue, back-to-top progress,
  CV downloads and GitHub contributions error/fallback state.

## Post-commit follow-up: typed visual effect internals

The typed React Bits registry variants (`reactbits.dev/r/<Component>-TS-TW.json`)
show the pattern used for the internally typed versions: exported props
interfaces and string-literal unions, local Settings/state/helper types, typed
DOM/Canvas/WebGL refs and contexts, typed event handlers, and a generic `as`
prop for `StarBorder`. Those patterns were applied to the six local effect
components without replacing their older implementations or changing their
runtime behavior:

- `Folder.tsx`: geometry, matrix, WebGL program/target, renderer, scene, spring,
  item/drag/engine state and engine interfaces; typed refs and pointer/keyboard
  handlers.
- `GradientASCII.tsx`: exported props/shape/click-effect types, WebGL
  program/target/atlas helpers, point/trail/click arrays and pointer handlers.
- `ShinyText.tsx`: exported props, settings/state types, color/gradient helpers
  and pointer handlers.
- `StarBorder.tsx`: exported theme/hover/props types with generic `as`, palette,
  shape/segment/point/pulse/mote/settings types and canvas helpers.
- `SpotlightCard.tsx`: exported shape/props types, palette/settings types,
  focus/event types and CSS custom-property style typing for consumers.
- `ClickSpark.tsx`: exported easing/props types, spark state type and typed
  refs/events.

Verification for this follow-up:

- Explicit `any` occurrences in the six files: 0.
- `@ts-nocheck` / `@ts-ignore` / `@ts-expect-error` in the six files: 0.
- Targeted strict check (`pnpm exec tsc --noEmit --strict`, filtered to the six
  files): 0 diagnostics. The full strict check still has 69 diagnostics in
  other modules, tracked by `typescript-strict-mode`.
- `pnpm exec tsc --noEmit --noImplicitAny`, filtered to the six files: 0
  diagnostics (64 remain in other modules).
- `pnpm verify` after the follow-up: passed (lint with the pre-existing
  `Folder.tsx` `<img>` warning, typecheck with zero errors, production build
  successful).

## What the human should manually verify

1. `pnpm dev` loads the portfolio and all sections render like before (hero,
   about, AI workflow, experience, education, projects, contributions, contact).
2. Language toggle switches pt-BR/en-US and persists after reload.
3. Hero scroll cue moves to About in both languages.
4. Back-to-top appears after scrolling, shows accurate progress and returns to
   the top smoothly.
5. Project galleries, CV downloads, GitHub contributions route and LinkedIn
   posts still work.
6. If everything looks right, authorize commit on
   `feature/typescript-migration`.
