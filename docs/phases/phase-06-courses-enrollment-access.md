# Phase 6 — Courses, enrollment & access control

## Goal

Public course catalog, course detail with outline, enrollment hints, and reusable access rules for paid content.

## Prerequisites

- Phase 5; `courses`, `enrollments` usable.

## Tasks

- [x] `GET /api/v1/courses` — pagination, filters, sort.
- [x] `GET /api/v1/courses/:slug` — detail + outline; inject `is_enrolled` when authenticated.
- [x] Admin CRUD/publish for courses (minimal for testing).
- [x] Central `check_content_access` / `require_enrollment(course_id)` per [06-study-hub.md](../06-study-hub.md).
- [x] Align responses with permission matrix [02-user-roles-permissions.md](../02-user-roles-permissions.md).

## Deliverables

- [x] API contracts stable for frontend consumption.
- [x] Access denied paths return 401 vs 403 per spec.

## Validation

- Free vs enrolled vs guest behavior tested (integration tests).

## Frontend note

- Course listing/detail UX: decide layout and components in Plan Mode when implementing; prioritize clarity and trust (pricing, what is included).
