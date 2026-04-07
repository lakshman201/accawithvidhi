# External integrations & accounts

**Do not commit secrets.** Store keys in GCP Secret Manager, GitHub Actions secrets, or a team password manager. This file tracks *what* exists and *who owns it*.

## GCP

| Item | Project / resource | Owner | Notes |
|------|-------------------|-------|-------|
| Billing account | | | |
| Cloud Run (API) | | | Region: |
| Cloud SQL (Postgres) | | | |
| Memorystore (Redis) | | | |
| GCS buckets | | | Certs, uploads, static |
| Secret Manager | | | |
| Cloud Build | | | |
| Artifact Registry | | | |

## Payments

| Gateway | Environment | Dashboard URL | Webhook URL (staging) | Webhook URL (prod) |
|---------|-------------|---------------|------------------------|---------------------|
| Razorpay (or other) | Test | | | |
| | Live | | | |

**Owner:**  
**Key rotation:**  

## Auth & comms

| Service | Purpose | Owner | Notes |
|---------|---------|-------|-------|
| Google OAuth | Sign-in | | Redirect URIs: |
| Email (e.g. SendGrid) | OTP, mail | | Domain verified: |
| SMS (e.g. MSG91) | OTP | | |

## Live video

| Provider | App / workspace | Owner | Notes |
|----------|-----------------|-------|-------|
| e.g. 100ms | | | |

## Domain & DNS

| Hostname | Use | DNS provider |
|----------|-----|--------------|
| | API | |
| | Web app | |

## CI / GitHub

| Secret name | Purpose |
|-------------|---------|
| | Deploy SA JSON / WIF |
| | Registry push |

---

*Update this file when a new integration is added or ownership changes.*
