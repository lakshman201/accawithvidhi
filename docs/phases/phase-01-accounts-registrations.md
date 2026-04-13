# Phase 1 — Accounts & external service registration

## Goal

Register and configure third-party services early so later phases are not blocked by pending approvals or missing callback URLs.

## Prerequisites

- Domain or staging hostname decision (for OAuth and payment redirects).

## Tasks — register / create accounts

Fill details in [integration-accounts.md](../integration-accounts.md) as you go.

| Service | Purpose | What to capture |
|---------|---------|-----------------|
| **Google Cloud** | Cloud Run, Cloud SQL, GCS, Memorystore, Secrets, Build | Project ID, billing, region |
| **Razorpay** (or chosen gateway) | Orders & webhooks | Test + live keys, webhook secret |
| **Google OAuth** | Social login | Client ID/secret, redirect URIs |
| **Email** (e.g. SendGrid) | OTP & transactional | API key, sender domain |
| **SMS** (e.g. MSG91 / Twilio) | OTP | API key, sender ID |
| **Live video** (e.g. 100ms) | Classes | App credentials, template/room policy |
| **DNS / domain** | HTTPS callbacks | A/CNAME for app and API |
| **GitHub** | CI | Secrets for deploy (if used) |

## Deliverables

- [ ] `docs/integration-accounts.md` completed with owners and **non-secret** references (secrets only in password manager / GCP Secret Manager).
- [ ] Callback URLs listed for: OAuth, payment success/failure, webhooks (staging + prod placeholders OK).

## Validation

- Each integration has a named owner and environment (staging vs prod) documented.
- No secrets committed to git.

## Notes

- Recommend closing [open decisions](../19-open-decisions.md) items here when you pick vendors.
