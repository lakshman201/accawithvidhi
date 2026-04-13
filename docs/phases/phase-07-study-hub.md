# Phase 7 — Study Hub content module

## Goal

Users consume content tree, videos, notes, live metadata, and progress; admins manage content items.

## Prerequisites

- Phase 6; `content_items` and child tables populated.

## Tasks

- [x] `GET .../courses/:course_id/content` — tree, access-filtered.
- [x] `GET /api/v1/content/:id` — single item with gate.
- [x] Video/note endpoints per [05-api-layer.md](../05-api-layer.md).
- [x] `PATCH .../content/:id/progress` — `user_content_progress` updates (e.g. 30s pings).
- [x] Admin create/update/delete content and attach video/note/live records.
- [x] Guest behavior: titles visible where allowed; 401 on protected fetch.

## Deliverables

- [x] Progress durable across sessions.
- [ ] Signed URL or equivalent for private PDFs when applicable. *(Deferred: currently returns stored `pdf_url`; private signed URLs planned with cloud storage integration phase.)*

## Validation

- Paid content never returns without enrollment.

## Frontend note

- Study Hub is high-touch UX: navigation, progress visibility, and loading states should be refined in Plan Mode per session; reference top learning apps for patterns.
