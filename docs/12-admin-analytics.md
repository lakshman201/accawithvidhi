# Requirement: Admin Dashboard & Analytics

## What the specification requires

- **Metrics:** Revenue (GMV, by course, time range, failures), enrollments, test stats (scores, pass rate, attempts), video watch (minutes, completion), forum activity (threads, posts, unanswered, power users).
- **Event log:** Append-only `analytics_events` with `event_type`, optional user/course/content ids, `metadata` JSONB, `created_at`.
- **APIs:** Admin analytics GET endpoints and user management (`GET/PATCH/DELETE` users, role changes).

## How we will fulfill it

1. **Instrumentation:** Emit events from services (video progress, test submit, payment success, forum create) in the same request or async—keep write path fast.
2. **Aggregations:** For dashboards, either query `analytics_events` with SQL rollups, or maintain rollup tables updated by cron jobs (`16-background-jobs.md`); cache heavy reports (`13-caching.md`).
3. **Access:** Restrict analytics routes to `admin` / `super_admin`; optionally scope “own content” for instructors if product adds that role later—spec currently ties analytics to admin.
4. **PII:** Admin user list masks sensitive fields per logging rules when displayed in UI.

## Acceptance checklist

- [ ] Revenue numbers reconcile with `orders` where `status=paid`.
- [ ] Event types stable and documented for future BI export.
