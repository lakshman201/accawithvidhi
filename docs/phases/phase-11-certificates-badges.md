# Phase 11 — Certificates & badges

## Goal

Issue PDF certificates with verification codes and QR; public verify endpoint; badge rules and awards.

## Prerequisites

- Phase 9 (tests) and Phase 7 (progress) for triggers; GCS bucket from Phase 1.

## Tasks

- [ ] Trigger: course completion (all content progress) and test pass vs `pass_percentage`.
- [ ] Background job: PDF (e.g. WeasyPrint), upload to GCS, QR to verify URL.
- [ ] `GET /api/v1/certificates/verify/:code` — public, no auth.
- [ ] Revocation fields honored in API response.
- [ ] Badge evaluation job post events.

## Deliverables

- [ ] Idempotent cert issuance (no duplicates for same achievement—define unique key).
- [ ] Verify page/API returns safe public data only.

## Validation

- Failed PDF generation logged and retryable without corrupt state.

## Frontend note

- Certificate download and “share” affordances—keep celebratory but lightweight; Plan Mode when building.
