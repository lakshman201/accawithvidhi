# Phase 12 — Forum / Q&A

## Goal

Threads, posts, votes, accepted answer; admin moderation; soft delete behavior.

## Prerequisites

- Phase 5; forum tables migrated.

## Tasks

- [ ] CRUD for threads and posts; voting with uniqueness constraint.
- [ ] Thread author can accept one answer.
- [ ] Admin pin/lock/delete; soft delete masking in responses.
- [ ] Optional `course_id` / `content_item_id` on threads.
- [ ] Audit log for admin actions ([17-security.md](../17-security.md)).

## Deliverables

- [ ] API matches [05-api-layer.md](../05-api-layer.md) forum section.
- [ ] Guests read-only where spec requires.

## Validation

- Deleted content never leaks raw text to clients.

## Frontend note

- Readability, threading, and voting feedback—optimize for scanability; Plan Mode with references to Q&A sites users already know.
