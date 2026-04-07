# Requirement: Courses Module

## What the specification requires

- **Public listing:** Paginated, sortable (e.g. price, date), filterable by category/tags; no auth required.
- **Enrollment hint:** If user is authenticated, include `is_enrolled` (or equivalent) per course.
- **Detail page:** Description, content outline (titles only for locked content), price, CTA; free items in outline clickable without purchase.

## How we will fulfill it

1. **List endpoint:** `GET /api/v1/courses` with query params for page, page_size, sort, category, tags; SQL + optional cache (`13-caching.md`).
2. **Detail:** `GET /api/v1/courses/:slug` returns course metadata + outline: for each `content_item`, include title, type, `is_free`, and whether current user can open (computed from enrollment + `is_free`).
3. **SEO/slug:** Enforce unique `slug`; redirect or 404 invalid slugs.
4. **Frontend:** Course page uses outline to route to Study Hub or show paywall for paid items when not enrolled.

## Acceptance checklist

- [ ] Guests and logged-in users both get listing; only enrolled users see full access on paid nodes.
- [ ] Free items in outline work without checkout (registered user where required by matrix).
