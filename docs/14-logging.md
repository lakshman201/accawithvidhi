# Requirement: Logging Strategy

## What the specification requires

- **Library:** `structlog` (structured JSON) shipped to **Cloud Logging**.
- **Levels:** DEBUG/INFO/WARNING/ERROR/CRITICAL with usage guidance.
- **Fields:** Standard JSON fields including `event`, `user_id`, `request_id`, `path`, `method`, `duration_ms`, `service`, `environment`.
- **Sensitive data:** Never log passwords, OTPs, card data, JWTs, OAuth tokens; mask email/phone.

## How we will fulfill it

1. **Middleware:** Generate `request_id` (UUID) per request; bind to context; log one line per request with duration on response.
2. **structlog:** Configure processors (JSON, timestamps, log level); set `service=edportal-api` from config.
3. **Log events:** Use stable `event` names (`user.login`, `order.paid`, etc.) for alerting and dashboards.
4. **PII:** Helper functions to mask email/phone before any log field assignment.
5. **Alerts:** In GCP, alert on ERROR/CRITICAL rate spikes as suggested.

## Acceptance checklist

- [ ] Production default level INFO or WARNING; DEBUG only in dev.
- [ ] Security review confirms no secrets in log payload.
