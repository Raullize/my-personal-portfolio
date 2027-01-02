# Observability

## Current state

The portfolio is a static/client-heavy Next.js app with one server route, so
there is no dedicated observability stack.

- Runtime issues surface in the browser console during development and in the
  Next.js server logs in production.
- The GitHub contributions section has explicit `loading`, `ready` and `error`
  states; the error state shows a message and a link to the GitHub profile.
- The API route returns HTTP 502 with `{ "error": "unavailable" }` when both
  public data sources fail.
- There is no analytics, session replay, error reporting SDK or uptime monitor.

## Quality signals

- `pnpm lint` runs Next.js ESLint rules.
- `pnpm build` validates compilation, route generation and production output.
- `pnpm verify` runs lint followed by build.
- Manual checks cover language switching, section anchors, project galleries,
  CV downloads, contributions loading/fallback and scroll controls.

## Rules

- Never log secrets, tokens or personal data from server routes.
- Keep user-visible error states clear and non-blocking; do not leave sections
  blank when external data fails.
- Use only public data in the contributions API route and preserve cache
  headers to avoid hammering upstream services.

## Known gaps

- No error boundary or client error reporting.
- No web-vitals / performance monitoring, analytics or uptime checks.
- No CI diagnostics or preview deployment checks.
- No automated checks for broken links or missing translation keys.
