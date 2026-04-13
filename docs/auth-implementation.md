# Authentication — implementation guide (Phase 5)

This document describes what the backend implements for auth, which environment variables matter, and what you must obtain from third parties.

## What is implemented

| Area | Status |
|------|--------|
| Email + password register | Yes — assigns `free_user` role, stores Argon2 password hash |
| Email verification OTP | Yes — `otp_codes` table, purpose `verify_email` |
| Login | Yes — requires `is_email_verified`; issues JWT access + opaque refresh |
| Refresh rotation | Yes — refresh stored as SHA-256 hash; old token revoked on rotate; **reuse of revoked token revokes all refresh tokens for that user** |
| Logout | Yes — revokes current refresh row |
| Password forgot / reset | Yes — OTP purpose `password_reset` |
| Google OAuth | Yes — `GET /auth/google` + `GET /auth/google/callback` (requires Google OAuth client env vars) |
| JWT access | HS256, `Authorization: Bearer` |
| Refresh transport | HttpOnly cookie + optional JSON body for API clients |
| Rate limiting | In-memory sliding window on `/auth/*` (single process; use Redis in production) |
| `require_role(...)` | Dependency factory for Phase 6 admin routes |

**Not implemented in this pass (defer / Phase 16+):**

- SMS OTP / email OTP login as a separate primary flow (schema supports `otp_login`; wire providers + templates).
- RS256 JWT keys (see decisions log).
- Redis-backed rate limits and distributed refresh revocation.

## API routes (all under `API_PREFIX`, default `/api/v1`)

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/auth/register` | Register; sends verification OTP (see email below) |
| POST | `/auth/verify-email` | Verify email with OTP |
| POST | `/auth/login` | Login; sets refresh cookie |
| POST | `/auth/refresh` | Rotate refresh; reads cookie or `{"refresh_token": "..."}` |
| POST | `/auth/logout` | Revokes refresh from cookie |
| POST | `/auth/password/forgot` | Start password reset OTP |
| POST | `/auth/password/reset` | Complete reset with OTP + new password |
| GET | `/auth/google` | Redirect to Google consent |
| GET | `/auth/google/callback` | OAuth callback; issues tokens |
| GET | `/auth/me` | Current user (Bearer required) |
| GET | `/auth/status` | Lightweight auth probe (optional Bearer) |

## Environment variables (backend)

**Required for local/dev:**

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Async Postgres URL (`postgresql+asyncpg://...`) |
| `JWT_SECRET` | **Min 32 characters** — HMAC key for access JWT and OTP pepper mixing |

**Strongly recommended:**

| Variable | Purpose |
|----------|---------|
| `AUTH_COOKIE_SECURE` | `false` on plain `http://localhost` frontends; `true` in production (HTTPS) |
| `GOOGLE_OAUTH_CLIENT_ID` | Google Cloud OAuth client ID |
| `GOOGLE_OAUTH_CLIENT_SECRET` | Google client secret |
| `GOOGLE_OAUTH_REDIRECT_URI` | Must match **exactly** the URI configured in Google Cloud (typically backend callback URL) |

**Optional / tuning:**

| Variable | Default | Notes |
|----------|---------|--------|
| `JWT_ACCESS_TOKEN_EXP_MINUTES` | `15` | Access TTL |
| `JWT_REFRESH_TOKEN_EXP_DAYS` | `30` | Refresh cookie TTL |
| `OTP_EXP_MINUTES` | `15` | OTP validity |
| `AUTH_RATE_LIMIT_PER_MINUTE` | `30` | Per-IP limit on `/auth/*` |
| `AUTH_DEBUG_RETURN_OTP` | `false` | If `true`, responses may include `debug_otp` — **never enable in production** |

## What you need to obtain (external)

1. **Google OAuth (for “Sign in with Google”)**  
   In [Google Cloud Console](https://console.cloud.google.com/): create OAuth 2.0 Client ID (Web application).  
   Add **Authorized redirect URI** = your backend callback, e.g. `http://127.0.0.1:8000/api/v1/auth/google/callback` (adjust host/port for staging/prod).  
   Copy Client ID and Client Secret into `.env`.

2. **Transactional email (SendGrid or similar)** — *not wired in code yet*  
   For production, OTP delivery should use your provider (SendGrid per ADR). Until then, OTPs exist only in the database; use `AUTH_DEBUG_RETURN_OTP=true` **locally** to read codes during development.

3. **SMS (MSG91 / Twilio)** — *not wired in this pass*  
   Required later for SMS OTP login per product spec.

## Database

Run migrations after pulling:

```bash
cd backend && python -m alembic upgrade head
```

Migration `0002_auth_tables` adds `refresh_tokens`, `otp_codes`, `oauth_providers`.

## Security notes

- Passwords and raw refresh tokens must never appear in logs (see `docs/14-logging.md`).
- Refresh tokens are stored as **SHA-256 hashes** only.
- OTP codes are stored as **hashed** values (pepper includes `JWT_SECRET`).

## Testing

Integration tests in `backend/tests/integration/test_auth_flow.py` require Postgres with migrations applied. Install `greenlet` (listed in `backend/requirements.txt`) for async engine disposal during tests.

```bash
cd backend && PYTHONPATH=. pytest tests/integration/test_auth_flow.py -q
```
