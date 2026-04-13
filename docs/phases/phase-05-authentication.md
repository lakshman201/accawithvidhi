# Phase 5 — Authentication module

## Goal

Full auth per [03-authentication.md](../03-authentication.md): register, verify, login, OAuth, OTP, refresh rotation, password reset, rate limits.

## Prerequisites

- Phase 4; `users`, `refresh_tokens`, `otp_codes`, `oauth_providers` tables exist.

## Tasks

- [x] Password hashing (Argon2/bcrypt); register + login.
- [x] Email verification OTP flow.
- [x] Google OAuth redirect + callback.
- [ ] SMS/email OTP for login (provider adapters) — **deferred** (schema ready; wire SendGrid/MSG91 + templates).
- [x] JWT access token (HS256 per [ADR-009](../decisions.md)); refresh opaque token + rotation; HttpOnly cookie for refresh.
- [x] Logout (revoke refresh).
- [x] Password forgot/reset via OTP.
- [x] Rate limiting on `/auth/*` per [17-security.md](../17-security.md) (in-memory; Redis later).
- [x] Middleware/deps: `authenticate`, `require_role` (skeleton for Phase 6).

## Deliverables

- [x] Core auth routes implemented — see [auth-implementation.md](../auth-implementation.md) and OpenAPI.
- [x] Integration tests for register → verify → login → refresh → logout + refresh reuse.

## Validation

- [ ] No secrets in logs ([14-logging.md](../14-logging.md)).
- [x] Refresh token reuse after rotation rejected.
