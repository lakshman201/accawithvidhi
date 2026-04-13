# Phase 13 — Caching (Redis)

## Goal

Apply Redis per [13-caching.md](../13-caching.md): cache-aside, TTLs, invalidation on writes; never cache authorization decisions.

## Prerequisites

- Phase 2 Redis locally; Phase 6–12 read-heavy endpoints exist.

## Tasks

- [ ] Redis client + connection lifecycle (async if stack supports).
- [ ] Implement key patterns: course list, course detail, content tree, test questions, leaderboard, enrollments list, forum lists, live status, analytics snapshots.
- [ ] Invalidation hooks on admin/course/content mutations.
- [ ] Document forbidden caches (OTP, refresh tokens, payment orders, per-request access).

## Deliverables

- [ ] Measurable latency improvement on hot reads (even informal).
- [ ] Correctness unchanged on cache miss or stale max TTL.

## Validation

- Load test or manual verification: edit course invalidates list/detail caches.
