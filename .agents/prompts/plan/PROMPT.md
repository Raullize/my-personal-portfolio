---
name: plan
description: Turns an approved spec into a compact execution plan and stops for approval in guided mode.
document_type: reusable_prompt
applies_when:
  - a spec is approved or the feature is in auto mode
max_lines: 80
---

# Feature Plan

Read `docs/features/<slug>/spec.md` and the mode recorded there.

## Write `docs/features/<slug>/plan.md`

Keep it compact, a checklist rather than an essay:

- **Approach** — the chosen solution in a few lines, with alternatives rejected.
- **Steps** — ordered items. Each item says what changes and how it will be
  verified. Do not create task branches or one commit per item.
- **Files** — the main files to change.
- **Tests** — the test strategy, including regression and edge cases.
- **Risks and rollback** — what can go wrong and how to revert.

Tasks are checklist items inside `plan.md`. Create `tasks.md` only when the
human asks or when the plan genuinely needs a separate file.

## Gate

- `guided`: present the plan and **stop** until the human approves. Do not
  change code before approval.
- `auto` / `auto-commit`: continue to the `execute` prompt.
- If the plan changes the scope of the spec, go back to the `spec` prompt and
  wait for approval in `guided` mode.
