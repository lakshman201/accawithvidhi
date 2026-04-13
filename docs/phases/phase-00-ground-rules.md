# Phase 0 — Ground rules & documentation

## Goal

Align the team on how we work before feature code lands at scale.

## Prerequisites

- Repo and [branch strategy](../branch-strategy.md) exist.

## Tasks

- [x] Confirm branch protection and required CI checks on `main` (and `develop` if used).
- [x] Agree coding standards: Python (formatter/linter), TypeScript (ESLint/Prettier), commit message style.
- [x] Keep a single source of truth: `Requirements_spec.md` + `docs/` requirement files + this `phases/` folder.
- [x] Initialize [decisions.md](../decisions.md) for ADR-style notes when choices diverge from defaults.
- [x] Initialize [runbook.md](../runbook.md) with local run steps as soon as the app boots.

## Deliverables

- Branch protection documented or linked in repo settings (describe in runbook).
- `docs/decisions.md` and `docs/runbook.md` started (non-empty).

## Validation

- A new contributor can read `docs/phases/README.md` and know execution order.
- Decisions that affect multiple phases are recorded, not only in chat.

## Notes

- Frontend UX rule: see pinned note in [phases README](README.md).
- Evidence:
  - Branch protection and CI expectations captured in [runbook.md](../runbook.md).
  - Baseline team standards captured as ADR-000 in [decisions.md](../decisions.md).
