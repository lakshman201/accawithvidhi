# Runbook — local dev, deploy, troubleshoot

Goal: anyone on the team can operate the system without private knowledge.

---

## Phase 0 baseline governance

### Branch protection policy

- Protect `main` from direct pushes.
- Require pull requests for all merges into `main`.
- Require at least 1 approval before merge.
- Require conversation resolution before merge.
- Require branch to be up to date before merge.

### Required CI checks on `main`

Workflow: [.github/workflows/ci.yml](.github/workflows/ci.yml) (runs on push/PR to `main` and `develop`).

| Check | Command in CI |
|-------|----------------|
| Frontend lint | `npm run lint` |
| Frontend typecheck | `npm run typecheck` |
| Frontend unit tests | `npm run test` (Vitest); deps via `npm ci` |
| Backend lint | `ruff check .` |
| Backend typecheck | `mypy app` |
| Backend unit tests | `pytest tests/unit` |
| Backend integration | Service `postgres:15`, `DATABASE_URL` → `127.0.0.1:5432`, `alembic upgrade head`, then `pytest tests/integration` |

Run integration tests locally: start Postgres (`docker compose up -d postgres`), set `DATABASE_URL` to match, migrate, then `PYTHONPATH=. pytest tests/integration -q`.

If a `develop` branch is actively used, mirror the same rules on `develop`.

### Source-of-truth policy

When requirements differ, resolve and document in this order:

1. `Requirements_spec.md`
2. `docs/` requirement-area files
3. `docs/phases/` execution files
4. ADR entries in `docs/decisions.md` for explicit choices

### Authentication (Phase 5)

See [auth-implementation.md](auth-implementation.md) for routes, env vars, Google OAuth setup, and security notes.

### Courses & enrollment (Phase 6)

- **Public (no auth):** `GET /api/v1/courses` — paginated catalog (`page`, `page_size`, `sort`: `newest` | `oldest` | `price_asc` | `price_desc`, optional `category`, `tag`). Only **published** courses are listed.
- **Public (optional Bearer):** `GET /api/v1/courses/{slug}` — detail + outline; `is_enrolled` is `null` for guests, boolean when authenticated.
- **Admin** (`admin` or `super_admin`, Bearer required): `POST /api/v1/admin/courses`, `PATCH /api/v1/admin/courses/{id}`, `DELETE /api/v1/admin/courses/{id}`, `POST .../publish`, `POST .../thumbnail` (JSON body `{ "thumbnail_url": "..." }`). Delete returns **409** if the course still has content items (remove content in a later phase or manually first).
- **Access helpers (Study Hub prep):** `app.services.access_service.check_content_access` and `require_enrollment` — paid items require enrollment; free items require a logged-in user; guests get **401**, authenticated without access get **403** for paid content.
- **Migration:** `0003_course_metadata` adds `category`, `tags` (PostgreSQL `text[]`), `thumbnail_url`, `created_by` on `courses`.

```bash
cd backend && alembic upgrade head
PYTHONPATH=. pytest tests/integration/test_courses_flow.py -q
```

### Study Hub content module (Phase 7)

- **Catalog tree:** `GET /api/v1/courses/{course_id}/content` returns ordered content nodes (`id`, `title`, `content_type`, `is_free`, `can_access`).
- **Gated content endpoints:** `GET /api/v1/content/{id}`, `GET /api/v1/content/{id}/video`, `GET /api/v1/content/{id}/note`, `GET /api/v1/content/{id}/live`.
- **Progress updates:** `PATCH /api/v1/content/{id}/progress` with body `{ "progress_percent": 0..100 }`; upserts `user_content_progress` and marks `is_completed=true` at 100.
- **Admin content management** (`admin` / `super_admin`): `POST/PATCH/DELETE /api/v1/admin/content{...}` plus `POST /api/v1/admin/content/{id}/video|note|live`.
- **Access rule recap:** guests see tree titles but cannot fetch content payloads (`401`); authenticated non-enrolled users get `403` for paid items.

```bash
cd backend
PYTHONPATH=. pytest tests/integration/test_study_hub_flow.py -q
PYTHONPATH=. pytest tests/ -q
```

### Frontend application shell (Phase 7b)

