# Cursor Plan Mode — Master Guide

This file guides you to use Cursor's **Plan Mode** effectively for each implementation phase. Use this as your operational playbook.

---

## Why This Guide Exists

Cursor Plan Mode is powerful but:
- ❌ Without context, AI generates **generic code**
- ❌ Without constraints, it misses **architecture patterns**
- ❌ Without validation, it produces **untested code**
- ❌ Frontend: AI tends to generate **poor UX** without guidance

This guide gives Cursor the **right context, constraints, and validation criteria** per phase.

---

## ⚠️ CRITICAL: Frontend UI Quality Warning

**Before implementing any frontend page, you MUST consult specialized tools.**

Cursor (and all LLMs) generate **generic, poor-quality UI**. For professional UX:

1. **For UI/Design:** Use tools like:
   - **v0 (v0.dev)** — Great for React components
   - **Figma AI** — For design generation
   - **bolt.new** — For full page generation
   - **Loops** or similar AI design tools

2. **Process:**
   ```
   ┌─────────────────────────────────────────────────────────────┐
   │  Frontend Page Implementation Flow                          │
   └─────────────────────────────────────────────────────────────┘
                              ↓
   ┌─────────────────────────────────────────────────────────────┐
   │  Step 1: Ask Cursor for Page Structure                      │
   │  → "What components does the [Page Name] need?"            │
   │  → List: Header, Sidebar, Content Area, Footer, etc.       │
   └─────────────────────────────────────────────────────────────┘
                              ↓
   ┌─────────────────────────────────────────────────────────────┐
   │  Step 2: Ask Cursor for Component Types                     │
   │  → "What types of components?"                              │
   │  → Example: Card, Table, Form, Modal, Chart, etc.          │
   └─────────────────────────────────────────────────────────────┘
                              ↓
   ┌─────────────────────────────────────────────────────────────┐
   │  Step 3: Generate UI via Specialized Tool                   │
   │  → Take component list to v0/bolt.new/Figma                │
   │  → Get professional UI design                               │
   └─────────────────────────────────────────────────────────────┘
                              ↓
   ┌─────────────────────────────────────────────────────────────┐
   │  Step 4: Ask Cursor to Implement the Design                │
   │  → "Implement [Page] using this design from v0"            │
   │  → Cursor wires up the API calls and logic                  │
   └─────────────────────────────────────────────────────────────┘
   ```

3. **NEVER let Cursor generate frontend UI directly** — it will look generic and harm user experience.

---

## Phase Execution Workflow

For **each phase**, follow this 4-step process:

```
┌─────────────────────────────────────────────────────────────────┐
│  STEP 1: Load Phase Context                                     │
│  → Read the phase doc, requirement doc, and this guide         │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  STEP 2: Define Scope with Cursor                               │
│  → Use the prompt templates below for each phase               │
│  → For FRONTEND: First get structure, then use AI design tool │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  STEP 3: Execute & Validate                                     │
│  → Run linter, tests, typecheck as specified                   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│  STEP 4: Document & Mark Complete                               │
│  → Update runbook, add any issues to GitHub                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Frontend Page Implementation Guide

For each page that needs to be built, follow this process:

### When to Use This
- Phase 6: Course listing, course detail
- Phase 7: Study Hub, content player
- Phase 8: Checkout/payment page
- Phase 9: Test taking interface
- Phase 10: Live class viewer
- Phase 11: Certificate viewer
- Phase 12: Forum threads/posts
- Phase 15: Admin dashboard

### Step 1: Get Page Structure from Cursor
```
Ask Cursor: "List all components needed for the [Page Name] page"
Example output:
- Navigation (top bar with logo, nav links, user menu)
- Hero section (for landing)
- Course card (for listing)
- Sidebar (for filters)
- Content area
- Footer
```

### Step 2: Get Component Types
```
Ask Cursor: "What type of each component?"
Example:
- CourseCard: Grid layout, image, title, price, CTA button
- FilterSidebar: Accordion, checkboxes, range slider
- ContentPlayer: Video embed, progress bar, controls
```

### Step 3: Generate UI via Specialized Tool
Take the component list to one of:
- **v0.dev** — Best for React components
- **bolt.new** — Good for full pages
- **Figma AI** — If you have Figma access
- **Any AI design tool** — Your choice

Get the design/code from there.

### Step 4: Implement with Cursor
```
"Implement the [Page] using the design from [tool]. 
 Wire up API calls to: 
 - GET /api/v1/courses
 - POST /api/v1/payments/order
 etc."
