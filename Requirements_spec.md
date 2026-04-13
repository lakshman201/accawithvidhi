# EduPortal — Full Requirements Specification
**Domain:** Finance / CA / MBA  
**Stack:** Python (FastAPI) · TypeScript + React · PostgreSQL · GCP  
**Version:** 1.0 — Initial Draft

---

## Table of Contents
1. System Overview
2. User Roles & Permissions
3. Authentication System
4. Data Models
5. API Layer (DTOs · DAOs · Controllers · Services)
6. Study Hub Module
7. Courses Module
8. Live Video System
9. Payment & Enrollment
10. Certificates & Badges
11. Forum / Q&A
12. Admin Dashboard & Analytics
13. Caching Strategy
14. Logging Strategy
15. Testing Plan
16. Background Jobs
17. Security
18. GCP Infrastructure
19. Open Decisions

---

## 1. System Overview

The platform has two top-level sections visible in navigation:

**Courses** — Browse courses, view pricing, purchase, manage enrollment.  
**Study Hub** — Access all study material: videos, live classes, notes, MCQ tests, mock tests.

Free users (no purchase) can access content explicitly marked as free. Paid users (enrolled) get full access to their purchased course's content. Admins manage all content and users.

---

## 2. User Roles & Permissions

### Role Hierarchy
```
super_admin
    └── admin
            └── paid_user (enrolled)
                    └── free_user (registered, not enrolled)
                            └── guest (unauthenticated)
```

### Permissions Matrix

| Action | guest | free_user | paid_user | admin | super_admin |
|---|---|---|---|---|---|
| Browse course listings | ✓ | ✓ | ✓ | ✓ | ✓ |
| View free videos/notes | ✓ | ✓ | ✓ | ✓ | ✓ |
| Access paid content | ✗ | ✗ | own courses only | ✓ | ✓ |
| Join live classes | ✗ | ✗ | enrolled only | ✓ | ✓ |
| Take MCQ / mock tests | ✗ | free tests only | ✓ | ✓ | ✓ |
| Post in forum | ✗ | ✓ | ✓ | ✓ | ✓ |
| Download notes PDF | ✗ | free only | enrolled only | ✓ | ✓ |
| Create/edit courses | ✗ | ✗ | ✗ | ✓ | ✓ |
| Manage all admins | ✗ | ✗ | ✗ | ✗ | ✓ |
| View analytics | ✗ | ✗ | ✗ | own content | ✓ |
| Issue/revoke certs | ✗ | ✗ | ✗ | ✓ | ✓ |
| Moderate forum | ✗ | ✗ | ✗ | ✓ | ✓ |

### Role Model (DB)
```sql
roles: id, name ENUM('super_admin','admin','paid_user','free_user'), description

users: id UUID PK, email, password_hash, phone, name,
       role_id FK → roles, is_active BOOL, is_verified BOOL,
       google_sub VARCHAR,           -- Google OAuth subject
       created_at, updated_at, last_login_at
```

---

## 3. Authentication System

### Methods Supported
- Email + password (with email OTP verification on signup)
- Google OAuth 2.0
- SMS OTP (login or phone verification)
- Email OTP (magic link / OTP login)

### Token Strategy
- **Access token:** JWT, short-lived (15 minutes), signed with RS256
- **Refresh token:** opaque UUID, stored in DB, 30-day expiry, rotated on every use
- Refresh token stored as `HttpOnly; Secure; SameSite=Strict` cookie
- Access token sent as `Authorization: Bearer <token>` header

### Auth Tables
```sql
refresh_tokens: id UUID PK, user_id FK, token_hash VARCHAR,
                device_info JSONB, ip_address INET,
                expires_at TIMESTAMP, revoked_at TIMESTAMP,
                created_at TIMESTAMP

otp_codes: id UUID PK, user_id FK, code VARCHAR(6),
           channel ENUM('email','sms'), purpose ENUM('verify','login','reset'),
           expires_at TIMESTAMP, used_at TIMESTAMP, created_at TIMESTAMP

oauth_providers: id UUID PK, user_id FK,
                 provider ENUM('google'), provider_user_id VARCHAR,
                 access_token_encrypted TEXT, refresh_token_encrypted TEXT,
                 created_at, updated_at
```

### Auth Flows

**Signup (email+password):**
1. POST /auth/register → create user (unverified), send email OTP
2. POST /auth/verify-email → mark verified, issue access + refresh tokens

**Login (email+password):**
1. POST /auth/login → validate credentials → issue tokens

