---
name: commit
description: Creates a semantic commit on the feature branch only after manual validation and explicit human authorization.
document_type: reusable_prompt
applies_when:
  - the human explicitly authorizes committing a validated feature
max_lines: 60
---

# Commit Feature

1. Confirm the human explicitly authorized the commit, **or** the feature was
   explicitly started with mode `auto-commit`. If neither, stop. The
   `auto-commit` mode is the standing authorization for the commit on the
   feature branch only.
2. Confirm `docs/features/<slug>/delivery.md` has validation evidence.
3. Stage only the files that belong to the feature (selective staging). Never
   use `git add -A` or `git commit -am` for a delivery commit.
4. Create a semantic commit following `commit-conventions` on
   `feature/<slug>`.
5. Do **not** push, tag, merge or release. Those require separate explicit
   authorization (see `git-workflow`).

Report the commit hash and message. Stop.
