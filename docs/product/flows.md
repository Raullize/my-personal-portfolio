# Flows

## Visitor journey

1. **Loading screen** runs while the client hydrates and then reveals the page.
2. **Hero** shows job title, name, tagline, animated binary/horizon background
   and the language toggle.
3. **About** introduces the professional profile and shows the tech stack rows.
4. **AI workflow** opens an interactive folder with the artifacts used to build
   the site with AI: `AGENTS.md`, skills, spec, plan, delivery evidence and
   commit/review.
5. **Experience** lists companies, roles, periods, responsibilities and stacks.
6. **Education** lists degrees, institutions and certification status.
7. **Projects** shows project cards with image galleries, descriptions, repo and
   demo links when available (the application keeps DeepFocus in this list).
8. **Building in public** shows GitHub contributions (fetched from the public
   endpoint) and curated LinkedIn posts.
9. **Contact** shows either contact options only or an open-to-work message,
   controlled by `portfolioConfig.openToWork`.
10. **Footer** closes the page with navigation and credits.

## Language flow

- `LanguageProvider` defaults to `pt-BR` and reads `localStorage.language`.
- The header toggle switches between `pt-BR` and `en-US` and persists the
  choice back to `localStorage`.
- All user-facing strings come from `src/i18n/pt.json` and
  `src/i18n/en.json` through `useTranslation()`.
- Section ids are derived from translated labels (`t('about').toLowerCase()`);
  anchors such as the hero scroll arrow use the same translated value.

## Projects and CVs

- Project data is defined in `src/components/Projects.jsx`, with title and
  description keys resolved from i18n and images from `public/projects/`.
- CV download buttons link directly to `public/cv-raul-pt-br.pdf` and
  `public/cv-raul-en.pdf`.
- CV PDFs are static assets; when updating them, verify both languages and
  check that they match the public portfolio content.

## GitHub contributions and LinkedIn

- The client calls `/api/github-contributions`.
- The route fetches the public GitHub contributions page with a 6-hour
  revalidation window; if that fails, it uses a public fallback API.
- The route builds a range of 1–12 months (configured by
  `portfolioConfig.contributionMonths`) and returns totals, streaks, daily cells
  and monthly aggregates with HTTP cache headers.
- If both sources fail, the UI shows an error state with a link to the GitHub
  profile.
- LinkedIn posts are curated in `src/config/linkedinPosts.js`.

## Interactive ideas (not implemented)

`docs/ideias-portfolio-interativo.md` records the evaluated co-op mode, pause
menu and the preferred slideshow direction. Those flows are reference material
until a spec is written.