**Google OAuth:**
1. GET /auth/google → redirect to Google consent
2. GET /auth/google/callback → upsert user, issue tokens

**OTP Login (email or SMS):**
1. POST /auth/otp/request → send OTP to email or phone
2. POST /auth/otp/verify → validate OTP → issue tokens

**Token Refresh:**
1. POST /auth/refresh → validate refresh token → rotate → issue new pair

**Password Reset:**
1. POST /auth/password/forgot → send reset OTP to email
2. POST /auth/password/reset → validate OTP → update hash

### Middleware
- `authenticate`: validates JWT, attaches user to request context
- `require_role(role)`: checks user.role >= required role
- `require_enrollment(course_id)`: checks active enrollment for resource

---

## 4. Data Models

### 4.1 Courses

```sql
courses:
  id UUID PK
  title VARCHAR(255)
  slug VARCHAR(255) UNIQUE          -- URL-friendly identifier
  description TEXT
  thumbnail_url VARCHAR
  price NUMERIC(10,2)
  is_published BOOL DEFAULT false
  created_by UUID FK → users        -- admin who created
  category VARCHAR(100)             -- e.g. CA Final, MBA, CFA
  tags TEXT[]
  created_at, updated_at

-- A course is a flat container. Access to a course unlocks:
-- all paid videos tagged to that course
-- all paid notes tagged to that course
-- all paid tests tagged to that course
-- all live classes tagged to that course
```

### 4.2 Enrollments & Orders

```sql
orders:
  id UUID PK
  user_id FK → users
  course_id FK → courses
  amount NUMERIC(10,2)
  currency VARCHAR(3) DEFAULT 'INR'
  gateway ENUM('razorpay','cashfree','payu')
  gateway_order_id VARCHAR           -- ID from payment gateway
  gateway_payment_id VARCHAR         -- filled after payment success
  status ENUM('created','paid','failed','refunded')
  paid_at TIMESTAMP
  created_at, updated_at

enrollments:
  id UUID PK
  user_id FK → users
  course_id FK → courses
  order_id FK → orders
  enrolled_at TIMESTAMP
  expires_at TIMESTAMP               -- NULL = lifetime access
  is_active BOOL DEFAULT true
  UNIQUE (user_id, course_id)
```

### 4.3 Content Items

```sql
content_items:
  id UUID PK
  course_id FK → courses             -- NULL = standalone free content
  title VARCHAR(255)
  type ENUM('video','live','note_pdf','note_richtext','mcq_test','mock_test')
  sort_order INT
  is_free BOOL DEFAULT false         -- true = visible to all registered users
  is_published BOOL DEFAULT false
  created_by UUID FK → users
  created_at, updated_at
```

### 4.4 Videos

```sql
videos:
  id UUID PK
  content_item_id FK → content_items UNIQUE
  youtube_video_id VARCHAR(20)       -- for recorded videos
  youtube_url VARCHAR                -- full embed URL
  duration_seconds INT
  thumbnail_url VARCHAR
  description TEXT
```

### 4.5 Live Classes

```sql
live_classes:
  id UUID PK
  content_item_id FK → content_items UNIQUE
  scheduled_at TIMESTAMP
  duration_minutes INT
  live_provider ENUM('100ms','agora','zoom','youtube_live')
  provider_room_id VARCHAR           -- room/channel from provider
  join_url VARCHAR                   -- URL for students
  host_url VARCHAR                   -- URL for instructor (encrypted)
  status ENUM('scheduled','live','ended')
  recording_url VARCHAR              -- filled after class ends (optional)
  created_at, updated_at
```

### 4.6 Notes

```sql
notes:
  id UUID PK
  content_item_id FK → content_items UNIQUE
  format ENUM('pdf','richtext')
  pdf_url VARCHAR                    -- GCS signed URL path
  richtext_content JSONB             -- Tiptap/Quill delta
  word_count INT
  updated_at TIMESTAMP
```

### 4.7 Tests (MCQ + Mock)

