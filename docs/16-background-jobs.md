# Requirement: Background Jobs

## What the specification requires

- **Queue:** Google Cloud Tasks or Celery + Redis.
- **Jobs table:** Send email/SMS OTP (high), certificate PDF + QR (medium), rank calculation after mock submit (medium), badges (low), analytics cron (low), live reminders (medium), OTP/token cleanup (low).

## How we will fulfill it

1. **Choose queue:** Prefer **Cloud Tasks** if fully on GCP serverless; **Celery + Redis** if team familiarity or local dev simplicity wins—either satisfies spec.
2. **Idempotency:** Jobs carry stable ids (e.g. `attempt_id` for rank job) so retries do not duplicate work.
3. **Failure handling:** Dead-letter or retry with backoff; surface failures in logs (`14-logging.md`).
4. **Cron:** Cloud Scheduler → HTTP endpoint or enqueue cleanup/aggregation tasks on schedule.
5. **OTP/email SLA:** OTP send path may be synchronous with short timeout + async fallback depending on UX—spec implies “high priority”; target sub-5s for user-facing OTP where possible.

## Acceptance checklist

- [ ] Certificate and rank jobs do not block HTTP request/response (async enqueue from API).
- [ ] Cleanup jobs actually remove expired OTPs and stale refresh tokens.
