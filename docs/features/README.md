# Feature artifacts

Each feature gets one folder named after its kebab-case slug:

```text
docs/features/<slug>/
  spec.md       # problem, scope, acceptance criteria, mode, risks
  plan.md       # approach, steps, files, tests, rollback
  delivery.md   # validation commands, evidence, gaps, manual checks
```

## Rules

- Create `spec.md` before `plan.md`; create `plan.md` before implementation.
- Record the mode in `spec.md` frontmatter: `guided` (default), `auto` or
  `auto-commit` (opt-in only).
- Work happens on `feature/<slug>` created from `develop`.
- Record real validation evidence in `delivery.md`; never claim checks that were
  not run.
- Do not commit, push, tag, merge or release without the required human
  authorization (or an explicit `auto-commit` mode for the branch commit).

See [`AGENTS.md`](../../AGENTS.md) and
[`.agents/rules/feature-workflow/RULE.md`](../../.agents/rules/feature-workflow/RULE.md)
for the binding workflow. Start the next feature from
[`docs/backlog.md`](../backlog.md) with the `spec` prompt.