```sql
tests:
  id UUID PK
  content_item_id FK → content_items UNIQUE
  title VARCHAR(255)
  test_type ENUM('mcq','mock')
  -- Configurable parameters (set by creator):
  duration_minutes INT               -- NULL = untimed
  negative_marking_factor NUMERIC(3,2) DEFAULT 0  -- e.g. 0.25 = -0.25 per wrong
  show_answer_mode ENUM('after_each','after_submit','never')
  max_attempts INT                   -- NULL = unlimited
  shuffle_questions BOOL DEFAULT false
  shuffle_options BOOL DEFAULT false
  pass_percentage NUMERIC(5,2)       -- for certificate eligibility
  has_sections BOOL DEFAULT false    -- section-wise timer support
  -- Mock-specific:
  is_mock BOOL DEFAULT false         -- can users save & resume?
  allows_pause BOOL DEFAULT false
  created_at, updated_at

test_sections:                       -- only used if has_sections = true
  id UUID PK
  test_id FK → tests
  title VARCHAR(100)
  duration_minutes INT               -- section-level timer
  sort_order INT

questions:
  id UUID PK
  test_id FK → tests
  section_id FK → test_sections     -- NULL if no sections
  question_type ENUM('mcq','subjective')
  question_text TEXT                 -- supports markdown/HTML
  question_image_url VARCHAR
  marks_correct NUMERIC(5,2) DEFAULT 1
  marks_incorrect NUMERIC(5,2) DEFAULT 0
  explanation TEXT                   -- shown after answer reveal
  sort_order INT
  created_at, updated_at

options:                             -- only for mcq questions
  id UUID PK
  question_id FK → questions
  option_text TEXT
  option_image_url VARCHAR
  is_correct BOOL
  sort_order INT
```

### 4.8 Test Attempts

```sql
test_attempts:
  id UUID PK
  test_id FK → tests
  user_id FK → users
  started_at TIMESTAMP
  submitted_at TIMESTAMP
  status ENUM('in_progress','submitted','abandoned')
  score NUMERIC(8,2)
  max_score NUMERIC(8,2)
  percentage NUMERIC(5,2)
  rank INT                           -- calculated post-submission for mock tests
  time_taken_seconds INT
  attempt_number INT                 -- 1-based per user per test
  created_at, updated_at

attempt_answers:
  id UUID PK
  attempt_id FK → test_attempts
  question_id FK → questions
  selected_option_id FK → options    -- NULL for subjective
  subjective_answer TEXT
  is_correct BOOL
  marks_awarded NUMERIC(5,2)
  time_spent_seconds INT
  flagged_for_review BOOL DEFAULT false
```

### 4.9 Certificates & Badges

```sql
certificates:
  id UUID PK
  user_id FK → users
  course_id FK → courses            -- NULL if cert is for a test
  test_attempt_id FK → test_attempts -- NULL if cert is for course completion
  verification_code VARCHAR(16) UNIQUE  -- publicly verifiable ID
  issued_at TIMESTAMP
  pdf_url VARCHAR                   -- generated PDF stored in GCS
  score NUMERIC(8,2)                -- NULL for course completion certs
  qr_code_url VARCHAR               -- GCS path to QR image
  revoked_at TIMESTAMP
  revoked_reason TEXT

badges:
  id UUID PK
  name VARCHAR(100)
  description TEXT
  icon_url VARCHAR
  trigger_type ENUM('course_complete','test_score','enrollment_count','streak')
  trigger_value JSONB               -- e.g. {"score_gte": 90}

user_badges:
  id UUID PK
  user_id FK → users
  badge_id FK → badges
  awarded_at TIMESTAMP
  context JSONB                     -- e.g. {"course_id": "...", "score": 95}
```

### 4.10 Forum

```sql
forum_threads:
  id UUID PK
  title VARCHAR(255)
  body TEXT
  author_id FK → users
  course_id FK → courses            -- NULL = general forum
  content_item_id FK → content_items -- NULL = not tied to specific content
  is_pinned BOOL DEFAULT false
  is_locked BOOL DEFAULT false
  is_deleted BOOL DEFAULT false
  view_count INT DEFAULT 0
  created_at, updated_at

forum_posts:
  id UUID PK
  thread_id FK → forum_threads
  parent_post_id FK → forum_posts   -- NULL = top-level reply
  author_id FK → users
  body TEXT
  is_accepted_answer BOOL DEFAULT false
  upvote_count INT DEFAULT 0
  is_deleted BOOL DEFAULT false
  deleted_by UUID FK → users
  created_at, updated_at

forum_votes:
  id UUID PK
  post_id FK → forum_posts
  user_id FK → users
  value SMALLINT                    -- 1 = upvote, -1 = downvote
  created_at
  UNIQUE (post_id, user_id)
```

### 4.11 User Progress