```

### Why This Works
- You get **professional UI** from tools designed for it
- Cursor handles **logic, API integration, state management**
- You make **design decisions** at the right time

---

## Cursor Prompts — Phase Templates

Copy-paste these prompts into Cursor when starting each phase.

---

### Phase 2: Repo & Environment Bootstrap

```
You are building an ACCA learning platform. Your task for Phase 2 is to:

1. Create FastAPI backend skeleton with folder structure:
   - app/main.py, app/config.py
   - app/models/, app/schemas/, app/dao/, app/services/, app/controllers/
   
2. Create React + TypeScript frontend with Vite:
   - src/App.tsx, src/main.tsx
   - Basic routing setup
   
3. Create docker-compose.yml:
   - PostgreSQL 15, Redis 7
   - Health checks for both
   
4. Create .env.example files for both:
   - Backend: DATABASE_URL, REDIS_URL, JWT_SECRET, etc.
   - Frontend: VITE_API_URL
   
5. Add quality tools:
   - Backend: ruff, mypy, pytest in Makefile
   - Frontend: ESLint, Prettier in package.json

Requirements:
- Python 3.12+, Node 20+, React 18+
- FastAPI with proper app factory pattern
- Vite with React 18 + TypeScript
- All config from environment variables (pydantic-settings)

Success criteria:
- Backend: GET /health returns 200
- Frontend: npm run dev starts without errors
- Docker: docker compose up -d works
```

---

### Phase 3: Database Schema

```
Task for Phase 3: Create PostgreSQL schema with Alembic migrations

Create migrations for (in order):
1. roles, users, refresh_tokens, otp_codes, oauth_providers
2. courses, orders, enrollments
3. content_items, videos, live_classes, notes, tests
4. test_sections, questions, options
5. test_attempts, attempt_answers
6. certificates, badges, user_badges
7. forum_threads, forum_posts, forum_votes
8. user_content_progress, analytics_events, audit_logs

Requirements:
- Use SQLAlchemy 2.0 with async
- Proper indexes on: users.email (unique), courses.slug (unique), enrollments(user_id, course_id)
- Use PostgreSQL ENUM for: role names, content types, order status
- Include seed data for roles (super_admin, admin, paid_user, free_user)

Use alembic for migrations:
- alembic init alembic
- Create migration files with proper downgrades

Test by running: alembic upgrade head
```

---

### Phase 4: Backend Core

```
Phase 4: Build backend architecture foundation

1. Create base dependencies:
   - get_db() → AsyncSession
   - get_current_user() optional and required variants
   - PaginatedResponse[T] generic wrapper

2. Create base patterns:
   - BaseDAO with common CRUD
   - Service layer skeleton
   - Error handling (standard error response format)

3. Implement:
   - app/main.py with app factory
   - Exception handlers for validation, auth, not found
   - Request ID middleware for logging

Requirements:
- All async (asyncpg)
- Proper dependency injection
- Config from pydantic-settings

Test: Create a simple /api/v1/ping endpoint that returns {status: ok}
```

---

### Phase 5: Authentication

```
Phase 5: Full authentication system

Build all auth endpoints:
- POST /api/v1/auth/register → create user, send verification OTP
- POST /api/v1/auth/verify-email → verify email, mark user verified
- POST /api/v1/auth/login → password check, issue tokens
- POST /api/v1/auth/refresh → rotate refresh token
- POST /api/v1/auth/logout → revoke refresh token
- GET /api/v1/auth/google → redirect to Google OAuth
- GET /api/v1/auth/google/callback → handle OAuth callback
- POST /api/v1/auth/otp/request → send OTP (email or SMS)
- POST /api/v1/auth/otp/verify → verify OTP and issue tokens
- POST /api/v1/auth/password/forgot → send reset OTP
- POST /api/v1/auth/password/reset → verify OTP, reset password