- **SPA routes:** `/` (home), `/courses`, `/courses/:slug` (detail), **`/courses/:slug/checkout`** (mock payment checkout — register this route **before** `/courses/:slug` so the path matches correctly), `/study` (Study Hub picker), `/courses/:courseId/study` (tree for numeric `course_id`). Source: [frontend/src/App.tsx](frontend/src/App.tsx).
- **API client:** `VITE_API_URL` must point at the API prefix (e.g. `http://localhost:8000/api/v1`) — see [frontend/.env.example](frontend/.env.example).
- **CORS:** Backend `CORS_ALLOWED_ORIGINS` ([backend/app/config.py](backend/app/config.py)) lists allowed browser origins; defaults include `http://localhost:5173` and `http://127.0.0.1:5173`. Set explicitly in production.
- **Optional auth:** `localStorage` key `access_token` is read when present for future Bearer calls ([frontend/src/api/client.ts](frontend/src/api/client.ts)).

```bash
cd frontend && npm install && npm run dev
# In another terminal:
cd backend && uvicorn app.main:app --reload --port 8000
```

```bash
cd frontend && npm run lint && npm run typecheck && npm run test
```

- **Frontend unit tests:** Vitest + Testing Library ([frontend/vite.config.ts](frontend/vite.config.ts), setup [frontend/src/test/setup.ts](frontend/src/test/setup.ts)). Covers checkout flow and course-detail CTAs ([frontend/src/pages/CheckoutPage.test.tsx](frontend/src/pages/CheckoutPage.test.tsx), [frontend/src/pages/CourseDetailPage.test.tsx](frontend/src/pages/CourseDetailPage.test.tsx)). Use `npm run test:watch` during development.

### Payments & enrollment activation (Phase 8)

- **Create order (auth required):** `POST /api/v1/payments/order` with body `{ "course_id": <id>, "gateway": "mock" }`.
- **Verify payment (auth required):** `POST /api/v1/payments/verify` with body `{ "order_id", "gateway_payment_id", "signature" }`.
- **Webhook backup (public):** `POST /api/v1/payments/webhook/mock` with body `{ "event", "gateway_order_id", "gateway_payment_id", "signature" }`.
- **Idempotency:** both verify and webhook paths activate enrollment exactly once per user+course; duplicate webhook does not create duplicate active enrollments.
- **Mock signature contract:** `HMAC_SHA256("{gateway_order_id}|{gateway_payment_id}", PAYMENT_MOCK_SECRET)`.
- **Env vars:** `PAYMENT_MOCK_SECRET`, `PAYMENT_WEBHOOK_SECRET` (webhook secret reserved for production provider adapters).

```bash
cd backend
PYTHONPATH=. pytest tests/integration/test_payments_flow.py -q
```

### Backend layout (Phase 4)

- **Routers:** `backend/app/controllers/` — thin HTTP handlers; include sub-routers from `create_app` via `APIRouter` under `settings.api_prefix` (`/api/v1`).
- **Services:** `backend/app/services/` — business rules; call DAOs, not raw SQL in routers.
- **DAOs:** `backend/app/dao/` — SQLAlchemy access; subclass `BaseDAO` where it helps.
- **DTOs:** `backend/app/schemas/` — Pydantic request/response models; use `PaginatedResponse[T]` for list endpoints.
- **DB session:** inject with `Depends(get_db)` from `app.dependencies.db`.
- **Errors:** JSON shape `{"error": {"code", "message", "request_id"}}`; `X-Request-ID` header is set on every response.

---

## Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Docker | 24+ | docker.com/download |
| Python | 3.12+ | python.org/downloads |
| Node.js | 20+ LTS | nodejs.org |
| GCP CLI | Latest | `brew install google-cloud-sdk` |

---

## Local Development — Quick Start

```bash
# 1. Clone repo
git clone https://github.com/your-org/eduportal.git
cd eduportal

# 2. Setup backend
cd backend
cp .env.example .env
# Edit .env with your local values (see .env.example for keys needed)

# 3. Setup frontend
cd ../frontend
cp .env.example .env
# Set VITE_API_URL=http://localhost:8000

# 4. Start local infrastructure (Postgres + Redis)
cd ..
docker compose up -d

# 5. Run backend migrations
cd backend
pip install -r requirements.txt
alembic upgrade head

# 6. Run backend
uvicorn app.main:app --reload --port 8000

# 7. Run frontend (new terminal)
cd frontend
npm install
npm run dev
```

---

## Project Structure

```
eduportal/
├── backend/          # FastAPI application
│   ├── app/
│   │   ├── main.py           # FastAPI app entry
│   │   ├── config.py         # Configuration
│   │   ├── models/           # SQLAlchemy models
│   │   ├── schemas/          # Pydantic DTOs
│   │   ├── dao/              # Data access
│   │   ├── services/        # Business logic
│   │   ├── controllers/     # API routes
│   │   └── tests/            # Test suite
│   ├── alembic/              # DB migrations
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/         # React + TypeScript (Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/              # API client
│   │   └── App.tsx
│   ├── package.json
│   └── .env.example
│
├── docker-compose.yml  # Local infra
└── docs/            # Documentation
```

