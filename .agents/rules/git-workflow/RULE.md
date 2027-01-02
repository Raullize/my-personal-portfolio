---
name: git-workflow
description: Defines the git flow (main/develop/feature), commit authorization and release rules.
document_type: rule
severity: blocking
applies_when:
  - creating branches
  - committing changes
  - merging, pushing, tagging or releasing
max_lines: 100
---

# Git Workflow

## Intent

`main` is the release state, `develop` is integration and `feature/<slug>` is
where work happens. Nothing reaches a shared branch or a release without
evidence and explicit human authorization.

## Obligations

1. **Branch model:**
   - `main` — release state.
   - `develop` — integration.
   - `feature/<slug>` — one feature, branched from `develop`.
2. **Branches:** create `feature/<slug>` from `develop`. Never commit directly
   to `main` or `develop`.
3. **Commit authorization:** commit only after validation evidence and explicit
   human authorization (unless the feature explicitly chose `auto-commit`).
4. **Selective staging:** stage only the files that belong to the feature.
   `git add -A` and `git commit -am` are forbidden for delivery commits.
5. **Push, tag, merge and release:** only with explicit human authorization.
   Never automatic.
6. **Merging:** `feature/<slug>` -> `develop` and `develop` -> `main` only
   after human approval.
7. **Commit messages:** follow `commit-conventions`.
8. **Release tag:** every release gets a semantic version tag pointing to the
   exact release commit, only with explicit authorization.

## How to verify

- `git branch --show-current` shows `feature/<slug>` while working.
- No commit on `main` or `develop` was created by the agent.
- `git log` messages follow `commit-conventions`.
- Push, tag, merge and release happened only after explicit human approval.
- The release tag points to the release commit.

## Signs of violation

- Direct commit to `main` or `develop`.
- Commit without validation or authorization.
- Automatic push, tag, merge or release.
- Mixed-file commits ("misc fixes").
- A tag pointing to a commit different from the delivered code.
