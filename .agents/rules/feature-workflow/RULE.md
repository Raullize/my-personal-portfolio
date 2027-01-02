---
name: feature-workflow
description: Requires every feature to follow the spec -> plan -> execute -> validate -> commit flow, with human gates chosen by mode.
document_type: rule
severity: blocking
applies_when:
  - starting a feature
  - planning or executing work
  - validating or committing a feature
max_lines: 120
---

# Feature Workflow

## Intent

Every feature moves through explicit artifacts and gates. The agent does not
invent the process, skip a phase or commit on its own.

## Obligations

1. **Choose the mode at the start.** The `spec` prompt asks the human to choose
   `guided` or `auto` (or `auto-commit` only when explicitly requested) and
   records it in the spec frontmatter.
   - `guided` is the default: stop after the spec, after the plan, after
     validation and before committing.
   - `auto`: run spec -> plan -> execute -> validate without intermediate
     stops; stop for manual validation and commit authorization.
   - `auto-commit`: same as `auto`, plus commit on the feature branch at the
     end. Never default; push, tag, merge and release still require explicit
     authorization.
2. **Spec before plan.** No plan or implementation without
   `docs/features/<slug>/spec.md`. In `guided` mode, the spec must be approved
   before the plan.
3. **Plan before execute.** No implementation without
   `docs/features/<slug>/plan.md`. In `guided` mode, the plan must be approved
   before execution.
4. **One feature, one branch.** Execution happens on `feature/<slug>` created
   from `develop` (see `git-workflow`). Run the whole plan on that branch; do
   not create task branches or stop at every task.
5. **Validation before commit.** Run the project's real commands (see
   `.agents/prompts/tooling/PROMPT.md`), record evidence in
   `docs/features/<slug>/delivery.md` and wait for manual validation.
6. **Commit only with explicit human authorization.** Never commit, push, tag,
   merge or release automatically. `auto-commit` is the only exception, and
   only for the commit on the feature branch.
7. **No verbosity.** Do not narrate each step or ask for approval between steps
   of the same plan. Stop only at gates or when blocked by a real ambiguity or
   a scope change.
8. **Record assumptions.** In `auto` mode, reasonable assumptions are allowed
   but must be written in the spec/plan. Irreversible or high-risk decisions
   (security, data, architecture) stop and ask even in `auto`.

## Modes

| Mode | Spec | Plan | Execute | Validate | Commit |
|---|---|---|---|---|---|
| `guided` (default) | stop | stop | whole plan | stop | ask |
| `auto` | proceed | proceed | whole plan | stop | ask |
| `auto-commit` (opt-in) | proceed | proceed | whole plan | proceed | feature branch only |

## How to verify

- `docs/features/<slug>/spec.md` and `plan.md` exist before code changes.
- The branch is `feature/<slug>` based on `develop`.
- `delivery.md` contains the commands run and their evidence.
- A commit exists only after explicit human authorization (or `auto-commit`).
- No push, tag, merge or release happened without explicit authorization.

## Signs of violation

- Implementation started without a spec or plan.
- The agent stopped at every task or asked to continue between steps.
- A commit was created without the human saying to commit.
- Task branches or task-level commits were created without need.
- `auto` mode was used without recording the mode and assumptions.