---

## URLs (Local)

| Service | URL |
|---------|-----|
| API | http://localhost:8000 |
| API docs (Swagger) | http://localhost:8000/docs |
| API docs (ReDoc) | http://localhost:8000/redoc |
| Frontend | http://localhost:5173 |

---

## Database Commands

```bash
# Run migrations
cd backend
alembic upgrade head

# Create new migration
alembic revision --autogenerate -m "description"

# Rollback one migration
alembic downgrade -1

# Reset database (dev only!)
alembic downgrade base
alembic upgrade head
```

---

## Testing Commands

```bash
# Backend tests
cd backend
pytest                    # Run all
pytest -v                 # Verbose
pytest --cov              # Coverage

# Frontend tests
cd frontend
npm test                  # Run tests
npm run lint             # Lint
npm run typecheck        # TypeScript check
```

---

## Common Issues

| Symptom | Likely Cause | Fix |
|---------|--------------|-----|
| `Connection refused` to DB | Postgres not running | `docker compose ps` → if down: `docker compose up -d` |
| Redis connection error | Redis not running | `docker compose up -d redis` |
| 401 on all routes | Token expired | Re-login; check cookie domain in .env |
| CORS errors | Frontend not in allowed origins | Check `ALLOWED_ORIGINS` in backend .env |
| Migration error | Schema out of sync | `alembic upgrade head` |
| Port in use | Another process on port | `lsof -i :8000` to find, then kill |

---

## Development Workflow

### Feature Development
```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes, test locally
# ... work ...

# Run tests before commit
cd backend && pytest
cd frontend && npm run lint

# Commit and push
git add . && git commit -m "feat: my feature" && git push
```

### Code Quality Gates
- Python: Must pass `ruff check .` and `mypy .`
- Frontend: Must pass `npm run lint` and `npm run typecheck`

---

## Deploy (Staging)

**Trigger:** Push to `develop` branch or tag `v*.*.*-staging`

**Pipeline (Cloud Build):**
1. Run lint + tests
2. Build Docker image → Artifact Registry
3. Deploy to Cloud Run staging
4. Run migrations as part of deploy
5. Smoke test health endpoint

**Manual deploy:**
```bash
gcloud run deploy eduportal-api-staging \
  --image gcr.io/PROJECT_ID/eduportal: TAG \
  --region asia-south1 \
  --allow-unauthenticated
```

---

## Deploy (Production)

**Trigger:** Merge to `main` + tag `v*.*.*`

**Pipeline:**
1. All staging checks pass
2. Build image → Artifact Registry
3. Deploy to Cloud Run production
4. Run migrations (before traffic shift)
5. Verify health endpoint

**Rollback:**
```bash
# List revisions
gcloud run revisions list --service eduportal-api-prod

# Rollback to previous
gcloud run traffic serve eduportal-api-prod \
  --traffic=100=eduportal-api-prod-00001-ABC
```

---

## Logs (Production)

### GCP Cloud Logging

**Filter by service:**
```sql
resource.type="cloud_run_revision"
resource.labels.service="eduportal-api-prod"
```

**Filter by level:**
```sql
severity>=WARNING
```

**Common queries:**
```sql
# API errors
resource.type="cloud_run_revision" 
jsonPayload.level="ERROR"

# Slow requests
resource.type="cloud_run_revision"
jsonPayload.duration_ms>1000
```

**Log dashboard URL:** (fill after GCP setup)

---

## Monitoring

| Metric | Dashboard | Alert threshold |
|--------|-----------|-----------------|
| API latency p99 | Cloud Monitoring | > 500ms |
| Error rate | Cloud Monitoring | > 1% |
| CPU usage | Cloud Monitoring | > 80% |
| Memory | Cloud Monitoring | > 90% |

---

## On-Call / Escalation

| Role | Name | Contact |
|------|------|---------|
| Primary | — | — |
| Secondary | — | — |

**Escalation path:** Primary → Secondary → Tech Lead

---

## Secrets Management

| Secret | Location | Rotation |
|--------|----------|----------|
| Database URL | GCP Secret Manager | Via Terraform |
| JWT keys | GCP Secret Manager | 90 days |
| Payment keys | GCP Secret Manager | Per vendor |
| API keys | GCP Secret Manager | As needed |

**Local development:** Keys go in `.env` (never commit!)

---

*Last updated: 2026-04-08*