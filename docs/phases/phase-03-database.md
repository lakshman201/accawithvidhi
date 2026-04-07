# Phase 3 — Database (schema + migrations)

## Goal

PostgreSQL schema matches [04-data-models.md](../04-data-models.md) with repeatable migrations and seed data for roles.

## Prerequisites

- Phase 2: app connects to Postgres (local via docker-compose).

## Tasks

- [ ] Add Alembic (or chosen migration tool); single upgrade path from empty DB.
- [ ] Implement in sensible order:
  1. `roles`, `users`
  2. `courses`, `orders`, `enrollments`
  3. `content_items` + `videos`, `live_classes`, `notes`, `tests` (+ sections, questions, options)
  4. `test_attempts`, `attempt_answers`
  5. `certificates`, `badges`, `user_badges`
  6. `forum_*`, `forum_votes`
  7. `user_content_progress`
  8. `analytics_events`, `audit_logs` (when used)
- [ ] Enums: PostgreSQL ENUM or text + check—document choice in [decisions.md](../decisions.md).
- [ ] Indexes for hot paths: `users.email`, `courses.slug`, `enrollments(user_id, course_id)`, etc.
- [ ] Seed: `roles` rows (`super_admin`, `admin`, `paid_user`, `free_user`).

## Deliverables

- [ ] `alembic upgrade head` creates full schema.
- [ ] Seed script or migration inserts roles.

## Validation

- Downgrade/upgrade cycle works on dev DB (or new DB from scratch).
- No raw SQL strings in app for schema—only migrations + ORM.
