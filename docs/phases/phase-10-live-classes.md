# Phase 10 — Live classes

## Goal

Schedule live sessions, issue student/instructor tokens, status lifecycle, optional recording URL, reminders.

## Prerequisites

- Phase 7; Phase 1 live provider account; `live_classes` table.

## Tasks

- [ ] Provider adapter (e.g. 100ms): create room, mint tokens.
- [ ] Admin schedule/update status endpoints.
- [ ] Student `GET .../content/:id/live` after enrollment check.
- [ ] Reminder job 30 min before (queue) per [16-background-jobs.md](../16-background-jobs.md).
- [ ] Store `recording_url` when available.

## Deliverables

- [ ] Join flow works in test/sandbox environment.
- [ ] Host vs student credentials never mixed.

## Validation

- Non-enrolled user cannot get join token for paid live class.

## Frontend note

- Embed SDK loading states, permissions (mic/cam), and error recovery—Plan Mode per iteration.
