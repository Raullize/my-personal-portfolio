# Backlog

Ordered list of upcoming features. This file is a queue for `spec` work; it is
not an implementation plan. Each feature should get its own
`docs/features/<slug>/` folder and `feature/<slug>` branch when started.

| Order | Feature | Why it matters | Status |
|---|---|---|---|
| 1 | `test-harness` - add an automated test runner and baseline tests | The workflow requires test-first behavior, but the repo has no test runner; start with i18n resolution, portfolio config, GitHub contributions route logic and key component behavior. | queued |
| 2 | `ci-workflow` - add a CI pipeline using pnpm lockfile and `pnpm verify` | Make lint and build reproducible on every branch/PR; keep deploy and release manually authorized. | queued |
| 3 | `typescript-migration` - migrate the codebase incrementally to TypeScript | Reduce runtime bugs and improve editor feedback; source is now TS/TSX with `pnpm typecheck`. | done |
| 4 | `typescript-strict-mode` - tighten TypeScript strict checks in stages | Enable strict checks in the remaining modules (69 strict diagnostics outside the visual effects, which are already strict-clean); add the flags incrementally after fixing those files. | queued |
| 4 | `cv-generation-workflow` - define how CV PDFs are generated and reviewed | The old HTML sources were removed and CVs are now static PDFs; document or rebuild a reproducible generation flow so the Portuguese and English CVs stay aligned with the portfolio. | queued |
| 5 | `interactive-slideshow` - implement the preferred hero/slideshow direction | From `docs/ideias-portfolio-interativo.md`: start from the hero and move section by section with keyboard, swipe, progress indicator and reduced-motion support. | queued |
| 6 | `accessibility-audit` - audit keyboard, focus, contrast, alt text and reduced motion | The site is animation-heavy and interactive; verify screen-reader labels, focus order, reduced-motion behavior and image alt text. | queued |
| 7 | `performance-audit` - measure and improve Core Web Vitals | Canvas/WebGL visuals, large images and animations can affect mobile load and interaction; add budgets, lazy loading and measurement. | queued |
| 8 | `ai-workflow-refinement` - keep the AI workflow section aligned with the latest practice | Ensure the folder cards and copy reflect the current AGENTS.md, skills, spec, plan, delivery evidence and commit workflow after process changes. | queued |

## Notes

- The jsconfig cleanup, TypeScript migration and `pnpm verify` script were
  delivered as tooling changes.
- Item 1 comes first so later behavior changes can follow the test-first gate
  required by `.agents/rules/tdd-bdd-before-implementation/RULE.md`.
- TypeScript migration is recommended as an incremental feature, not mixed with
  unrelated visual/content changes.
- Do not implement items directly from this list without running the `spec`
  prompt and recording the chosen mode.
