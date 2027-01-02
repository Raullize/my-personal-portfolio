# Scripts

Reproducible local commands for the portfolio. `package.json` remains the source
of truth for package scripts; this folder holds the check wrapper.

| Command | What it runs |
|---|---|
| `pnpm verify` | `node scripts/verify.mjs`, which runs `pnpm lint`, `pnpm typecheck` then `pnpm build` |

Other real commands are declared in `package.json`:

- `pnpm dev`
- `pnpm build`
- `pnpm start`
- `pnpm lint`
- `pnpm typecheck`

The same pnpm commands work on Windows PowerShell and Git Bash. See
[`docs/technical/testing.md`](../docs/technical/testing.md) for validation
expectations.
