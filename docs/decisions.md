# Architecture & product decisions (ADR-style)

Short records of decisions that are hard to infer from code. Use one block per decision.

---

## Template

```
### ADR-NNN: Short title
- **Date:** YYYY-MM-DD
- **Status:** proposed | accepted | superseded
- **Context:** What problem or fork?
- **Decision:** What we chose.
- **Consequences:** Trade-offs, follow-up work.
```

---

### ADR-000: Team working agreements baseline
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Phase 0 requires shared standards before implementation begins, so contributors follow one policy for quality and collaboration.
- **Decision:**
  - Python quality stack: `ruff` (lint/format), `mypy` (typecheck), `pytest` (tests).
  - TypeScript quality stack: ESLint + Prettier + TypeScript typecheck.
  - Commit style: Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
  - Source of truth order: `Requirements_spec.md` + `docs/` requirement files + `docs/phases/`.
- **Consequences:**
  - ✅ Reviews become faster because style and tool expectations are predictable.
  - ✅ CI checks can be standardized early.
  - ⚠️ Tooling versions and exact commands are finalized in Phase 2 bootstrap.

---

### ADR-001: Payment Gateway Selection
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Need a payment gateway for course purchases with India focus, good developer experience, and reasonable fees.
- **Decision:** Use **Razorpay** as primary payment gateway. Implement behind `PaymentProvider` interface with Razorpay adapter.
- **Consequences:** 
  - ✅ Indian payment methods (UPI, cards, netbanking) well-supported
  - ✅ Good webhook support for idempotent processing
  - ⚠️ Alternative: Cashfree if Razorpay pricing/approval issues arise

---

### ADR-002: Live Video Provider Selection
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Need live class functionality with low latency, recording capability, and React SDK for frontend.
- **Decision:** Use **100ms** as primary live video provider. Implement behind `LiveProvider` interface with 100ms adapter.
- **Consequences:**
  - ✅ React SDK available
  - ✅ Good recording + playback
  - ⚠️ Alternative: Agora if 100ms has region/quality issues in India

---

### ADR-003: Email Service Provider
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Need transactional email for OTPs, password reset, enrollment confirmation.
- **Decision:** Use **SendGrid** as email provider. Implement behind `EmailProvider` interface.
- **Consequences:**
  - ✅ Reliable deliverability
  - ✅ Good API
  - ⚠️ Alternative: SES if cost becomes issue at scale

---

### ADR-004: SMS Service Provider
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Need SMS OTP for login, primarily India market.
- **Decision:** Use **MSG91** as SMS provider. Implement behind `SmsProvider` interface.
- **Consequences:**
  - ✅ Good India coverage and pricing
  - ⚠️ Alternative: Twilio for international expansion

---

### ADR-005: Rich Text Editor
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Need rich text for forum posts, notes, course descriptions.
- **Decision:** Use **Tiptap** as rich text editor. React wrapper with headless design for custom styling.
- **Consequences:**
  - ✅ Highly customizable
  - ✅ Good for React
  - ⚠️ Quill simpler if quick MVP needed

---

### ADR-006: PDF Certificate Generation
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Need to generate PDF certificates with QR code for verification.
- **Decision:** Use **WeasyPrint** for PDF generation from HTML/CSS template.
- **Consequences:**
  - ✅ Python-native
  - ✅ Good template support
  - ⚠️ Requires wkhtmltopdf dependency in Docker

---

### ADR-007: Search Implementation
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Need search across courses, forum, content. MVP should be simple.
- **Decision:** Use **PostgreSQL Full-Text Search (tsvector + GIN)** for MVP. Implement behind `SearchProvider` interface.
- **Consequences:**
  - ✅ No external service needed
  - ⚠️ Revisit Typesense/Algolia if search becomes complex or slow

---

### ADR-008: API error JSON envelope
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Clients need a single error shape; FastAPI and Starlette use different `HTTPException` classes (404 and similar use Starlette’s).
- **Decision:** Return `{"error": {"code", "message", "request_id"}}` for app errors, validation errors, and HTTP errors; register handlers for both `fastapi.exceptions.HTTPException` and `starlette.exceptions.HTTPException`; attach `X-Request-ID` on responses via middleware.
- **Consequences:**
  - ✅ Consistent frontend parsing for 4xx/5xx and 422.
  - ⚠️ Must keep both exception handlers in sync when adjusting error behavior.

