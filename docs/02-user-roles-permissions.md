# Requirement: User Roles & Permissions

## What the specification requires

- **Role hierarchy:** `super_admin` → `admin` → `paid_user` → `free_user` → `guest`.
- **Permission matrix:** Defines allowed actions per role (browse, paid content, live classes, tests, forum, downloads, course creation, analytics, certificates, moderation).
- **Database:** `roles` table with enum-like names; `users` with `role_id`, verification flags, optional `google_sub`, timestamps.

## How we will fulfill it

1. **Schema:** Implement `roles` and `users` as specified. Use a DB constraint or application enum for role names so only valid roles exist.
2. **Authorization layer:** Implement `require_role(min_role)` (or per-endpoint checks) comparing role rank: e.g. `admin` can do everything `paid_user` cannot except super-admin-only actions. Map the matrix to FastAPI dependencies on each route.
3. **Enrollment-derived access:** Treat “paid_user” capabilities as “authenticated + active enrollment for this course” where the matrix says “own courses only”—implement `require_enrollment(course_id)` for content, live, and download endpoints.
4. **Guest vs registered:** Unauthenticated requests get `guest` behavior (browse listings, no posting, 401 on protected content as per Study Hub rules).
5. **Frontend:** Store role (or fetch `/users/me`) to hide/disable actions; never rely on UI alone—server must enforce every rule.

## Acceptance checklist

- [ ] Every API route in the spec has an explicit role/enrollment check.
- [ ] Forum posting requires registered user; guests read-only where specified.
- [ ] `super_admin` can manage admins; `admin` cannot escalate to `super_admin`.
