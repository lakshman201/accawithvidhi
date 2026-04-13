# Requirement: Authentication System

## What the specification requires

- **Methods:** Email + password (with email OTP on signup), Google OAuth 2.0, SMS OTP, email OTP (magic link / OTP login).
- **Tokens:** Short-lived JWT access token (15 min, RS256); opaque refresh token in DB (30 days), rotated on use; refresh in HttpOnly Secure SameSite=Strict cookie; access in `Authorization: Bearer`.
- **Tables:** `refresh_tokens`, `otp_codes`, `oauth_providers` as defined.
- **Flows:** Register → verify email; login; Google redirect/callback; OTP request/verify; refresh; password reset (forgot + reset).
- **Middleware:** `authenticate`, `require_role`, `require_enrollment`.

## How we will fulfill it

1. **JWT:** Generate access JWT with RS256 using keys from Secret Manager; include `sub` (user id), expiry, optional role/version claim; validate in `authenticate` dependency.
2. **Refresh tokens:** Store only a hash of the opaque token in `refresh_tokens`; on `/auth/refresh`, validate, rotate (revoke old, issue new), update cookie; support logout by revoking current refresh token.
3. **OTP:** Implement `otp_codes` with expiry, single-use, rate limits per identifier; channels email/SMS via pluggable providers (see `19-open-decisions.md`).
4. **Google OAuth:** Standard OAuth2 flow—`GET /auth/google` → consent → callback upserts user, links `oauth_providers`, issues tokens.
5. **Passwords:** Argon2 or bcrypt hashing; reset flow uses OTP table with purpose `reset`.
6. **Middleware:** Compose FastAPI dependencies: optional auth for public routes, required auth for protected routes, layered `require_role` / `require_enrollment`.

## Acceptance checklist

- [ ] No passwords or raw refresh tokens in logs (see `14-logging.md`).
- [ ] Refresh rotation prevents reuse of old refresh tokens after rotation.
- [ ] All auth endpoints rate-limited per `17-security.md`.
