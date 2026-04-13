# Phase 15 — Analytics & admin APIs

## Goal

Instrument events, expose admin analytics endpoints, and user admin operations per spec.

## Prerequisites

- Phase 8–12 for meaningful events; `analytics_events` table.

## Tasks

- [ ] Emit `analytics_events` from key actions (video progress, test submit, payment, forum).
- [ ] Admin GET endpoints: revenue, enrollments, tests, video watch, forum metrics.
- [ ] Optional rollups/cron for heavy reports ([16-background-jobs.md](../16-background-jobs.md)).
- [ ] Cache admin dashboards per [13-caching.md](../13-caching.md).
- [ ] Admin user list + role change + delete with audit.

## Deliverables

- [ ] Revenue reconcilable with paid orders.
- [ ] Event types stable and documented.

## Validation

- Spot-check dashboard numbers against raw SQL on staging.

## Frontend note

- Admin UI can be utilitarian but must stay readable; tables, filters, and export—Plan Mode when building admin frontends.