```sql
user_content_progress:
  id UUID PK
  user_id FK → users
  content_item_id FK → content_items
  status ENUM('not_started','in_progress','completed')
  progress_pct NUMERIC(5,2) DEFAULT 0  -- for videos: watch %
  last_accessed_at TIMESTAMP
  completed_at TIMESTAMP
  UNIQUE (user_id, content_item_id)
```

---

## 5. API Layer

### 5.1 Project Structure (Python / FastAPI)

```
app/
├── main.py                    # FastAPI app init, middleware, routers
├── config.py                  # Pydantic settings (env vars)
├── database.py                # SQLAlchemy async session
├── dependencies.py            # DI: get_db, get_current_user, etc.
│
├── models/                    # SQLAlchemy ORM models
│   ├── user.py
│   ├── course.py
│   ├── content.py
│   ├── test.py
│   ├── enrollment.py
│   ├── certificate.py
│   ├── forum.py
│   └── ...
│
├── schemas/                   # Pydantic DTOs (request + response)
│   ├── auth.py
│   ├── user.py
│   ├── course.py
│   ├── content.py
│   ├── test.py
│   ├── enrollment.py
│   ├── certificate.py
│   ├── forum.py
│   └── common.py              # Pagination, generic response wrappers
│
├── dao/                       # Data Access Objects (DB queries only)
│   ├── base.py                # Generic CRUD base class
│   ├── user_dao.py
│   ├── course_dao.py
│   ├── content_dao.py
│   ├── test_dao.py
│   ├── enrollment_dao.py
│   ├── certificate_dao.py
│   └── forum_dao.py
│
├── services/                  # Business logic layer
│   ├── auth_service.py
│   ├── course_service.py
│   ├── content_service.py
│   ├── test_service.py
│   ├── enrollment_service.py
│   ├── payment_service.py
│   ├── certificate_service.py
│   ├── live_service.py
│   └── forum_service.py
│
├── controllers/               # FastAPI routers (HTTP layer only)
│   ├── auth_router.py
│   ├── user_router.py
│   ├── course_router.py
│   ├── content_router.py
│   ├── test_router.py
│   ├── enrollment_router.py
│   ├── payment_router.py
│   ├── certificate_router.py
│   ├── live_router.py
│   ├── forum_router.py
│   └── admin_router.py
│
├── middleware/
│   ├── auth_middleware.py     # JWT decode + attach user
│   ├── logging_middleware.py  # Request/response logging
│   └── rate_limit.py
│
├── jobs/                      # Background tasks (Celery / Cloud Tasks)
│   ├── certificate_job.py
│   ├── email_job.py
│   └── analytics_job.py
│
├── utils/
│   ├── jwt_utils.py
│   ├── otp_utils.py
│   ├── gcs_utils.py           # Google Cloud Storage helpers
│   ├── pdf_utils.py           # Certificate PDF generation
│   └── encryption.py
│
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/
```

### 5.2 Key DTOs (Pydantic Schemas)

```python
# schemas/auth.py
class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str = Field(min_length=8)
    phone: Optional[str]

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int          # seconds

class OTPRequest(BaseModel):
    channel: Literal["email", "sms"]
    identifier: str          # email or phone

class OTPVerifyRequest(BaseModel):
    identifier: str
    code: str
    purpose: Literal["verify", "login", "reset"]

# schemas/course.py
class CourseCreateRequest(BaseModel):
    title: str
    description: str
    price: Decimal
    category: str
    tags: list[str] = []
    is_published: bool = False

class CourseResponse(BaseModel):
    id: UUID
    title: str
    slug: str
    description: str
    price: Decimal
    is_published: bool
    thumbnail_url: Optional[str]
    category: str
    tags: list[str]
    created_at: datetime
    is_enrolled: bool = False          # injected per-request

# schemas/test.py
class TestCreateRequest(BaseModel):
    title: str
    test_type: Literal["mcq", "mock"]
    content_item_id: UUID
    duration_minutes: Optional[int]
    negative_marking_factor: Decimal = 0
    show_answer_mode: Literal["after_each", "after_submit", "never"]
    max_attempts: Optional[int]
    shuffle_questions: bool = False
    shuffle_options: bool = False
    pass_percentage: Optional[Decimal]
    has_sections: bool = False
    allows_pause: bool = False

class QuestionCreateRequest(BaseModel):
    test_id: UUID
    section_id: Optional[UUID]
    question_type: Literal["mcq", "subjective"]
    question_text: str
    marks_correct: Decimal = 1
    marks_incorrect: Decimal = 0
    explanation: Optional[str]
    options: Optional[list[OptionCreateRequest]]  # only for MCQ

class AttemptStartRequest(BaseModel):
    test_id: UUID

class AnswerSubmitRequest(BaseModel):
    attempt_id: UUID
    question_id: UUID
    selected_option_id: Optional[UUID]   # MCQ
    subjective_answer: Optional[str]     # Subjective
    time_spent_seconds: int
    flagged_for_review: bool = False

class AttemptSubmitRequest(BaseModel):
    attempt_id: UUID

# schemas/common.py
class PaginatedResponse(BaseModel, Generic[T]):
    items: list[T]
    total: int
    page: int
    page_size: int
    has_next: bool
```

