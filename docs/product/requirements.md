# Requirements

## Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The site renders a responsive, animated dark portfolio with sections for hero, about, AI workflow, experience, education, projects, GitHub/LinkedIn activity and contact. |
| FR-02 | The interface supports Portuguese (`pt-BR`) and English (`en-US`), defaults to `pt-BR`, persists the selected language in `localStorage` and updates all visible copy. |
| FR-03 | The hero scroll indicator moves to the About section in the active language. |
| FR-04 | The AI workflow section presents the delivery workflow (AGENTS.md, skill, spec, plan, execution/validation evidence, human review and commit) in both languages. |
| FR-05 | Experience and education sections present roles, companies, periods, responsibilities, institutions and certification status. |
| FR-06 | Projects render cards with local images, descriptions, optional live site links and repository links; the application project gallery includes DeepFocus. |
| FR-07 | CV buttons download the static Portuguese and English PDFs from `public/`. |
| FR-08 | GitHub contributions are loaded from `/api/github-contributions`, shown as totals, streaks, daily grid and monthly bars, and degrade to a clear error state when unavailable. |
| FR-09 | Curated LinkedIn posts render with title, excerpt, date, tag and profile link. |
| FR-10 | `portfolioConfig.openToWork` toggles the final contact section between an open-to-work message and contact options only. |
| FR-11 | A back-to-top control appears after 300 px of scroll, shows accurate scroll progress and returns smoothly to the top. |
| FR-12 | The page respects `prefers-reduced-motion` for animated scroll and reveals where applicable. |

## Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-01 | Static-first Next.js App Router app; no database, user accounts or private API keys required. |
| NFR-02 | Only public professional information is published; private career context stays outside this repository. |
| NFR-03 | `pnpm lint` and `pnpm build` pass before delivery; `pnpm verify` runs both. |
| NFR-04 | Layout works on mobile, tablet and desktop; interactive controls remain keyboard reachable. |
| NFR-05 | The site keeps a custom dark blue/cyan visual identity; avoid generic AI-looking UI and copy. |
| NFR-06 | External links use safe rel attributes where they open new tabs. |
| NFR-07 | The repository stays deployable from a clean `main` with explicit human authorization. |

## Constraints and known gaps

- The codebase uses TypeScript/TSX with `tsconfig.json`; strict mode is not
  enabled yet and is queued as a follow-up.
- No automated test runner is configured; validation relies on lint, typecheck,
  build and manual browser checks.
- No CI/CD workflow is configured in the repository.
- CV PDFs have no automated generation pipeline in the repository after the old
  HTML sources were removed.
- No structured data/analytics or error reporting is configured.
