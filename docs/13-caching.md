# Requirement: Caching Strategy

## What the specification requires

- **Backend cache:** Redis (Cloud Memorystore on GCP).
- **Patterns:** Table of key patterns, TTLs, and invalidation triggers for listings, course detail, content tree, test questions, leaderboard, enrollments, cert verify, forum, live status, analytics snapshots.
- **Explicit exclusions:** Do not cache sensitive access checks, payment orders, OTPs, refresh tokens.

## How we will fulfill it

1. **Client:** Redis connection pool in FastAPI lifespan; namespaced keys as per table (`courses:list:...`, etc.).
2. **Invalidation:** On course publish/edit, delete matching keys or bump a version suffix in key schema; document each write path that must invalidate.
3. **Cache-aside:** Read through cache in services for hot reads; on miss, load DB and set with TTL.
4. **Leaderboard / live:** Short TTL (2 min / 30 s) as specified; accept eventual consistency.
5. **Safety:** Never cache per-user authorization decisions; always recompute access after identity is known.

## Acceptance checklist

- [ ] Cache miss does not break correctness; stale data bounded by TTL.
- [ ] Invalidation hooks exist for all admin content mutations affecting public keys.
