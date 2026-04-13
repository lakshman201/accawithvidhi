# Implementation phases

This folder slices the EduPortal build into **ordered phases**. Each file lists goals, tasks, deliverables, and how to validate completion. Use **Cursor Plan Mode** per phase: plan → implement → validate → document in [runbook](../runbook.md).

**Pinned rule (frontend):** UX is top priority for the user-facing app. Do **not** freeze final page layouts or component aesthetics in these phase docs. When implementing UI, use Plan Mode each time to keep consistency and reference strong patterns from comparable learning products.

## Definition of done (applies to every phase)

- [ ] Scope delivered as listed in the phase file.
- [ ] Automated checks pass for touched code (lint, typecheck, tests as applicable).
- [ ] `docs/runbook.md` updated for any new commands/operations.
- [ ] `docs/decisions.md` updated if a meaningful technical/product decision was made.
- [ ] Any integration/account dependencies updated in `docs/integration-accounts.md`.

## Phase index

| # | Phase | File |
|---|--------|------|
| 0 | Ground rules & docs | [phase-00-ground-rules.md](phase-00-ground-rules.md) |
| 1 | Accounts & external registrations | [phase-01-accounts-registrations.md](phase-01-accounts-registrations.md) |
| 2 | Repo & environment bootstrap | [phase-02-repo-environment-bootstrap.md](phase-02-repo-environment-bootstrap.md) |
| 3 | Database (schema + migrations) | [phase-03-database.md](phase-03-database.md) |
| 4 | Backend core architecture | [phase-04-backend-core.md](phase-04-backend-core.md) |
| 5 | Authentication module | [phase-05-authentication.md](phase-05-authentication.md) |
| 6 | Courses, enrollment & access control | [phase-06-courses-enrollment-access.md](phase-06-courses-enrollment-access.md) |
| 7 | Study Hub content module | [phase-07-study-hub.md](phase-07-study-hub.md) |
| 7b | Frontend application shell (home, Courses, Study Hub) | [phase-07b-frontend-application-shell.md](phase-07b-frontend-application-shell.md) |
| 8 | Payments & enrollment activation | [phase-08-payments-enrollment.md](phase-08-payments-enrollment.md) |
| 9 | Tests engine (MCQ / mock) | [phase-09-tests-engine.md](phase-09-tests-engine.md) |
| 10 | Live classes | [phase-10-live-classes.md](phase-10-live-classes.md) |
| 11 | Certificates & badges | [phase-11-certificates-badges.md](phase-11-certificates-badges.md) |
| 12 | Forum / Q&A | [phase-12-forum.md](phase-12-forum.md) |
| 13 | Caching (Redis) | [phase-13-caching.md](phase-13-caching.md) |
| 14 | Observability & security hardening | [phase-14-observability-security.md](phase-14-observability-security.md) |
| 15 | Analytics & admin APIs | [phase-15-analytics-admin.md](phase-15-analytics-admin.md) |
| 16 | Testing, CI/CD, staging, release | [phase-16-testing-ci-cd.md](phase-16-testing-ci-cd.md) |

## Related docs

- [Requirements_spec.md](../../Requirements_spec.md) — full specification
- [docs/README.md](../README.md) — requirement-area breakdown (01–19)
- [branch-strategy.md](../branch-strategy.md) — branching
- [integration-accounts.md](../integration-accounts.md) — vendor accounts & keys (fill in)
- [decisions.md](../decisions.md) — architecture decisions log
- [runbook.md](../runbook.md) — how to run, deploy, troubleshoot
