# Phase 16 — Testing, CI/CD, staging, release

## Goal

Automated quality gates, deployment pipeline, and release discipline.

## Prerequisites

- Phases 5–15 feature-complete for MVP scope.

## Tasks

- [ ] Unit tests: services, scoring, JWT, payment signature mocks ([15-testing.md](../15-testing.md)).
- [ ] Integration tests: TestClient + Postgres (ephemeral).
- [ ] E2E: Playwright for critical paths (auth, purchase, content, test).
- [ ] CI: lint, typecheck, unit, integration on PR.
- [ ] Docker image build; push to registry; deploy to Cloud Run ([18-gcp-infrastructure.md](../18-gcp-infrastructure.md)).
- [ ] Migrations in deploy pipeline (job or step before traffic).
- [ ] Staging environment smoke checklist in [runbook](../runbook.md).

## Deliverables

- [ ] Green CI required for merge to `main`.
- [ ] Documented rollback: previous Cloud Run revision.

## Validation

- One full release dry-run on staging: DB migrate → deploy → smoke E2E.

## Frontend note

- E2E should assert core user journeys, not pixel-perfect UI; visual polish continues iteratively with UX priority.
