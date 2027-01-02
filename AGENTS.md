---
name: agents-root-entrypoint
description: Entry point for LLM assistants into the project. Points to the source of truth, the feature workflow, non-negotiable rules and the installed configuration. This file does NOT duplicate content.
document_type: agents_manifest
applies_when:
  - an agent opens the repository for the first time
  - an agent needs to know where the official rules live
max_lines: 160
---

# AGENTS.md — Entry Point for LLM Assistants

> **The source of truth LIVES in `.agents/*`.**
> Here there are ONLY pointers in the right order and the executive summary of
> what MUST NOT be broken. Any conflict between this file and `.agents/` is
> resolved by `.agents/`.

## Installed configuration

<!-- ai-guardrails:config:begin -->
| Option | Value |
|---|---|
| Workflow | `spec` → `plan` → `execute` → `validate` → `commit` |
| Optional rules | `clean-code-readable-names`, `architecture-boundaries-and-solid` |
| Stack packs | `docker-expert`, `humanize-frontend`, `modernize-legacy`, `refactor-react`, `seo-optimizer`, `ui-to-code`, `unslop`, `humanize-text` |
| Git | versioned |
<!-- ai-guardrails:config:end -->

---

## 1. Mandatory reading — before any action

| File | What you learn there |
|---|---|
| [`.agents/prompts/initial-setup/PROMPT.md`](.agents/prompts/initial-setup/PROMPT.md) | Project bootstrap, workflow and language conventions |
| [`.agents/prompts/tooling/PROMPT.md`](.agents/prompts/tooling/PROMPT.md) | Use the repository's real commands for tests, lint and build |
| [`.agents/rules/README.md`](.agents/rules/README.md) | Index of non-negotiable rules (blocking invariants) |
| [`.agents/skills/README.md`](.agents/skills/README.md) | Index of skills / roles and their triggers |
| [`.agents/prompts/README.md`](.agents/prompts/README.md) | Index of prompts and feature workflow phases |

---

## 2. Feature workflow — phases and gates

Every feature follows:

`spec` → `plan` → `execute` → `validate` → `commit`

1. **`spec`** — write `docs/features/<slug>/spec.md`; choose and record the
   mode (`guided`, `auto` or `auto-commit`).
2. **`plan`** — write a compact `docs/features/<slug>/plan.md` (checklist; no
   mandatory `tasks.md`).
3. **`execute`** — run the whole plan on `feature/<slug>` created from
   `develop`. One branch per feature; no task-level stops.
4. **`validate`** — run the real checks and record evidence in
   `docs/features/<slug>/delivery.md`; stop for manual validation.
5. **`commit`** — only after explicit human authorization; semantic commit on
   the feature branch. No push, tag or merge.

Modes (chosen at the start of `spec`):
- `guided` (default) — stop after spec, plan, validation and before commit.
- `auto` — run spec → plan → execute → validate; stop for validation and commit.
- `auto-commit` (opt-in only) — same as `auto`, plus commit on the feature
  branch. Push, tag, merge and release still require explicit authorization.

---

## 3. Non-negotiable rules — DO NOT BREAK THEM

1.  **Feature workflow.** No plan or implementation without a spec; no
    execution without a plan; no commit without validation and explicit
    authorization (unless `auto-commit` was chosen).
2.  **Test-first.** When behavior is testable, a failing test precedes the
    implementation. Refactor only after the functional tests are green.
3.  **Evidence over claims.** No feature is done without validation evidence.
    Tests must prove the business rule, not just the pipeline.
4.  **No silent refactors.** Only modify what was requested. No unrequested
    reformatting or "improvements".
5.  **No hallucination.** Never invent libraries, APIs, endpoints or
    versions. Verify when unsure.
6.  **Secrets never.** No keys, tokens, credentials or sensitive data in
    commits, logs or debug output.
7.  **Git flow.** `main` is release, `develop` is integration and
    `feature/<slug>` is work. Never commit directly to `main` or `develop`.
8.  **Semantic commits + selective staging.** One concern per commit. See
    `.agents/rules/commit-conventions/RULE.md`.
9.  **Push, tag, merge and release ONLY with explicit human authorization.**
10. **Artifact structure is 1 folder = 1 artifact:**
    ```
    Skills  →  .agents/skills/<name>/SKILL.md
    Rules   →  .agents/rules/<name>/RULE.md
    Prompts →  .agents/prompts/<name>/PROMPT.md
    ```

---

## 4. Quick recipe

| Situation | What to do |
|---|---|
| Start a feature | Run the `spec` prompt; write `docs/features/<slug>/spec.md` |
| Spec approved | Run the `plan` prompt; write `docs/features/<slug>/plan.md` |
| Plan approved | Run the `execute` prompt on `feature/<slug>` from `develop` |
| Execution done | Run the `validate` prompt; record evidence in `delivery.md` |
| Human validated | Run the `commit` prompt only after explicit authorization |
| New skill / rule / prompt | 1 folder per artifact + fixed name. Create `assets/` only with real content |
| Doubt about why a decision | Look for the ADR. No ADR = create one |

---

*Conflict between instructions? Always apply in this order:*
`.agents/rules/feature-workflow/RULE.md` → `.agents/rules/git-workflow/RULE.md`
→ blocking `RULE`s → this `AGENTS.md`.

<!-- generated-by: ai-guardrails -->