### 5.3 Controller Routes (REST API)

```
AUTH
POST   /api/v1/auth/register
POST   /api/v1/auth/verify-email
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
POST   /api/v1/auth/refresh
GET    /api/v1/auth/google
GET    /api/v1/auth/google/callback
POST   /api/v1/auth/otp/request
POST   /api/v1/auth/otp/verify
POST   /api/v1/auth/password/forgot
POST   /api/v1/auth/password/reset

USERS
GET    /api/v1/users/me
PATCH  /api/v1/users/me
GET    /api/v1/users/me/enrollments
GET    /api/v1/users/me/progress
GET    /api/v1/users/me/certificates
GET    /api/v1/users/me/badges
GET    /api/v1/users/me/attempts

COURSES (public browse)
GET    /api/v1/courses                    -- paginated, filterable by category/tag
GET    /api/v1/courses/:slug

COURSES (admin)
POST   /api/v1/admin/courses
PATCH  /api/v1/admin/courses/:id
DELETE /api/v1/admin/courses/:id
POST   /api/v1/admin/courses/:id/publish
POST   /api/v1/admin/courses/:id/thumbnail

CONTENT (Study Hub)
GET    /api/v1/courses/:course_id/content -- returns content tree (access-gated)
GET    /api/v1/content/:id                -- single item (access check)
POST   /api/v1/admin/content              -- create content item
PATCH  /api/v1/admin/content/:id
DELETE /api/v1/admin/content/:id

VIDEOS
GET    /api/v1/content/:id/video
POST   /api/v1/admin/content/:id/video   -- attach YouTube video

LIVE CLASSES
GET    /api/v1/content/:id/live           -- get join token/url
POST   /api/v1/admin/content/:id/live    -- schedule live class
PATCH  /api/v1/admin/live/:id/status     -- set live/ended
POST   /api/v1/admin/live/:id/token      -- generate instructor token

NOTES
GET    /api/v1/content/:id/note          -- richtext or signed PDF URL
POST   /api/v1/admin/content/:id/note/pdf    -- upload PDF → GCS
POST   /api/v1/admin/content/:id/note/richtext

TESTS
GET    /api/v1/content/:id/test
POST   /api/v1/admin/tests               -- create test + questions
PATCH  /api/v1/admin/tests/:id
POST   /api/v1/admin/tests/:id/questions
PATCH  /api/v1/admin/questions/:id
DELETE /api/v1/admin/questions/:id

TEST ATTEMPTS
POST   /api/v1/tests/:id/attempts/start
POST   /api/v1/attempts/:id/answer
POST   /api/v1/attempts/:id/submit
GET    /api/v1/attempts/:id              -- result + analysis
GET    /api/v1/attempts/:id/review       -- question-by-question breakdown
GET    /api/v1/tests/:id/leaderboard     -- for mock tests

PAYMENTS
POST   /api/v1/payments/order            -- create gateway order
POST   /api/v1/payments/verify           -- verify signature + activate enrollment
POST   /api/v1/payments/webhook/:gateway -- gateway webhook (Razorpay/etc)

CERTIFICATES
GET    /api/v1/certificates/:id          -- download PDF
GET    /api/v1/certificates/verify/:code -- public verification endpoint (no auth)

FORUM
GET    /api/v1/forum/threads             -- paginated, filterable
GET    /api/v1/forum/threads/:id
POST   /api/v1/forum/threads
POST   /api/v1/forum/threads/:id/posts
POST   /api/v1/forum/posts/:id/vote
POST   /api/v1/forum/posts/:id/accept    -- mark as accepted answer (thread author)
DELETE /api/v1/forum/threads/:id         -- admin/author
DELETE /api/v1/forum/posts/:id

ADMIN ANALYTICS
GET    /api/v1/admin/analytics/revenue
GET    /api/v1/admin/analytics/enrollments
GET    /api/v1/admin/analytics/tests
GET    /api/v1/admin/analytics/video-watch
GET    /api/v1/admin/analytics/forum
GET    /api/v1/admin/users               -- paginated user list
PATCH  /api/v1/admin/users/:id/role
DELETE /api/v1/admin/users/:id
```

