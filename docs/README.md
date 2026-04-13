# EduPortal — Requirements Documentation

This folder breaks the [Requirements_spec.md](../Requirements_spec.md) into one document per major requirement area. Each file states what must be delivered and how we will fulfill it during design and implementation.

## Implementation roadmap (phased execution)

- **[Branch strategy](branch-strategy.md)** — how branches are used (adjust to match your repo).
- **[Phases 0–16](phases/README.md)** — sliced build plan with tasks, deliverables, and validation per phase (use with Cursor Plan Mode).
- **[Integration accounts](integration-accounts.md)** — vendors and GCP (no secrets; fill as you register).
- **[Decisions log](decisions.md)** — ADR-style choices.
- **[Runbook](runbook.md)** — local run, deploy, troubleshooting (fill as the app boots).

---

## Requirement areas (spec mapping)

| # | Document | Topic |
|---|----------|--------|
| 01 | [01-system-overview.md](01-system-overview.md) | Product scope, navigation, free vs paid |
| 02 | [02-user-roles-permissions.md](02-user-roles-permissions.md) | Roles, permission matrix, DB role model |
| 03 | [03-authentication.md](03-authentication.md) | Auth methods, JWT/refresh, flows, middleware |
| 04 | [04-data-models.md](04-data-models.md) | Database entities and relationships |
| 05 | [05-api-layer.md](05-api-layer.md) | FastAPI structure, DTOs, REST routes |
| 06 | [06-study-hub.md](06-study-hub.md) | Content gating, progress, mock resume |
| 07 | [07-courses-module.md](07-courses-module.md) | Listings, detail, enrollment hints |
| 08 | [08-live-video.md](08-live-video.md) | Live provider integration and flows |
| 09 | [09-payment-enrollment.md](09-payment-enrollment.md) | Orders, gateways, enrollment rules |
| 10 | [10-certificates-badges.md](10-certificates-badges.md) | Issuance, PDF, verification, badges |
| 11 | [11-forum.md](11-forum.md) | Threads, posts, votes, moderation |
| 12 | [12-admin-analytics.md](12-admin-analytics.md) | Metrics, event log, admin endpoints |
| 13 | [13-caching.md](13-caching.md) | Redis keys, TTLs, invalidation |
| 14 | [14-logging.md](14-logging.md) | Structured logs, levels, PII rules |
| 15 | [15-testing.md](15-testing.md) | Unit, integration, E2E, CI |
| 16 | [16-background-jobs.md](16-background-jobs.md) | Queues, triggers, priorities |
| 17 | [17-security.md](17-security.md) | API, uploads, payments, audit |
| 18 | [18-gcp-infrastructure.md](18-gcp-infrastructure.md) | Services, environments |
| 19 | [19-open-decisions.md](19-open-decisions.md) | Pending choices and recommendations |

**Stack reference:** Python (FastAPI), TypeScript + React, PostgreSQL, GCP — per master specification.