---

### ADR-009: JWT signing algorithm for access tokens (Phase 5)
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Product text prefers RS256 and short-lived access JWTs; we need a working implementation before key management in GCP is finalized.
- **Decision:** Ship **HS256** with a long random `JWT_SECRET` (≥32 chars). Document migration path to **RS256** with key pair in Secret Manager for production hardening.
- **Consequences:**
  - ✅ Simpler local and early staging setup.
  - ⚠️ Symmetric secret rotation requires coordinated JWT invalidation or short TTL (already 15 minutes).

---

### ADR-010: Phase 6 course catalog, admin lifecycle, and content access gates
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Phase 6 needs a stable public catalog, admin CRUD for testing, and shared rules for later Study Hub routes (`check_content_access`, enrollment checks) with correct **401 vs 403** semantics.
- **Decision:**
  - Public listing shows only `is_published` courses; filters use **exact** `category` and PostgreSQL **array contains** for a single `tag` query parameter.
  - Course outline exposes `can_access` per item: authenticated users can open free nodes without purchase; paid nodes require active enrollment (guests never get `can_access` on outline items).
  - Admin **delete** is rejected with **409** when `content_items` still reference the course (avoids deep FK cascade in MVP).
  - `AsyncSession.delete` in SQLAlchemy 2.0.44+ is **awaited** in `BaseDAO.delete` (async API).
- **Consequences:**
  - Frontend can rely on list/detail shapes until Phase 7 content tree endpoints land.
  - Full “delete course with cascade” can be added later with explicit ordered deletes or DB-level `ON DELETE CASCADE`.

---

### ADR-011: Study Hub access and progress contracts (Phase 7)
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Study Hub routes need one shared gate for free/paid content, stable tree/detail contracts, and progress persistence safe for frequent frontend pings.
- **Decision:**
  - Keep `check_content_access` as the single guard for `/content/{id}` and typed endpoints (`/video`, `/note`, `/live`) to enforce 401 (guest) vs 403 (authenticated but not enrolled for paid).
  - Keep tree endpoint visible to guests (`/courses/{course_id}/content`) but return `can_access=false` for guests and for non-enrolled paid nodes.
  - Implement progress writes as upsert on `user_content_progress` keyed by `(user_id, content_item_id)` to make retries/idempotent updates safe.
  - Defer private signed PDF URLs; current note payload returns stored `pdf_url` until storage-signing integration phase.
- **Consequences:**
  - Backend contracts are ready for frontend Study Hub work in the next step.
  - PDF access hardening remains a known gap until cloud object storage and signing is integrated.

### ADR-012: CORS defaults for local SPA (Phase 7b)
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** The Vite React app calls the FastAPI API from another origin; browsers require CORS headers for credentials-capable flows later.
- **Decision:** Enable `CORSMiddleware` when `cors_allowed_origins` is non-empty; default to `http://localhost:5173` and `http://127.0.0.1:5173` for developer convenience; production must set explicit origins via env.
- **Consequences:**
  - Local dev works without extra `.env` for typical Vite ports.
  - **Production:** must set `CORS_ALLOWED_ORIGINS` to real frontend origins only.

---

### ADR-013: Payments mock-first adapter with idempotent enrollment activation (Phase 8)
- **Date:** 2026-04-08
- **Status:** accepted
- **Context:** Phase 8 requires purchase → verify → enrollment activation before real gateway rollout; we need deterministic integration tests and safe webhook retries.
- **Decision:**
  - Implement `POST /payments/order`, `POST /payments/verify`, and `POST /payments/webhook/{gateway}` with a **mock gateway** first.
  - Use HMAC-SHA256 signature on payload `"{gateway_order_id}|{gateway_payment_id}"` with `PAYMENT_MOCK_SECRET`.
  - Treat webhook and verify as **idempotent**: when order is already `paid`, enrollment activation is no-op if active enrollment already exists.
  - Keep `PAYMENT_WEBHOOK_SECRET` in config/env for production adapter migration (Razorpay-ready shape).
- **Consequences:**
  - ✅ Backend payment/enrollment flow can be validated now without external gateway calls.
  - ✅ Duplicate webhook delivery does not create duplicate enrollments.
  - ⚠️ Real provider adapter/signature verification still needed for production checkout.

*Add new decisions above this line. Use sequential numbering.*