---

## 6. Study Hub Module

### Access Rules
- Free content items (`is_free = true`) → accessible to all registered users
- Paid content items → requires active enrollment in the parent course
- Unauthenticated users → can see content titles but get 401 on access

### Content Gating Middleware
```python
# Applied on every GET /content/:id request
async def check_content_access(content_id, user):
    item = await content_dao.get(content_id)
    if item.is_free:
        return True
    if not user:
        raise HTTPException(401)
    enrollment = await enrollment_dao.get_active(user.id, item.course_id)
    if not enrollment:
        raise HTTPException(403, "Purchase this course to access")
    return True
```

### Video Watch Progress Tracking
- Frontend pings `PATCH /api/v1/content/:id/progress` every 30 seconds with `progress_pct`
- Backend updates `user_content_progress` row

### Mock Test — Save & Resume
- `allows_pause = true` → attempt status stays `in_progress`
- User can return, resume from where they left off
- Timer continues from server-side (started_at + time elapsed stored per session)

---

## 7. Courses Module

### Course Listing (public, no auth)
- Paginated, sortable by price/date
- Filterable by category, tags
- Returns `is_enrolled: true/false` if user is authenticated

### Course Detail Page
- Shows course description, content outline (titles only, no content)
- Shows price and buy button
- Free items visible in outline are accessible on click without purchase

---

## 8. Live Video System

### Recommended: 100ms SDK
- Backend creates a room via 100ms REST API when class is scheduled
- Backend generates participant tokens (student) and host tokens (instructor) via 100ms JWT
- Frontend embeds 100ms React SDK (`@100mslive/react-sdk`)
- Tokens expire — regenerated on each join request

### Live Class Flow
```
Admin schedules class → POST /admin/content/:id/live
    → creates live_class row (status: scheduled)
    → stores room_id from 100ms API

30 min before → send reminder (email job)

Student joins → GET /content/:id/live
    → checks enrollment
    → calls 100ms token API
    → returns { join_url, token, room_id }

Admin starts class → PATCH /admin/live/:id/status { status: "live" }
    → updates live_class.status

Class ends → PATCH /admin/live/:id/status { status: "ended" }
    → optional: attach recording_url
```

---

## 9. Payment & Enrollment

### Payment Flow (Razorpay recommended)
```
1. User clicks "Buy Course"
2. POST /payments/order → creates Razorpay order, stores in orders table (status: created)
3. Frontend opens Razorpay checkout modal
4. On success: POST /payments/verify
   → verify Razorpay signature (HMAC-SHA256)
   → update order status = 'paid'
   → create enrollment row
   → trigger certificate/badge job if applicable
5. Parallel: POST /payments/webhook/razorpay
   → backup verification (in case frontend fails)
   → idempotent: checks if order already paid
```

### Enrollment Access Check
```sql
SELECT e.id FROM enrollments e
WHERE e.user_id = $1
  AND e.course_id = $2
  AND e.is_active = true
  AND (e.expires_at IS NULL OR e.expires_at > NOW())
```

---

## 10. Certificates & Badges

### Certificate Triggers
- Course completion: when all content_items in course have `status = completed` in `user_content_progress`
- Test completion: when attempt is submitted AND `percentage >= test.pass_percentage`

### Certificate Generation (Background Job)
```
1. Triggered by: course completion OR test submission (if pass)
2. Job: generate PDF using WeasyPrint or ReportLab
   Fields: user name, course name, date, score (if test), verification_code (UUID short), QR code
3. Upload PDF to GCS → store gcs_path
4. Generate QR code pointing to /certificates/verify/:code → upload to GCS
5. Insert certificates row
6. Public verify endpoint: GET /certificates/verify/:code → returns certificate data (no auth needed)
```

### Badge Triggers (evaluated post-enrollment / post-attempt)
- `course_complete` → first course completion
- `test_score` → score above threshold (e.g. 90%)
- Evaluated in background job after relevant events

---

## 11. Forum / Q&A

### Rules
- Any registered user (free or paid) can post threads and replies
- Guests see threads but cannot post
- Thread author can mark one reply as accepted answer
- Admins can pin, lock, delete any thread/post
- Upvote/downvote on posts (one vote per user per post)
- Threads can optionally be tied to a specific course or content item

