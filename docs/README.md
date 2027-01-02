# Project documentation

Documentation for the Personal Portfolio repository. The AI-assisted delivery
process lives in `.agents/` and is indexed by the root
[`AGENTS.md`](../AGENTS.md).

## Map

| Area | Documents |
|---|---|
| Product | [Vision](./product/vision.md), [Personas](./product/personas.md), [Flows](./product/flows.md), [Requirements](./product/requirements.md) |
| Technical foundation | [Architecture](./technical/architecture.md), [Security](./technical/security.md), [Observability](./technical/observability.md), [Testing](./technical/testing.md), [CI/CD](./technical/ci-cd.md) |
| Delivery | [Backlog](./backlog.md), [Feature artifacts](./features/README.md) |
| Interactive ideas | [`ideias-portfolio-interativo.md`](./ideias-portfolio-interativo.md) (draft, not implemented) |
| Project overview | [`README.md`](../README.md) |

## Workflow summary

Every feature follows:

`spec` -> `plan` -> `execute` -> `validate` -> `commit`

- One feature per `feature/<slug>` branch created from `develop`.
- Feature artifacts live in `docs/features/<slug>/`: `spec.md`, `plan.md` and
  `delivery.md`.
- `guided` is the default mode; `auto` and `auto-commit` must be recorded in the
  spec.
- Validation evidence is recorded in `delivery.md` before asking for commit
  authorization.
- Push, tag, merge and release require explicit human authorization.

The binding rules are in [`.agents/rules/`](../.agents/rules/README.md), and the
real local commands are documented in [`README.md`](../README.md),
[`package.json`](../package.json) and [`scripts/`](../scripts/README.md).
