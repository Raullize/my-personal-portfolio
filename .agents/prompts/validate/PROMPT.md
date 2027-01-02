---
name: validate
description: Runs the project's real checks and records evidence in delivery.md, then stops for manual validation.
document_type: reusable_prompt
applies_when:
  - execution of a feature is finished
max_lines: 70
---

# Validate Feature

1. Discover and run the repository's real commands (tests, lint, typecheck,
   build) through the `tooling` prompt. Never invent commands.
2. Run the applicable gates for the changed code and the feature.
3. Write `docs/features/<slug>/delivery.md` with:
   - the exact commands run;
   - pass/fail summary and relevant output;
   - tests added or changed;
   - known gaps or risks;
   - what the human should manually verify.
4. If a check fails, report it and fix only what is in scope; rerun the check
   and update the evidence.
5. **Gate:**
   - `guided` / `auto`: **stop.** Present the results and wait for the human's
     manual validation. Do not commit.
   - `auto-commit`: continue to the `commit` prompt after writing the evidence.

Do not mark the feature as done without evidence.