Implement:
- Argon2 password hashing
- JWT access token (RS256, 15 min)
- Refresh token in DB with hash, rotation on use
- HttpOnly Secure SameSite=Strict cookie for refresh
- Rate limiting on /auth/* (5 req/min per IP)
- require_role() dependency for role checking

Database tables already exist from Phase 3.

Test: Register → verify → login → refresh → logout flow works
```

---

### Phase 6: Courses & Enrollment

```
Phase 6: Courses module with enrollment

1. Course listing:
   - GET /api/v1/courses?page=1&page_size=20&sort=price&category=...
   - Public (no auth required)
   - Include is_enrolled for authenticated users

2. Course detail:
   - GET /api/v1/courses/:slug
   - Include course outline (content_items)
   - Mark which items are free vs paid
   - is_enrolled: true/false for authenticated users

3. Enrollment check:
   - Create check_content_access(content_id, user) service
   - Create require_enrollment(course_id) dependency

4. Admin CRUD (minimal):
   - POST /api/v1/admin/courses
   - PATCH /api/v1/admin/courses/:id
   - DELETE /api/v1/admin/courses/:id

Requirements:
- Proper pagination with total/total_pages
- Cache course listings (5 min TTL)
- SEO-friendly slugs

Test: Guest sees courses, logged-in sees enrollment status
```

---

### Phase 7: Study Hub

```
Phase 7: Study Hub content module

1. Content tree:
   - GET /api/v1/courses/:course_id/content
   - Returns tree structure with titles, types
   - Filter by access (guest sees titles, enrolled sees full)

2. Content access:
   - GET /api/v1/content/:id
   - Apply access check: free → all registered, paid → enrolled
   - Return 401 for guests on protected content

3. Content types:
   - GET /api/v1/content/:id/video → YouTube embed URL
   - GET /api/v1/content/:id/note → rich text or signed PDF URL
   - GET /api/v1/content/:id/live → status, join URL/token if enrolled

4. Progress tracking:
   - PATCH /api/v1/content/:id/progress
   - Update user_content_progress
   - Frontend sends every ~30s

5. Admin:
   - CRUD for content_items + child tables
   - Attach videos, notes, live, tests to content

Test: Enrolled user can access paid content, guest gets 401
```

---

### Phase 8: Payments

```
Phase 8: Payment & enrollment activation

1. Create order:
   - POST /api/v1/payments/order
   - Create Razorpay order, store in orders table
   - Return order_id, amount for client checkout

2. Verify payment:
   - POST /api/v1/payments/verify
   - Validate Razorpay signature
   - Update order status → paid
   - Create enrollment (unique per user/course)

3. Webhook:
   - POST /api/v1/payments/webhook/razorpay
   - Verify webhook signature
   - Idempotent: if already paid, return success
   - Create enrollment if not exists

4. Enrollment query:
   - is_active = true AND (expires_at IS NULL OR expires_at > NOW())

Requirements:
- Server-side signature verification (never trust client)
- Idempotent webhook handling
- Unique constraint prevents duplicate enrollments

Test: Create order → mock payment → verify → enrollment created
```

---

### Phase 9: Tests Engine

```
Phase 9: MCQ / Mock test engine

1. Admin APIs:
   - POST /api/v1/admin/tests → create test with sections
   - POST /api/v1/admin/tests/:id/questions → add questions
   - Support question types: single choice, multiple choice
   - Set marks, negative marking if applicable

2. User APIs:
   - GET /api/v1/content/:id/test → get test (questions for authorized)
   - POST /api/v1/tests/:id/attempts/start → create attempt, status=in_progress
   - POST /api/v1/attempts/:id/answer → save answer (auto-save)
   - POST /api/v1/attempts/:id/submit → calculate score
   - GET /api/v1/attempts/:id → get result/analysis
   - GET /api/v1/attempts/:id/review → question-by-question review
   - GET /api/v1/tests/:id/leaderboard → ranked by score

3. Scoring:
   - Calculate total marks from answers
   - Apply negative marking if configured
   - Compute percentage, pass/fail based on pass_percentage

4. Pause/Resume:
   - If allows_pause=true, attempt stays in_progress
   - On resume, compute elapsed from server time

Requirements:
- Questions randomized if shuffle_questions=true
- Max attempts enforced
- Server-authoritative timing (no client-side timer)

Test: Full attempt lifecycle: start → answer → submit → score
```

---

### Phase 10: Live Classes

```
Phase 10: Live video integration with 100ms

1. Admin:
   - POST /api/v1/admin/content/:id/live → create room via 100ms API
   - PATCH /api/v1/admin/live/:id/status → update status
   - POST /api/v1/admin/live/:id/token → generate instructor token
   - Store provider_room_id, join_url, host_url

2. User:
   - GET /api/v1/content/:id/live
   - Check enrollment
   - If enrolled, return join token from 100ms
   - Return status (scheduled/live/ended), scheduled_at

3. Flow:
   - Schedule → create room (status: scheduled)
   - 30 min before: reminder job (Phase 16)
   - When live: status = live
   - When ended: status = ended, store recording_url

4. Integration:
   - Implement LiveProvider interface
   - 100ms adapter: create_room(), get_token()
   - Never expose host token to students

Test: Enrolled user gets join token, non-enrolled gets 403
```

---

### Phase 11: Certificates & Badges

```
Phase 11: Certificates and badges

1. Certificate trigger:
   - Course completion: all content_items in course have progress=completed
   - Test pass: test_attempt.percentage >= test.pass_percentage

2. Generation job (async):
   - Use WeasyPrint to generate PDF from HTML template
   - Upload to GCS, get public URL
   - Generate QR code pointing to verify URL
   - Store in certificates table with verification_code

3. Verification:
   - GET /api/v1/certificates/verify/:code (public, no auth)
   - Return: user_name, course/test name, issued_at
   - If revoked, return {valid: false, reason: "revoked"}

4. Badges:
   - badges table with trigger_type, trigger_value
   - Background job evaluates rules after enrollment/test
   - Insert user_badges, send notification

Requirements:
- Idempotent: no duplicate certs for same achievement
- Handle generation failures with retry

Test: Complete course → certificate generated → verify works
```

---

### Phase 12: Forum

```
Phase 12: Forum / Q&A

1. Threads:
   - GET /api/v1/forum/threads?course_id=...&content_id=...
   - POST /api/v1/forum/threads (auth required)
   - PATCH /api/v1/forum/threads/:id (author or admin)
   - DELETE → soft delete (set is_deleted, mask in response)

2. Posts:
   - GET /api/v1/forum/threads/:id/posts
   - POST /api/v1/forum/threads/:id/posts
   - PATCH /api/v1/forum/posts/:id/accept (thread author only)

3. Voting:
   - POST /api/v1/forum/posts/:id/vote
   - One vote per user per post
   - Update upvote/downvote count

4. Admin:
   - Pin/lock threads
   - Delete posts (soft delete)
   - All admin actions → audit_logs

Requirements:
- Guests: read-only
- Registered: post, reply, vote
- Soft delete: mask body in response

Test: Create thread → reply → vote → accept answer
```

---

### Phase 13: Caching

```
Phase 13: Redis caching implementation

1. Add Redis client:
   - Connect in FastAPI lifespan
   - Use redis.asyncio

2. Implement cache patterns:
   - courses:list:{page}:{filters} → 5 min TTL
   - courses:detail:{slug} → 5 min TTL
   - content:tree:{course_id} → 5 min TTL
   - test:questions:{test_id} → 1 hour TTL
   - leaderboard:{test_id} → 2 min TTL
   - forum:threads:{course_id} → 2 min TTL

3. Invalidation:
   - On course update → delete courses:detail:{slug}, courses:list:*
   - On content update → delete content:tree:{course_id}

4. Forbidden:
   - Never cache: OTP, refresh tokens, payment orders
   - Never cache per-request auth decisions

Requirements:
- Cache-aside pattern (check cache, on miss load DB)
- Graceful fallback if Redis unavailable

Test: Request course → cache hit on second request
```

---

### Phase 14: Observability & Security

```
Phase 14: Logging, security hardening

1. Structured logging:
   - Use structlog with JSON output
   - Fields: event, user_id, request_id, path, method, duration_ms
   - Request ID middleware
   - Never log: passwords, OTPs, tokens, card data

2. Rate limiting:
   - /auth/* → 5 req/min per IP
   - OTP endpoints → 3 req/10min per identifier
   - General API → 100 req/min
   - Use Redis counters

3. Security:
   - CORS allowlist only
   - Input validation via Pydantic
   - File upload: MIME check, size limit (10MB)
   - Audit logs for admin actions

4. Security headers:
   - Configure in main.py or at Load Balancer

Test: Verify PII not in logs, rate limiting works
```

---

### Phase 15: Analytics & Admin

```
Phase 15: Admin APIs and analytics

1. Analytics events:
   - Emit from: video progress, test submit, payment, forum create
   - Event table: analytics_events

2. Admin endpoints:
   - GET /api/v1/admin/analytics/revenue?from=...&to=...
   - GET /api/v1/admin/analytics/enrollments
   - GET /api/v1/admin/analytics/tests
   - GET /api/v1/admin/analytics/video-watch
   - GET /api/v1/admin/analytics/forum

3. User management:
   - GET /api/v1/admin/users
   - PATCH /api/v1/admin/users/:id (role change, verify)
   - DELETE /api/v1/admin/users/:id (soft delete)

4. Cache analytics:
   - Cache dashboard data (5 min TTL)
   - Invalidate on new events

Requirements:
- Revenue numbers match paid orders
- Access: admin only

Test: Admin can see all metrics, regular user gets 403
```

---

### Phase 16: Testing & CI/CD

```
Phase 16: Testing infrastructure and CI/CD

1. Unit tests:
   - pytest for all services
   - JWT/OTP helpers
   - Mock DAOs for service tests
   - Target: 80%+ coverage

2. Integration tests:
   - FastAPI TestClient + ephemeral Postgres
   - Auth flows, content gating, payment mock
   - Target: 70%+ coverage

3. E2E tests (Playwright):
   - Signup → verify → login
   - Browse courses → purchase → access content
   - Take test → submit → view result
   - Forum post → reply → vote

4. CI pipeline:
   - PR: ruff, mypy, pytest, npm run lint, npm run typecheck
   - Main: build Docker, push to registry, deploy to staging

5. Deploy:
   - Cloud Build triggers on main
   - Migrations run before traffic
   - Smoke test health endpoint
   - Rollback: use previous revision

Test: Full CI pipeline green, E2E tests pass on staging
```

---

## Cursor Tips & Tricks

### Context Selection
- Select the **relevant requirement file** (e.g., 05-api-layer.md) before prompting
- Select **phase doc** for scope
- Reference **runbook** for commands

### Validation Checklist
After Cursor generates code, always:
1. ✅ Run `ruff check .` (Python)
2. ✅ Run `mypy .` (Python)
3. ✅ Run `npm run lint` + `npm run typecheck` (Frontend)
4. ✅ Run tests: `pytest` or `npm test`
5. ✅ Check `.env.example` updated with new config vars

### Iteration Strategy
- **First prompt:** Full scope as above
- **Iterate:** "Refactor to use dependency injection" or "Add error handling for X"
- **Never:** Ask for everything at once — break into phases

### ⚠️ Frontend-Specific Rules
- **NEVER accept generated UI directly** — always use v0/bolt.new/Figma
- **ALWAYS ask for page structure first** before generating design
- **Use TypeScript** — no plain JavaScript
- **Use Tailwind CSS** or your chosen styling solution consistently
- **Mobile-first** — test responsive breakpoints

---

## Files to Keep Updated

| File | When to Update |
|------|----------------|
| `runbook.md` | New commands, issues found |
| `decisions.md` | Any new decisions made |
| `.env.example` | New config variables |
| GitHub Issues | Blockers, technical debt |

---

## Success Metrics

| Phase | Metric |
|-------|--------|
| 2 | Health check passes |
| 3 | Schema created, migrations work |
| 5 | Full auth flow tested |
| 6 | Course listing + enrollment works |
| 8 | Payment → enrollment flow works |
| 9 | Test start → submit → score works |
| 16 | CI green, E2E pass |

---

*Last updated: 2026-04-08*