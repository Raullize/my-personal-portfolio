---
feature: typescript-migration
mode: auto
status: draft
---

# TypeScript migration

## Problem

The portfolio is written in JavaScript/JSX with `jsconfig.json` path aliases.
Editors cannot catch prop, state, event, API payload or translation-key mistakes
before runtime, and the codebase cannot benefit from Next.js/React TypeScript
types. The goal is to migrate the application source to TypeScript without
changing any visible behavior, content, layout or interaction.

## Scope

- Add the TypeScript toolchain (`typescript`, React/Node type packages) and a
  `tsconfig.json` compatible with Next.js 15 and the existing `@/*` alias.
- Convert all source files under `src/` from `.js`/`.jsx` to `.ts`/`.tsx`.
- Add explicit types for React props/state, events, refs, API payloads,
  translation keys, config and portfolio data.
- Keep `src/i18n/*.json`, `public/`, CSS, `next.config.mjs`, Tailwind/PostCSS
  config and content unchanged unless required for type imports.
- Update `scripts/verify.mjs` / package scripts to include typechecking if
  appropriate, and update docs/README references from JS/jsconfig to TS.
- Preserve runtime behavior: page sections, language toggle, scroll cue,
  back-to-top, folder interaction, project galleries, contributions API and
  error states, CV links and visuals.

## Out of scope

- Redesigning UI, changing copy/translations, changing project content or CVs.
- Adding tests, CI, analytics, new features or new UI behavior.
- Upgrading React/Next.js/Framer Motion/Lucide versions.
- Converting `next.config.mjs`, Tailwind/PostCSS config (keep JavaScript config
  files unless Next requires otherwise).
- Committing changes (validation stops before commit in this run).

## Acceptance criteria

- Every file under `src/` uses `.ts` or `.tsx`; no `.js`/`.jsx` remains in `src`.
- `tsconfig.json` provides TypeScript checking and the `@/*` path alias;
  `jsconfig.json` is removed.
- `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm verify` pass with the
  TypeScript code.
- No runtime behavior changes: sections, language switching, anchor scroll,
  back-to-top, projects, contributions API/error state, CV links and visuals
  remain identical.
- No `@ts-nocheck` / unchecked silence across complex components unless a
  specific, documented limitation is unavoidable.

## Assumptions and open questions

- Mode is `auto`: proceed through spec, plan, execute and validate, then stop
  before commit for human validation.
- Use TypeScript with pragmatic explicit types instead of rewriting imperative
  WebGL/canvas logic; the initial migration keeps `strict: false` and leaves
  strict-mode tightening as a follow-up backlog item.
- Keep Next.js App Router conventions (`.tsx` for components, `.ts` for
  non-JSX modules, `route.ts` for API route).
- No automated test runner exists; use lint, typecheck, production build and a
  headless browser smoke check as evidence.

## Risks

- Large imperative canvas/WebGL components (`Folder`, `GradientASCII`,
  `StarBorder`) may need careful DOM/WebGL typing; avoid refactoring logic.
- Next.js/React 19 types can reject previously implicit dynamic props; resolve
  with accurate types, not runtime changes.
- Renaming files can break imports if aliases or relative paths are missed;
  run typecheck/build and smoke test after conversion.
