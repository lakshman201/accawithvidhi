# Requirement: Security

## What the specification requires

- **API:** HTTPS, strict CORS, rate limits (auth, OTP, general API), Pydantic strict validation, ORM-only DB access, XSS mitigations for rich text.
- **Uploads:** MIME validation, size limits, optional Cloud DLP, GCS storage, signed URLs for private reads.
- **Payments:** Webhook HMAC verification; gateway secrets in Secret Manager.
- **Audit:** `audit_logs` for sensitive admin actions.

## How we will fulfill it

1. **Edge:** TLS at load balancer; Cloud Armor or equivalent for basic WAF/DDoS (`18-gcp-infrastructure.md`).
2. **Rate limiting:** Redis-backed counters keyed by IP and user id for `/auth/*` and OTP routes per spec numbers.
3. **Input:** `model_config = ConfigDict(str_strip_whitespace=True, validate_assignment=True)` where appropriate; bleach/sanitize HTML for notes body if rendered.
4. **Files:** Stream uploads to GCS; virus scan policy as org requires; never execute uploaded content on app servers.
5. **Audit:** Decorator or service wrapper for admin mutations writing `audit_logs`.

## Acceptance checklist

- [ ] Security headers (HSTS, frame options) configured at LB or app.
- [ ] Pen-test checklist covers OWASP Top 10 basics for SPA + API.
