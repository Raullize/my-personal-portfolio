# Architecture

## Overview

Personal Portfolio is a Next.js 15 App Router application written in TypeScript
(TSX) and rendered mostly on the client. `src/app/page.tsx` composes the page
sections in order, while shared UI effects and visual components live under
`src/components/ui/`. A single server route provides cached public GitHub
contribution data.

```text
src/app/layout.tsx
  └─ LanguageProvider
       └─ ClientRootWrapper (loading screen, click sparks, reduced motion)
            └─ src/app/page.tsx
                 ├─ SmoothScroll + ScrollToTop
                 ├─ Header (hero, language toggle, scroll cue)
                 ├─ About (profile + tech logo loops)
                 ├─ AIWorkflow (interactive workflow folder)
                 ├─ Experience
                 ├─ Education
                 ├─ Projects (project cards + image galleries)
                 ├─ GitHubContributions (API data + LinkedIn posts)
                 ├─ Contact
                 └─ Footer
```

## Stack

| Concern | Choice |
|---|---|
| Runtime | Node.js 20+, pnpm 10 |
| Framework | Next.js 15 (App Router, 15.3.8) |
| UI | React 19, TypeScript/TSX |
| Styling | Tailwind CSS 3, `src/app/globals.css` |
| Animation | Framer Motion 12, custom canvas/WebGL components |
| Icons | Lucide React |
| i18n | Custom `LanguageProvider` + `useTranslation()` with `src/i18n/pt.json` and `en.json` |
| Data | No database; static config + one server route for public GitHub data |
| Path aliases | `tsconfig.json` with `@/*` -> `./src/*` |
| Type checking | TypeScript 6 (`pnpm typecheck`) |

`tsconfig.json` uses Next.js-compatible options (`jsx: preserve`,
`moduleResolution: bundler`, `resolveJsonModule`, `noEmit` and the Next plugin)
and excludes `node_modules`. The first migration uses `strict: false` with
typed public APIs and core modules; tightening strict mode is a follow-up.

## Content and configuration

- `src/config/portfolio.ts`: `openToWork`, `githubUsername`, `linkedinUrl` and
  `contributionMonths`.
- `src/config/linkedinPosts.ts`: curated LinkedIn posts shown in the activity
  section.
- `src/i18n/pt.json` and `src/i18n/en.json`: all UI copy.
- `src/components/Projects.tsx`: project card metadata, links and image lists.
- `public/`: favicon, icons, project images and downloadable CV PDFs.
- `docs/ideias-portfolio-interativo.md`: future interaction ideas, not
  implemented.

## Client state and storage

- `localStorage.language`: selected interface language (`pt-BR` or `en-US`).
- Project gallery state, folder interaction state, scroll state and loading
  state are local React state or DOM state.

## API route

`src/app/api/github-contributions/route.ts` is dynamic (`force-dynamic`). It:

1. fetches the public GitHub contributions HTML page for
   `portfolioConfig.githubUsername` with 6-hour revalidation;
2. falls back to `github-contributions-api.jogruber.de` if the HTML parse fails;
3. builds a date range aligned to weeks for the configured number of months;
4. returns totals, active days, longest streak, best month, daily cells and
   monthly aggregates with `Cache-Control` headers;
5. returns HTTP 502 `{ "error": "unavailable" }` when both sources fail.

## Boundaries

- `src/components/` contains page sections and shared UI components.
- `src/components/ui/` contains visual/effect primitives (folder, gradients,
  decrypted text, cards, scroll helpers).
- `src/hooks/` contains language context.
- `src/i18n/` contains translation JSON and the translation hook.
- `src/config/` contains editable site configuration.
- `src/app/api/` contains server-side route handlers only.
- `docs/`, `scripts/` and `.agents/` document and support the workflow; they are
  not part of the public bundle.

## Build and deployment shape

`pnpm dev` starts Next.js on `http://localhost:3000`; `pnpm build` produces the
production build and `pnpm start` serves it. The app can be deployed as a
static/Next host with the API route supported by the platform. No deployment
configuration is committed in this repository yet.
