---
name: spec
description: Turns a feature request into a concise spec, chooses the workflow mode and stops for approval in guided mode.
document_type: reusable_prompt
applies_when:
  - starting a new feature
  - receiving a feature request
max_lines: 90
---

# Feature Spec

## Before writing

1. Ask the human which mode to use for this feature (unless it was given):
   - `guided` (default) — approve spec, plan, manual validation and commit.
   - `auto` — run spec -> plan -> execute -> validate and stop for manual
     validation before commit.
   - `auto-commit` — only when the human explicitly asks for it. Never default.
2. Derive a kebab-case `<slug>` from the request. If
   `docs/features/<slug>/` already exists, read it and continue from there
   instead of overwriting.
3. Explore only the code needed to understand the request. Do not implement.

## Write `docs/features/<slug>/spec.md`

Keep it to about one page:

- frontmatter: `feature: <slug>`, `mode: guided|auto|auto-commit`,
  `status: draft`
- **Problem** — what changes and why, in plain words.
- **Scope** — what is included.
- **Out of scope** — what must not be touched.
- **Acceptance criteria** — verifiable bullets.
- **Assumptions and open questions** — anything uncertain. In `auto` mode,
  state the assumptions you will proceed with.
- **Risks** — security, data, compatibility or migration concerns.

## Gate

- `guided`: present a short summary and **stop**. Do not create a plan or code
  until the human approves.
- `auto` / `auto-commit`: continue to the `plan` prompt.
- If there is a blocking ambiguity or an irreversible/high-risk decision, stop
  and ask even in `auto` mode.

## Rules

- Do not invent requirements or claims.
- Do not create a separate `tasks.md`; the plan holds the steps.
- Do not narrate every file you read.
