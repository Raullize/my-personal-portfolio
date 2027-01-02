# Testing and validation

## Real commands

The repository's source of truth for commands is `package.json` and `scripts/`:

| Command | Purpose |
|---|---|
| `pnpm install` | Install dependencies from `pnpm-lock.yaml` |
| `pnpm dev` | Start Next.js dev server at `http://localhost:3000` |
| `pnpm lint` | Run Next.js ESLint rules |
| `pnpm typecheck` | Run TypeScript with `tsc --noEmit` |
| `pnpm build` | Create the production build |
| `pnpm start` | Serve the production build |
| `pnpm verify` | Run lint, typecheck and build through `scripts/verify.mjs` |

The README examples use `npx pnpm@10 <command>` for environments where pnpm is
not on PATH; once pnpm is available, the commands above are equivalent.

## Current automated coverage

- ESLint via `pnpm lint`.
- TypeScript checking via `pnpm typecheck`.
- Production compilation and route generation via `pnpm build`.
- No unit, component or end-to-end test runner is configured yet.

## Manual validation checklist

For changes affecting the UI or content, verify in the browser:

1. Loading screen finishes and the page renders without console errors.
2. Hero, About, AI workflow folder, Experience, Education, Projects, Building in
   public, Contact and Footer sections render correctly.
3. Language toggle switches all copy between pt-BR and en-US and persists after
   reload.
4. The hero scroll cue moves to the About section in both languages.
5. Project galleries open, navigate images and close as expected.
6. Both CV buttons download the current Portuguese and English PDFs.
7. GitHub contributions load; simulate/inspect the error state if the API fails.
8. Back-to-top appears after scrolling, reflects scroll progress accurately and
   returns to the top smoothly.
9. Mobile/tablet layout and reduced-motion behavior remain usable.

## Test-first rule

When a test harness exists, behavior changes require a failing test before the
implementation. The backlog includes a `test-harness` item; until then, record
the exact commands and manual checks performed in
`docs/features/<slug>/delivery.md`.

## Known gaps

- No test runner or automated tests.
- No visual regression or accessibility audit tooling.
- No automated CV content check (only manual PDF verification).
- No CI workflow.
