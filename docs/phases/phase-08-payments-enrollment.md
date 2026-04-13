# Phase 8 — Payments & enrollment activation

## Goal

Purchase flow: create order, client checkout, verify payment, webhook backup, activate enrollment idempotently.

## Prerequisites

- Phase 6–7; Phase 1 payment account configured for test mode.

## Tasks

- [x] `POST /api/v1/payments/order` — create gateway order + `orders` row.
- [x] `POST /api/v1/payments/verify` — signature verify, mark paid, create enrollment.
- [x] `POST /api/v1/payments/webhook/:gateway` — verify, idempotent processing.
- [x] Enrollment query matches spec (active + expiry).
- [x] Secrets from Secret Manager / env in prod.

## Deliverables

- [x] Test mode end-to-end: pay → enrolled → access granted.
- [x] Duplicate webhook does not double-enroll.

## Validation

- Integration tests with mocked gateway responses.

## Frontend note

- Checkout UX: clear states (loading, success, failure, retry); avoid blocking trust—mirror patterns from major edtech checkouts in Plan Mode.
