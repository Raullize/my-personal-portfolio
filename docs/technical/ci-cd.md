# CI/CD and publishing

## Current state

- No CI workflow file is committed in the repository.
- No deployment configuration is committed in the repository; the site is built
  with Next.js and has historically been deployed on Vercel.
- Local validation uses `pnpm lint`, `pnpm build` and `pnpm verify`.
- `pnpm-lock.yaml` is committed for reproducible installs.

## Intended gates for a future pipeline

When CI is added, it should use the repository's real commands:

1. Checkout the branch.
2. Install Node.js 20+ and pnpm 10.
3. Run `pnpm install --frozen-lockfile`.
4. Run `pnpm verify` (lint + build).
5. Run automated tests once a test runner is added.
6. Optionally run a preview deploy and link checks.

CI must not push, tag, deploy or release without explicit human authorization
and must not contain secrets.

## Publishing guardrails

- Publish public professional content only; never add private career notes or
  internal company/customer details.
- Verify CV PDFs and project images before publishing.
- Keep `main` as the release state and require explicit human approval for
  merges, tags and production deploys.
- Revisit security headers and caching if a custom domain or edge configuration
  is added.

## Costs and operations

- The app uses static/client rendering plus one optional server route for GitHub
  contributions; hosting cost is expected to stay within free/static tiers.
- No database, queue, cron job or paid third-party service is required.

## Known gaps

- No workflow file (for example `.github/workflows/`) exists.
- No documented release/tag process is exercised yet.
- No preview deployment or rollback procedure is documented here.
