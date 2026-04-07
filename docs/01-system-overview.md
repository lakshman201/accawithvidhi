# Requirement: System Overview

## What the specification requires

- The product exposes two top-level navigation areas: **Courses** and **Study Hub**.
- **Courses:** Users browse offerings, see pricing, purchase, and manage enrollment.
- **Study Hub:** Users access study material—recorded video, live classes, notes, MCQ tests, and mock tests—in one place.
- **Access model:** Content marked free is available without purchase (within the rules for registered vs guest users). Paid content requires purchase/enrollment. **Admins** manage all content and users.

## How we will fulfill it

1. **Information architecture:** Define primary routes (e.g. `/courses`, `/study` or course-scoped hub URLs) and shared layout so both areas are first-class in the React app; navigation matches the spec’s two pillars.
2. **Feature flags / routing:** Gate “purchase” and “enrolled-only” UI from enrollment state returned by the API (`is_enrolled`, active enrollment checks).
3. **Backend alignment:** Implement a single **content model** (`content_items` + typed children) so Study Hub can list all material types; Courses module lists `courses` and links into the same content tree for enrolled users.
4. **Admin surface:** Provide admin-only routes and APIs for CRUD on courses, content, users, and configuration so “admins manage all content and users” is satisfied end-to-end.

## Acceptance checklist

- [ ] Users can navigate between Courses and Study Hub without confusion.
- [ ] Free vs paid behavior matches the permission matrix (see `02-user-roles-permissions.md`).
- [ ] Admins can manage catalog and users via documented admin APIs and UI.
