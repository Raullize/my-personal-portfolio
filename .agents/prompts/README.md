---
name: prompts-indice
description: Index of the prompts and feature workflow phases shipped with the ai-guardrails template.
document_type: index
applies_when:
  - locating the prompt of a process stage
max_lines: 100
---

# Prompts

| Prompt | Use |
| --- | --- |
| [initial-setup](./initial-setup/PROMPT.md) | Foundation prompt to adapt a project: niche, stack, docs and language conventions. |
| [tooling](./tooling/PROMPT.md) | Use the repository's own scripts as the single source of truth for commands, tests and checks. |
| [spec](./spec/PROMPT.md) | Phase 1: request -> spec, choose the mode, stop for approval in guided mode. |
| [plan](./plan/PROMPT.md) | Phase 2: spec -> compact plan, stop for approval in guided mode. |
| [execute](./execute/PROMPT.md) | Phase 3: run the whole plan on one `feature/<slug>` branch. |
| [validate](./validate/PROMPT.md) | Phase 4: run real checks, record evidence in `delivery.md`, stop for manual validation. |
| [commit](./commit/PROMPT.md) | Phase 5: semantic commit on the feature branch only after explicit authorization. |

The feature flow is `spec -> plan -> execute -> validate -> commit`. The modes
(`guided`, `auto`, `auto-commit`) are defined in
`.agents/rules/feature-workflow/RULE.md`.

> **Note on `harness`:** the term "agent harness" (the full wrapper around an LLM
> — guardrails, MCP servers, tool definitions, permissions) is a **future
> concept** for this template. It is not implemented yet because there is no MCP
> or external-tool configuration to describe.

## Source of truth

- `.agents/prompts/*` is the official source of truth, versioned in git.
- Convenience copies for specific IDEs are the LOCAL responsibility of each
  person's installation; they are never versioned and never a shared reference.
  In any conflict, `.agents/*` wins.

## Mandatory structure of a prompt

Each prompt is **its own folder** (not a loose `.md` file):

```
.agents/prompts/<prompt-name-kebab-case>/
└── PROMPT.md                  ← main file, ALWAYS with this name
```

When (and only when) complementary content emerges, create an `assets/`
subfolder at the same level.

## Convention

- Mandatory frontmatter, single responsibility.
- A prompt describes a **procedure**; a rule describes a **constraint**; a
  skill describes a **role**. When a prompt starts imposing a constraint,
  extract a rule.
