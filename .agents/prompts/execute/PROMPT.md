---
name: execute
description: Executes the approved plan end to end on a single feature branch without task-level stops.
document_type: reusable_prompt
applies_when:
  - the plan is approved or the feature is in auto mode
max_lines: 90
---

# Execute Plan

Read the spec, the plan and the mode.

## Branch

1. Ensure you are on `develop`. If `develop` does not exist, stop and ask.
2. Create or switch to `feature/<slug>` from `develop`. One branch per feature.
3. Never commit or work directly on `main` or `develop`.

## Execution

- Follow `plan.md` from start to finish on this single branch.
- Apply the rules: test-first when behavior is testable, no silent refactors,
  no hallucination, secrets never.
- Do not stop between steps or ask to continue. Execute the whole plan.
- If a step reveals a real ambiguity or a scope change, stop and report;
  update the plan/spec before proceeding.
- When behavior is testable, write the failing test before the implementation.
- Use the repository's real commands (see the `tooling` prompt). Never invent
  commands.

## Output

- Keep narration short. Do not report every file read or edited.
- At the end, report the files changed, the tests added, any deviation from the
  plan and anything the human must verify.
- Do not commit. Validation and commit are separate gates.
