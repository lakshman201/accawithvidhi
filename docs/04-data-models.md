# Requirement: Data Models

## What the specification requires

Relational schema covering:

- **Courses & commerce:** `courses`, `orders`, `enrollments` (with gateway fields, unique enrollment per user/course).
- **Content:** `content_items` (type enum, optional `course_id`, free/published flags), typed children: `videos`, `live_classes`, `notes`.
- **Assessment:** `tests`, `test_sections`, `questions`, `options`, `test_attempts`, `attempt_answers`.
- **Recognition:** `certificates`, `badges`, `user_badges`.
- **Community:** `forum_threads`, `forum_posts`, `forum_votes`.
- **Progress:** `user_content_progress`.

## How we will fulfill it

1. **Migrations:** Use Alembic (or equivalent) with one migration chain from empty DB to full schema; match column types and enums to the spec (PostgreSQL `ENUM` or check constraints + text).
2. **ORM:** SQLAlchemy models with relationships: `Course` → many `ContentItem`; `ContentItem` one-to-one with `Video` / `LiveClass` / `Note` / `Test` by type; `Test` → `Question` → `Option`.
3. **Integrity:** Foreign keys and `UNIQUE (user_id, course_id)` on enrollments; `content_item_id` UNIQUE on child tables where specified.
4. **Indexes:** Add indexes on `users.email`, `courses.slug`, `enrollments(user_id, course_id)`, `content_items(course_id, sort_order)`, `forum_posts(thread_id)`, `test_attempts(test_id, user_id)` for common queries.
5. **Soft delete:** Forum uses flags; align responses to mask deleted content per `11-forum.md`.

## Acceptance checklist

- [ ] Schema can express all API operations in `05-api-layer.md` without ad-hoc tables.
- [ ] Enrollment and order states support payment flows in `09-payment-enrollment.md`.
- [ ] Test attempts support scoring, sections, and mock rank fields.
