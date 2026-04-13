# Phase 14 — Observability & security hardening

## Goal

Production-grade logging, audit, rate limits, upload safety, and security checklist.

## Prerequisites

- Core APIs exist; GCS used for uploads.

## Tasks

- [ ] `structlog` JSON logs + request ID middleware ([14-logging.md](../14-logging.md)).
- [ ] Mask PII in logs; never log secrets/tokens/OTP.
- [ ] Rate limits finalized (IP + user) per [17-security.md](../17-security.md).
- [ ] CORS allowlist; HTTPS-only in deployed envs.
- [ ] Upload validation: MIME, size, GCS only; signed URLs for private reads.
- [ ] `audit_logs` wired for sensitive admin actions.
- [ ] Optional: Cloud Armor / security headers at LB.

## Deliverables

- [ ] Log query examples in [runbook](../runbook.md).
- [ ] Security review checklist completed (internal).

## Validation

- Simulated abuse on auth endpoints triggers throttling without breaking normal users.
