# Plan revision: Phase 8 vs frontend (home + wiring)

## What changed vs the earlier combined plan

The earlier draft mixed **Phase 8 (payments)** with **frontend work (home page + routing)**. That was confusing because **Phase 8 in `docs/phases/` is defined as payments & enrollment activation**, not a marketing home page.

**Resolution:**

- **Phase 8** in this roadmap means **backend payments only** (mock-first provider, `PaymentProvider` seam, `/payments/order|verify|webhook`, idempotent enrollment). **No checkout UI** and **no home page** are required to mark Phase 8 backend complete.
- **Frontend application shell** (beautiful home, global layout, `react-router-dom`, Courses list/detail, Study Hub route, API client, CORS) is a **separate deliverable** that runs **before** Phase 8 backend payments — per your choice: **ship frontend shell first** against existing **Phase 6–7** APIs, **then** implement Phase 8 payments backend.

## Why this order fits

- Phase 6–7 already expose **public catalog** and **study hub content** endpoints; the frontend can be exercised end-to-end **without** payments.
- Payments (Phase 8) should attach to **course purchase** UX once navigation + trust + catalog are clear.

## Sequenced roadmap (recommended)

### 1) Frontend application shell (before Phase 8 backend)

**Scope:** “Beautiful + fun” **home page**, correct **information architecture** (Courses + Study Hub as first-class areas per `docs/01-system-overview.md`), and **logical wiring**:

- `react-router-dom` routes (e.g. `/`, `/courses`, `/courses/:slug`, `/courses/:courseId/study` aligned with `GET /api/v1/courses/...` and `GET /api/v1/courses/{course_id}/content`).
- `frontend/src/api/*` client using `VITE_API_URL` from `frontend/.env.example`.
- **CORS** on the API for browser dev (`http://localhost:5173`) via configurable `ALLOWED_ORIGINS` in backend settings + `CORSMiddleware` in `backend/app/main.py`.
- **Auth UX remains minimal** in this pass (public endpoints first; Bearer storage can be stubbed).

**Docs:** add a dedicated phase file (see below) and update `docs/runbook.md` with frontend commands + CORS.

### 2) Phase 8 — Payments backend (backend-only)

**Scope:** Mock-first `PaymentProvider`, orders/enrollment idempotency, tests, env examples; **no** frontend checkout requirement for completion.

### 3) Phase 8 — Checkout UI (later, optional slice)

When ready, add checkout states (loading/success/failure/retry) per `docs/phases/phase-08-payments-enrollment.md` “Frontend note”.

## Phase documentation placement

Add a new phases index entry + file:

- Proposed: [`docs/phases/phase-07b-frontend-application-shell.md`](../phases/phase-07b-frontend-application-shell.md) (name can be adjusted) **between** Phase 7 (Study Hub backend) and Phase 8 (Payments).

Update [`docs/phases/README.md`](../phases/README.md) to include this row so “where frontend lives” is explicit.

## Definition of done (split)

**Frontend shell phase**

- [ ] Home + routing + Courses + Study Hub entry wired to real APIs; CORS works locally.
- [ ] `npm run lint` + `npm run typecheck` pass.
- [ ] `docs/runbook.md` updated.

**Phase 8 backend**

- [ ] Mock payment flow + idempotent enrollment + tests.
- [ ] `docs/runbook.md` + `docs/decisions.md` updated.

---

*This file supersedes the earlier “Phase 8 + home in one lump” plan for clarity.*