### Moderation
- Soft-delete only (is_deleted = true, content replaced with "[deleted]" in response)
- Admin action logged in audit table

---

## 12. Admin Dashboard & Analytics

### Metrics
- **Revenue:** total GMV, revenue by course, revenue by date range, order count, failed orders
- **Enrollments:** total enrollments, new enrollments over time, enrollment by course
- **Test analytics:** average score by test, pass rate, attempt count, score distribution
- **Video watch:** total watch minutes, watch time by content item, completion rate
- **Forum:** thread count, post count, unanswered threads, most active users

### Analytics Tables (append-only event log)
```sql
analytics_events:
  id UUID PK
  event_type VARCHAR(100)             -- e.g. 'video.watched', 'test.submitted'
  user_id UUID
  course_id UUID
  content_item_id UUID
  metadata JSONB                      -- event-specific data
  created_at TIMESTAMP
```

---

## 13. Caching Strategy

**Cache layer:** Redis (Cloud Memorystore on GCP)

| Data | Cache Key Pattern | TTL | Invalidation |
|---|---|---|---|
| Course listing (public) | `courses:list:{page}:{filters_hash}` | 5 min | On course publish/edit |
| Course detail | `course:{id}` | 10 min | On course edit |
| Content tree for course | `content:tree:{course_id}` | 10 min | On content add/edit |
| Test questions | `test:{id}:questions` | 30 min | On question edit |
| Test leaderboard | `test:{id}:leaderboard` | 2 min | On attempt submit |
| User enrollment list | `user:{id}:enrollments` | 5 min | On enrollment create |
| Certificate verify | `cert:verify:{code}` | 60 min | Never (certs don't change) |
| Forum thread list | `forum:threads:{page}:{filters}` | 2 min | On new thread |
| Live class status | `live:{id}:status` | 30 sec | On status change |
| Analytics dashboard | `analytics:{admin_id}:{report}` | 15 min | On schedule (cron) |

**Do NOT cache:** User-specific content access checks (security-sensitive), payment orders, OTP codes, refresh tokens.

---

## 14. Logging Strategy

**Library:** Python `structlog` (structured JSON logs) → Cloud Logging (GCP)

### Log Levels

| Level | When to use | Examples |
|---|---|---|
| DEBUG | Detailed trace, dev only | SQL queries, cache hits/misses, JWT decode steps |
| INFO | Normal operations | User login, course created, enrollment activated, attempt submitted |
| WARNING | Recoverable issues | Payment webhook retry, OTP resend rate limit hit, cache miss on hot key |
| ERROR | Unexpected failures, need investigation | Payment verification failed, GCS upload failed, 500 errors, DB connection drop |
| CRITICAL | Service down, data integrity risk | DB unreachable, Redis down, Razorpay webhook signature mismatch repeatedly |

### Log Structure (every log line)
```json
{
  "timestamp": "2025-01-01T10:00:00Z",
  "level": "INFO",
  "event": "user.login",
  "user_id": "uuid",
  "request_id": "uuid",              // injected by middleware
  "path": "/api/v1/auth/login",
  "method": "POST",
  "duration_ms": 42,
  "ip": "x.x.x.x",
  "service": "edportal-api",
  "environment": "production"
}
```

### Sensitive Data Rules
- NEVER log: passwords, OTP codes, payment card data, JWT tokens, OAuth tokens
- ALWAYS mask: email (show first 3 chars + domain), phone (show last 4 digits)
- GCP Cloud Logging → alert policies on ERROR/CRITICAL log volume spikes

---

## 15. Testing Plan

### Unit Tests (pytest)
- All service layer functions (mock DAOs with pytest-mock)
- JWT generation/validation
- OTP generation/expiry logic
- Score calculation (negative marking, section scores)
- Certificate trigger logic
- Payment signature verification

### Integration Tests (pytest + TestClient + test DB)
- All auth flows end-to-end
- Content access gating (free vs paid vs enrolled)
- Full test attempt lifecycle (start → answer → submit → result)
- Payment flow (mock gateway, verify webhook)
- Enrollment creation and activation
- Forum CRUD + voting

### E2E Tests (Playwright, TypeScript)
- User signup → email verify → login
- Browse courses → buy course → access paid content
- Take MCQ test → submit → view result
- Download certificate → verify via public URL
- Post forum thread → reply → upvote → accept answer
- Admin: create course → add content → publish

### Test Coverage Targets
- Unit: 80%+
- Integration: 70%+
- E2E: critical happy paths only

### CI Pipeline (GitHub Actions / Cloud Build)
```
on: PR to main
1. lint (ruff, mypy)
2. unit tests
3. integration tests (ephemeral postgres in docker)
4. build docker image
5. E2E tests (staging deploy)
```

---

## 16. Background Jobs

**Queue:** Google Cloud Tasks or Celery + Redis

| Job | Trigger | Priority |
|---|---|---|
| Send email OTP | Auth OTP request | High (sync-ish, <5s) |
| Send SMS OTP | Auth OTP request | High |
| Generate certificate PDF | Course complete / test pass | Medium |
| Generate QR code | After cert PDF created | Medium |
| Calculate test ranks | After mock test attempt submit | Medium |
| Award badges | After enrollment or test submit | Low |
| Analytics aggregation | Cron every 15 min | Low |
| Live class reminder email | 30 min before scheduled_at | Medium |
| Cleanup expired OTPs | Cron every hour | Low |
| Cleanup expired refresh tokens | Cron daily | Low |

---

## 17. Security

### API Security
- HTTPS only (enforced at load balancer)
- CORS: whitelist frontend domain only
- Rate limiting (per IP + per user):
  - Auth endpoints: 5 req/min per IP
  - OTP request: 3 req/10min per identifier
  - General API: 100 req/min per user
- Input validation: Pydantic strict mode on all DTOs
- SQL injection: SQLAlchemy ORM only, no raw string queries
- XSS: React escapes by default; sanitize rich text content server-side with bleach

### File Upload Security
- PDFs (notes): validate MIME type, scan with Cloud DLP, max 50MB
- Images (thumbnails): validate MIME, max 5MB, resize server-side
- All uploads go to GCS, never served directly from app server
- Signed URLs for private content (expires in 1 hour)

### Payment Security
- Verify Razorpay webhook signature (HMAC-SHA256) on every webhook
- Never trust frontend for payment status — always verify server-side
- Store gateway credentials in Secret Manager, not env files

### Audit Log
```sql
audit_logs:
  id UUID PK
  actor_id UUID FK → users
  action VARCHAR(100)           -- e.g. 'admin.user.role_changed'
  target_type VARCHAR(50)
  target_id UUID
  metadata JSONB
  ip_address INET
  created_at TIMESTAMP
```

---

## 18. GCP Infrastructure

### Services Used
- **Cloud Run** — Python FastAPI app (containerised, auto-scaling)
- **Cloud SQL (PostgreSQL 15)** — primary database, private IP
- **Cloud Memorystore (Redis)** — caching layer
- **Cloud Storage (GCS)** — PDFs, images, certificates, QR codes
- **Cloud Tasks** — background job queue
- **Cloud Logging + Monitoring** — structured logs, uptime alerts
- **Secret Manager** — DB credentials, JWT keys, gateway secrets
- **Cloud Build + Artifact Registry** — CI/CD pipeline
- **Firebase Hosting or Cloud CDN** — React frontend static assets
- **Cloud Load Balancing + Cloud Armor** — HTTPS termination, DDoS protection

### Environments
- `development` — local docker-compose (postgres + redis)
- `staging` — Cloud Run (low-tier), shared Cloud SQL
- `production` — Cloud Run (auto-scale 1–10 instances), Cloud SQL HA

---

## 19. Open Decisions

These need a final answer before development starts:

| # | Decision | Options | Recommendation |
|---|---|---|---|
| 1 | Payment gateway | Razorpay, Cashfree, PayU | Razorpay |
| 2 | Live video provider | 100ms, Agora, Zoom SDK | 100ms |
| 3 | Email provider (OTP/transactional) | SendGrid, Mailgun, SES | SendGrid |
| 4 | SMS provider (OTP) | Twilio, MSG91, Fast2SMS | MSG91 (India-focused, cheaper) |
| 5 | Rich text editor (admin notes) | Tiptap, Quill, TinyMCE | Tiptap (React-native, open source) |
| 6 | PDF generation (certificates) | WeasyPrint, ReportLab, Puppeteer | WeasyPrint |
| 7 | Content delivery for YouTube | YouTube iframe API | Confirmed |
| 8 | Mobile app (future) | React Native, Flutter | Decide post-web launch |
| 9 | Search (courses/forum) | PostgreSQL FTS, Typesense, Algolia | PostgreSQL FTS for now |
| 10 | Certificate template | Custom HTML/CSS → PDF | Design needed |

---

*Document Version: 1.0 — Ready for architecture review and sprint planning.*