---
name: initial-setup
description: Foundation prompt to bootstrap any project with the ai-guardrails feature workflow. This copy is filled for the Personal Portfolio repository.
document_type: reusable_prompt
applies_when:
  - starting a new project
  - standardizing the agentic workflow
  - configuring AI-assisted development governance
max_lines: 200
---

# Initial Agentic Project Setup Prompt

Use this prompt to start a new project with the same agentic execution standard
for AI-assisted development, regardless of the chosen technology.

The block below is the completed instance for **Personal Portfolio**.

```text
You are a software engineering agent responsible for structuring a new project
called Personal Portfolio (my-personal-portfolio).

1. Product context (replace everything between brackets):
   - Objective: Build and maintain the personal portfolio of Raul Lize,
     Software Engineer. It presents professional experience, education,
     projects, downloadable CVs, GitHub contributions, LinkedIn posts and a
     section explaining the AI-assisted workflow, in a responsive animated
     interface with Portuguese (pt-BR) and English (en-US) support.
   - Target audience / users: recruiters, hiring managers, software engineers,
     potential clients and collaborators evaluating Raul's experience and work.
   - Domain rules that constrain behavior:
     - The public site must present only professional/portfolio content; private
       career notes and raw study notes live in the separate career-notes repo.
     - UI copy is bilingual (pt-BR and en-US); language preference is persisted
       in localStorage under `language` and defaults to pt-BR.
     - General configuration lives in `src/config/portfolio.js` (`openToWork`,
       `githubUsername`, `linkedinUrl`, `contributionMonths`); LinkedIn posts are
       curated in `src/config/linkedinPosts.js`.
     - The GitHub contributions API route fetches public data server-side with
       a cached fallback; the site has no database or user accounts.
     - CV downloads are static PDFs in `public/`; keep them aligned with the
       portfolio content and do not expose private data.
     - The site uses a custom animated dark visual direction (blue/cyan,
       Framer Motion, custom canvas/WebGL components); avoid generic AI-looking
       visuals and copy.
     - No secrets, tokens or private company/customer data in the repository,
       logs, commits or client bundle.
     - DeepFocus stays in the application project gallery; it was removed from
       the CVs intentionally.
   - Expected initial stack: Node.js 20+, pnpm 10, Next.js 15 (App Router, 15.3.8),
     React 19, Tailwind CSS 3, Framer Motion 12, Lucide React, custom i18n
     implementation, JavaScript/JSX with `jsconfig.json` path aliases. Next lint
     is the only static check; no test runner, TypeScript or CI workflow is
     configured yet.
   - Open decisions:
     - Whether to migrate incrementally to TypeScript (Next.js supports it well;
       large WebGL/canvas components are the main effort), and how strict the
       compiler should be.
     - Whether to adopt a test runner (for example Vitest + Testing Library) for
       i18n, config, API route and component behavior.
     - Whether to add CI/CD and preview deployment checks (lint, verify, build)
       before publishing changes.
     - Whether to keep the portfolio interactive ideas (slideshow/pause menu)
       from `docs/ideias-portfolio-interativo.md` as a future feature.
     - How CV PDFs should be generated and reviewed now that the old HTML
       sources were removed from the repository.

2. Deliver the following agentic foundation (stack-independent):
   - AGENTS.md - single entry point at the project root (already installed)
   - .agents/rules/ - non-negotiable constraints (already installed)
   - .agents/skills/ - roles with their own procedures (already installed)
   - .agents/prompts/ - feature workflow phases (already installed)
   - docs/backlog.md - ordered list of upcoming features
   - docs/features/ - one folder per feature: spec.md, plan.md, delivery.md
   - scripts/ - reproducible local commands (the tooling)

3. Workflow rules:
   - Every feature follows spec -> plan -> execute -> validate -> commit.
   - Each spec must have verifiable acceptance criteria and cite the problem it
     solves.
   - The mode (guided, auto or auto-commit) is chosen at the start of each
     feature and recorded in its spec.
   - One feature per feature/<slug> branch, created from develop.
   - No implementation before spec/plan; no commit before validation and
     authorization (explicit, or auto-commit mode).
   - Record validation evidence in docs/features/<slug>/delivery.md.
   - No delivery commit mixes files from another feature.

4. Apply the rules and skills already present in .agents/:
   - Read .agents/rules/ and .agents/skills/ and apply them to every step.
   - Always use the repository's real commands from
     .agents/prompts/tooling/PROMPT.md; never invent commands.
   - Respect test-first ordering (tdd-bdd-before-implementation) when behavior
     is testable, and refactor only after the functional tests are green.
   - Use humanize-text when editing portfolio prose in English or Portuguese.
   - No silent refactors, no hallucinated libraries, no committed secrets.

5. Git flow:
   - main is the release state, develop is integration, feature/<slug> is work.
   - Never commit directly to main or develop.
   - Commit, push, tag, merge and release only with explicit human authorization.

6. Language convention (adjust to the project's need):
   - English: code, project docs, .agents, tests, commits, CI.
   - Portuguese (pt-BR) and English (en-US): UI strings and end-user content;
     pt-BR is the default language.
   - Portuguese (pt-BR): language spoken with the user in the conversation.

Expected first delivery:
1. Project docs (vision, personas, flows, requirements).
2. Technical foundation (architecture, security, observability, tests, CI/CD).
3. docs/backlog.md with the first features.
4. The docs/features/ skeleton, or the first feature's spec when I ask.
5. Do not implement the product yet, unless I explicitly ask.
```

## How to Use

1. Paste the prompt into a new conversation or project.
2. Fill in every field between brackets.
3. Ask first for the creation of the governance artifacts.
4. Then start a feature with the `spec` prompt.

## Adaptation By Technology

The workflow does not assume a stack. When choosing technology, create specific
technical features for: local environment, build, tests, lint, static analysis,
security, CI/CD, publishing, observability, costs and operations.

## Golden Rule

The product changes according to the domain. The workflow does not change:
spec -> plan -> execute -> validate -> commit, test first, refactoring, gates,
documented delivery, semantic commit and tag on the same hash only with
explicit authorization.
