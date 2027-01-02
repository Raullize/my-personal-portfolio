---
feature: typescript-migration
mode: auto
status: draft
---

# Plan - TypeScript migration

## Approach

Adopt TypeScript incrementally on a dedicated feature branch. Install the
TypeScript toolchain, replace `jsconfig.json` with `tsconfig.json` (initial
migration non-strict; strict mode queued as follow-up), convert files in
dependency order (config/hooks/i18n -> simple sections -> UI primitives ->
heavy canvas/WebGL components), then run lint, typecheck and build. Rejected
alternative: keeping `allowJs` and only renaming a few files, which would not
meet the goal of migrating the portfolio source.

## Steps

- [x] Baseline the current branch and validation state (`pnpm verify`, branch
  from `develop`).
- [x] Add `typescript`, `@types/react`, `@types/react-dom`, `@types/node`;
  create `tsconfig.json`, remove `jsconfig.json`; add `typecheck` script and
  include it in `scripts/verify.mjs`; extend Tailwind content globs to
  `.ts`/`.tsx`.
- [x] Convert `src/config/*`, `src/lib/*`, `src/hooks/*`, `src/i18n/*` to
  `.ts`/`.tsx` and add typed config/translation helpers (typed translation keys,
  LinkedIn post shape).
- [x] Convert `src/app/layout.tsx`, `page.tsx` and
  `src/app/api/github-contributions/route.ts`; type API payload/error response
  and metadata/viewport.
- [x] Convert simple section components (`Header`, `Footer`, `Contact`,
  `CVDownload`, `LanguageToggle`, `About`, `Experience`, `Education`,
  `Projects`, `AIWorkflow`, `GitHubContributions`) and shared UI components
  (`FadeIn`, `GradientText`, `DecryptedText`, `ShinyText`, `LogoLoop`,
  `ProjectCard`, `ExperienceCard`, `ClickSpark`, `LoadingScreen`, `ScrollToTop`,
  `SmoothScroll`, `ClientRootWrapper`).
- [x] Type the large imperative visual components (`Folder`, `GradientASCII`,
  `StarBorder`, `SpotlightCard`) with local types while preserving exact
  DOM/WebGL behavior.
- [x] Update README/docs references from `jsconfig`/JSX to TypeScript.
- [x] Run `pnpm typecheck`, `pnpm lint`, `pnpm build`, and `pnpm verify`.
  Headless browser smoke was attempted but the animated/WebGL page kept the
  headless process from completing; records are in `delivery.md`. Stop before
  commit.

## Files

- `package.json`, `pnpm-lock.yaml`, `tsconfig.json` (remove `jsconfig.json`)
- `scripts/verify.mjs`
- `src/config/*`, `src/lib/*`, `src/hooks/*`, `src/i18n/useTranslation.ts`
- `src/app/layout.tsx`, `src/app/page.tsx`,
  `src/app/api/github-contributions/route.ts`
- all `src/components/**/*.tsx` and `src/components/ui/**/*.tsx`
- `README.md`, `docs/technical/architecture.md`, `docs/technical/testing.md`,
  `docs/product/requirements.md` (tooling descriptions)

## Tests

- No automated test runner exists yet (queued in `docs/backlog.md`). Do not add
  one in this feature; keep the migration behavior-neutral.
- Validation:
  - `pnpm typecheck` (strict `tsc --noEmit`);
  - `pnpm lint` (Next ESLint);
  - `pnpm build` (Next production build);
  - `pnpm verify` (lint + typecheck + build);
  - headless Edge smoke test against production build: verify all main sections,
    language toggle, hero anchor, back-to-top visibility/progress, project
    section, contributions API fetch/error fallback and CV links render without
    runtime errors.
  - grep check: no `.js`/`.jsx` files under `src/` and no `@ts-nocheck`.
- Record exact outputs in `docs/features/typescript-migration/delivery.md`.

## Risks and rollback

- Heavy WebGL components can be typed conservatively; if a type is genuinely
  dynamic (WebGL shader data), use explicit `unknown`/typed local structures
  instead of `any` where practical, and document any unavoidable boundary.
- File renames can affect imports; run typecheck/build after each batch.
- Runtime behavior can regress if code is rewritten unnecessarily; keep edits
  type-only and compare smoke-test DOM/behavior.
- Rollback is reverting the feature branch changes; no data or persisted schema
  is changed (localStorage keys remain `language`).
