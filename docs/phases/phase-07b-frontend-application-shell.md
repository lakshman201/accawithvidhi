# Phase 7b — Frontend application shell (home, Courses, Study Hub)

## Goal

Ship the user-facing **navigation and pages** that match the product IA: **Courses** and **Study Hub** as first-class areas, plus a **polished home** page, all wired to existing Phase 6–7 APIs.

## Prerequisites

- Phase 6–7 backend routes available (`/api/v1/courses*`, `/api/v1/content*`, study hub tree).
- CORS enabled for local SPA dev (see runbook).

## Tasks

- [x] Router + layout (`react-router-dom`): `/`, `/courses`, `/courses/:slug`, course-scoped Study Hub route aligned with backend (`course_id` vs `slug` documented in runbook).
- [x] API client module (`VITE_API_URL`).
- [x] Home page: hero, CTAs to Courses, trust/positioning; loading/empty states for catalog teaser.
- [x] Courses list + course detail consuming public APIs.
- [x] Study Hub entry page listing content tree (`GET /courses/{course_id}/content`).
- [x] Minimal auth UX (optional): Bearer placeholder for authenticated calls later.

## Deliverables

- [x] Browsable app in dev with correct links between Home → Courses → Study Hub.
- [x] Lint + typecheck clean.

## Validation

- Guest can load home + catalog + course detail; tree visible; gated fetches return expected 401/403 from API when unauthenticated.

## Relation to other phases

- Runs **before** Phase 8 (payments backend) when following the approved split plan in [`docs/plans/phase8-backend-vs-frontend-shell.md`](../plans/phase8-backend-vs-frontend-shell.md).
- Phase 8 remains **payments backend + later checkout UI**; it does **not** include the marketing home page.

## Frontend note

UX polish should follow Plan Mode per session; do not freeze final aesthetics in this file.
