# Security and privacy

## Current posture

- **Public professional content only:** the site shows public career,
  education, project and contact information. Private notes, goals and company
  context live in the separate private career-notes repository, not here.
- **No secrets in the client:** no API keys, tokens, database credentials or
  private environment variables are required. `.env*` files are gitignored.
- **Server-side external fetches only:** `src/app/api/github-contributions/route.ts`
  fetches public GitHub endpoints from the server route; the browser does not
  call those endpoints directly.
- **External links:** project, social and profile links open external pages with
  `target="_blank"` and `rel="noopener noreferrer"` in the updated components;
  keep this pattern for new links.
- **CVs:** `public/cv-raul-pt-br.pdf` and `public/cv-raul-en.pdf` are public
  assets. Only include information that is safe to share publicly.
- **Dependencies:** locked by `pnpm-lock.yaml`. Review new packages before
  adding them.

## Rules

- Never commit tokens, credentials, connection strings or private company /
  customer data.
- Do not expose private career notes, personal goals or internal project
  details in UI copy, screenshots, CVs or metadata.
- Keep server routes limited to public data and validate/guard inputs if any
  route starts accepting parameters.
- Do not add remote analytics, trackers or third-party embeds without an
  explicit decision and privacy review.
- Use `rel="noopener noreferrer"` on external links opened in a new tab.

## Known gaps

- No automated secret scan or dependency vulnerability audit runs in CI.
- No Content Security Policy or custom security headers are configured in
  `next.config.mjs` yet.
- The GitHub contributions fallback depends on a public third-party API; review
  availability and data handling before relying on it long term.
- No privacy policy page is needed for the current static portfolio, but
  revisit if analytics or contact form storage is added.
