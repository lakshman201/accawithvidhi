# Frontend redesign specification — ACCA With Vidhi

**Purpose:** Complete design and architecture specification for another LLM or developer to implement a **professional, best-in-class frontend** for an ACCA / finance learning platform. This document covers every design decision: stack, libraries, color system, typography, layout, navigation, every page, component inventory, and interaction patterns.

**Target users:** ACCA students (ages 20–35), finance professionals in India. They expect a **trust-first, distraction-free** experience similar to Coursera, Unacademy, or Skillshare — clean, modern, fast-loading, mobile-friendly.

**Design references used:**
- **Coursera** — course catalog grid, clean detail pages, progress tracking
- **Unacademy** — Indian edtech patterns, mobile-first, warm CTAs
- **Linear** — sidebar navigation, keyboard-first feel, design system quality
- **Notion** — clean typography, subtle animations, sidebar layout
- **Stripe** — landing page polish, gradients, trust

---

## 1. Tech stack (upgraded)

| Layer | Library | Why |
|-------|---------|-----|
| Build | **Vite 5** | Fast HMR, tree-shaking (keep) |
| UI framework | **React 18** (keep) | Ecosystem, hooks |
| Language | **TypeScript strict** | Type safety |
| Routing | **react-router-dom v6** (keep) | Nested layouts, lazy routes |
| Styling | **Tailwind CSS v3** | Utility-first, responsive, dark mode built-in |
| Component library | **shadcn/ui** | Radix-based, accessible, fully customizable, no vendor CSS lock-in |
| Icons | **Lucide React** | Clean, consistent, tree-shakeable |
| Server state | **TanStack Query v5** | Caching, retry, stale-while-revalidate, loading/error states handled |
| Forms | **React Hook Form + Zod** | Login/register/admin forms — validated, accessible |
| Notifications | **Sonner** | Toast notifications (pairs with shadcn) |
| Animation | **Framer Motion** (optional, lightweight subset) | Page transitions, hero, card hover |
| Font | **Inter** (body) + **Cal Sans** or **Plus Jakarta Sans** (headings) | Clean, professional, great for numbers |
| Code splitting | **React.lazy + Suspense** | Per-route chunks |

### Why shadcn/ui over MUI/Chakra
- Zero runtime CSS — components are copied into your repo as source files
- Built on **Radix UI** primitives (accessible by default: focus traps, aria, keyboard nav)
- Styled with Tailwind — no CSS-in-JS overhead
- You own the code — full control for customization
- Used by Vercel, Cal.com, Linear-style apps

---

## 2. Color system

### Design philosophy
Finance / ACCA students need **trust, focus, and clarity**. Avoid playful neon; use **deep blues and teals** for authority, **warm amber/gold** for CTAs and highlights (evokes achievement/certification), **neutral grays** for content areas.

### Light mode palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--background` | `#FAFAF9` | Page background (warm off-white) |
| `--foreground` | `#171717` | Primary text |
| `--card` | `#FFFFFF` | Card surfaces |
| `--card-foreground` | `#171717` | Card text |
| `--primary` | `#0C4A6E` | Primary buttons, links, nav active (deep sky blue) |
| `--primary-foreground` | `#FFFFFF` | Text on primary |
| `--secondary` | `#F0F4F8` | Secondary surfaces, badges |
| `--secondary-foreground` | `#334155` | Text on secondary |
| `--accent` | `#D97706` | CTA highlights, enrollment badges, pricing (amber/gold) |
| `--accent-foreground` | `#FFFFFF` | Text on accent |
| `--muted` | `#F1F5F9` | Muted backgrounds |
| `--muted-foreground` | `#64748B` | Muted text, descriptions |
| `--destructive` | `#DC2626` | Errors, destructive actions |
| `--border` | `#E2E8F0` | Borders, dividers |
| `--ring` | `#0C4A6E` | Focus rings |
| `--radius` | `0.75rem` | Default border radius |

### Dark mode palette

| Token | Hex |
|-------|-----|
| `--background` | `#0F172A` |
| `--foreground` | `#F8FAFC` |
| `--card` | `#1E293B` |
| `--primary` | `#38BDF8` |
| `--accent` | `#FBBF24` |
| `--muted` | `#1E293B` |
| `--muted-foreground` | `#94A3B8` |
| `--border` | `#334155` |

### Shadows

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 12px 40px rgba(15, 23, 42, 0.12);
--shadow-card: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
```

---

## 3. Typography

| Element | Font | Weight | Size | Line height |
|---------|------|--------|------|-------------|
| **H1** | Plus Jakarta Sans | 800 | `2.25rem` / `clamp(1.75rem, 4vw, 2.5rem)` | 1.15 |
| **H2** | Plus Jakarta Sans | 700 | `1.5rem` | 1.25 |
| **H3** | Plus Jakarta Sans | 700 | `1.25rem` | 1.3 |
| **Body** | Inter | 400 | `0.9375rem` (15px) | 1.6 |
| **Body small** | Inter | 400 | `0.875rem` (14px) | 1.5 |
| **Caption/muted** | Inter | 500 | `0.8125rem` (13px) | 1.45 |
| **Button** | Inter | 600 | `0.875rem` | 1 |
| **Monospace** (prices) | JetBrains Mono or tabular Inter | 500 | — | — |

**Letter-spacing:** Headings: `-0.025em`. Body: `0`. Captions: `0.01em`.

---

## 4. Layout architecture

### Two layout modes

```
Marketing pages (Home, Courses catalog):
┌──────────────────────────────────────────┐
│  TopNav (sticky, blurred glass)          │
├──────────────────────────────────────────┤
│                                          │
│         Page content                     │
│         (max-width: 1200px, centered)    │
│                                          │
├──────────────────────────────────────────┤
│  Footer                                 │
└──────────────────────────────────────────┘

Study Hub / authenticated pages:
┌───────┬──────────────────────────────────┐
│       │  TopNav (compact)                │
│ Side  ├──────────────────────────────────┤
│ bar   │                                  │
│ (240px│  Content area                    │
│ collap│  (fluid, padded)                 │
│ sible)│                                  │
│       │                                  │
└───────┴──────────────────────────────────┘
```

### TopNav (marketing)

```
┌────────────────────────────────────────────────────┐
│ [Logo]    Home   Courses   Study Hub    [Login] [→]│
└────────────────────────────────────────────────────┘
```

- **Sticky**, `backdrop-filter: blur(12px)`, semi-transparent background
- Logo: brand text "ACCA With Vidhi" or short icon + text
- **Active link:** underline indicator (2px bottom, primary color)
- **Mobile (< 768px):** hamburger → slide-in drawer from right, full-height, links stack vertically
- **Authenticated state:** replace Login/Signup with avatar dropdown (name, My courses, Logout)

### Sidebar (Study Hub)

- **Width:** 240px (desktop), collapsible to icon-only 60px
- **Sections:**
  - Course title (top, bold)
  - Content tree: collapsible sections by type (Videos, Notes, Live, Tests) or flat ordered list
  - Each item shows: icon (Lucide: `Play`, `FileText`, `Radio`, `ClipboardCheck`), title, lock/unlock icon, progress dot
  - Active item: highlighted background
- **Mobile (< 1024px):** sidebar becomes a **sheet/drawer** triggered by a menu icon in the top bar

### Footer (marketing pages only)

- Columns: About, Courses, Support, Legal
- Muted colors, small text
- Copyright line

---

## 5. Component inventory (shadcn/ui + custom)

### From shadcn/ui (install these)

| Component | Usage |
|-----------|-------|
| `Button` | Primary, secondary, ghost, destructive, outline, link variants |
| `Card`, `CardHeader`, `CardContent`, `CardFooter` | Course cards, content cards |
| `Badge` | Tags, category pills, status (Free, Enrolled, Locked) |
| `Input`, `Label` | Login/register forms |
| `Select` | Sort dropdown on catalog |
| `Dialog` | Confirm dialogs, future checkout modal |
| `Sheet` | Mobile sidebar drawer |
| `DropdownMenu` | User avatar menu, sort options |
| `Separator` | Dividers |
| `Skeleton` | Loading states (built-in shimmer) |
| `Avatar` | User icon in nav |
| `Tabs` | Course detail (Overview / Outline / Reviews) |
| `Progress` | Content progress bar |
| `Tooltip` | Icon explanations |
| `Toast` (via Sonner) | Notifications |
| `NavigationMenu` | Top nav links with hover states |
| `ScrollArea` | Sidebar scroll |
| `Accordion` | FAQ on home, collapsible outline sections |
| `Form` (React Hook Form integration) | All forms |

### Custom components to build

| Component | Description |
|-----------|-------------|
| `CourseCard` | Image/thumbnail, title, category badge, price, tags, CTA. Hover: slight lift + shadow. |
| `ContentTreeItem` | Icon + title + status badge + progress indicator. Click navigates or shows lock state. |
| `HeroSection` | Full-width gradient, headline, subtext, 2 CTAs. Framer Motion fade-up. |
| `StepCard` | Number circle + title + description. Used in "How it works". |
| `PriceTag` | Formatted price with currency, strike-through for discounts later. |
| `PageHeader` | Breadcrumb + title + optional subtitle. Reused across pages. |
| `EmptyState` | Illustration placeholder + message + CTA button. |
| `ErrorBoundary` | Catches render errors, shows friendly message + retry. |
| `AuthGuard` | Wrapper that redirects to login if not authenticated. |
| `SidebarNav` | Study Hub sidebar with collapsible sections and active state. |
| `MobileDrawer` | Sheet-based mobile nav for marketing + sidebar for study hub. |

---

## 6. Page-by-page design

### 6.1 Home page (`/`)

**Reference:** Coursera landing + Stripe aesthetic

**Sections (top to bottom):**

1. **Hero**
   - Full-width, gradient background (`primary` → dark blue, subtle radial glow)
   - Headline: "Master ACCA with structured courses and live guidance"
   - Subtext: 1 sentence about the platform
   - 2 buttons: "Explore Courses" (solid white on dark), "Start Free" (ghost/outline)
   - Optional: floating illustration or abstract shapes (CSS only, no heavy images)
   - **Animation:** Framer Motion `fadeInUp` staggered on headline → subtitle → buttons

2. **Social proof strip**
   - Horizontal row: "500+ students", "20+ courses", "Live sessions weekly"
   - Counter-style numbers, muted icons

3. **How it works** (3 steps)
   - Cards in a row: icon (Lucide), step number, title, short text
   - Step 1: Browse → Step 2: Enroll → Step 3: Study

4. **Featured courses** (from API)
   - Section title: "Popular courses"
   - 3–4 `CourseCard` components in a responsive grid
   - Loading: 3 `Skeleton` cards
   - Empty: `EmptyState` with "No courses yet"
   - "View all courses →" link

5. **Value propositions**
   - 2×2 grid of benefit cards: "Structured content", "Live classes", "Practice tests", "Expert notes"
   - Each: icon + title + 1-line description

6. **CTA banner**
   - Centered, accent background
   - "Ready to start?" + "Create free account" button

7. **Footer**

### 6.2 Courses catalog (`/courses`)

**Reference:** Coursera catalog, Udemy browse

**Layout:**

```
┌──────────────────────────────────────────┐
│ PageHeader: "Courses" + breadcrumb       │
├──────────┬───────────────────────────────┤
│ Filters  │ Sort bar (right-aligned)      │
│ sidebar  │ ─────────────────────────────── │
│ (desktop)│ Course cards grid (3 cols)    │
│          │                               │
│ Category │ Pagination (bottom)           │
│ Tags     │                               │
│ Price    │                               │
└──────────┴───────────────────────────────┘
```

- **Filter sidebar** (desktop): category checkboxes, tag pills, price range (free/paid toggle)
- **Mobile:** filter sidebar becomes a `Sheet` triggered by "Filters" button
- **Sort:** `Select` component (Newest, Oldest, Price ↑, Price ↓)
- **Course card:** thumbnail placeholder (gradient if no image), category `Badge`, title (link), description (2 lines, truncated), price (`PriceTag`), tags, "View Details" button
- **Pagination:** "Previous" / "Next" buttons + "Page X of Y"
- **Empty:** `EmptyState` — "No courses match your filters"

### 6.3 Course detail (`/courses/:slug`)

**Reference:** Coursera course page, Unacademy course detail

**Layout:**

```
┌──────────────────────────────────────────┐
│ Breadcrumb: Home > Courses > [Title]     │
├───────────────────────┬──────────────────┤
│                       │ Sticky sidebar:  │
│ Course info:          │ Price card       │
│ - Title (H1)          │ - Price (large)  │
│ - Category badge      │ - "Enroll" CTA   │
│ - Description         │ - "What's incl." │
│ - Tags                │   list           │
│                       │ - Share button   │
│ Tabs:                 │                  │
│ [Overview] [Outline]  │                  │
│                       │                  │
│ Outline list:         │                  │
│ - Content items       │                  │
│   with lock/open      │                  │
│   icons               │                  │
└───────────────────────┴──────────────────┘
```

- **Tabs** (shadcn `Tabs`): Overview (description, what you'll learn), Outline (content tree)
- **Outline items:** each row has Lucide icon by type (`Play` video, `FileText` note, `Radio` live, `ClipboardCheck` test), title, `Badge` for "Free" or lock icon for paid
- **Sticky price card** (desktop right column): price, currency, "Enroll Now" button (accent color), bullet list (X videos, Y notes, Z live sessions)
- **Mobile:** price card moves above tabs as a horizontal bar with price + CTA
- **Enrolled state:** "Open Study Hub" replaces "Enroll Now"; outline items show progress dots

### 6.3b Checkout (`/courses/:slug/checkout`) — **implemented**

Dedicated flow for Phase 8 **mock** payments (no real card). Implemented in [frontend/src/pages/CheckoutPage.tsx](../frontend/src/pages/CheckoutPage.tsx).

- **Routing:** Register `courses/:slug/checkout` **before** `courses/:slug` in React Router so the checkout URL is not swallowed by the detail route ([frontend/src/App.tsx](../frontend/src/App.tsx)).
- **Course detail:** Sidebar uses **Continue to checkout** (authenticated, not enrolled) or **Log in to buy** with `state.from.pathname` pointing at this checkout URL ([frontend/src/pages/CourseDetailPage.tsx](../frontend/src/pages/CourseDetailPage.tsx)).
- **States:** Loading skeleton; course not found; guest **Sign in required** (login link); already enrolled (Study Hub + course links); review → create order → mock **Complete payment** → verify → **Payment successful** with Study Hub CTA; errors with **Try again** and **Back to course**.
- **Tests:** `npm run test` in `frontend/` — [CheckoutPage.test.tsx](../frontend/src/pages/CheckoutPage.test.tsx), [CourseDetailPage.test.tsx](../frontend/src/pages/CourseDetailPage.test.tsx).

### 6.4 Study Hub landing (`/study`)

**Reference:** Notion home, dashboard

- **Title:** "Your Study Hub"
- **Subtitle:** "Select a course to access its content"
- If user has enrollments → show enrolled courses as cards with progress bar
- If guest / no enrollments → show all published courses with "Enroll to access" note
- Each course card: title, progress percentage, "Continue studying →" link to `/courses/:id/study`

### 6.5 Study Hub — course content (`/courses/:courseId/study`)

**Reference:** Coursera learning view, Unacademy player layout

**Layout:** Uses **sidebar layout** (not marketing top-nav-only)

```
┌───────────────┬──────────────────────────┐
│ Sidebar       │ TopBar (compact)         │
│               ├──────────────────────────┤
│ Course title  │                          │
│ ─────────     │  Content viewer area:    │
│ ► Video 1 ✓  │  (placeholder for now)   │
│   Video 2    │                          │
│ ► Note 1  🔒 │  Shows: title, type,     │
│   Live 1  🔒 │  status, description.    │
│               │                          │
│ [Progress:    │  "Content locked" state  │
│  45% done]   │  for paid items.         │
│               │                          │
└───────────────┴──────────────────────────┘
```

- Sidebar: `SidebarNav` with `ScrollArea`, items use `ContentTreeItem` component
- Content area: for now, show selected item metadata (title, type, free/locked status)
- Future: embed video player, render notes, show test UI
- Progress: `Progress` bar at bottom of sidebar
- **Mobile:** sidebar hidden, accessible via `Sheet` drawer icon

### 6.6 Login page (`/login`)

**Reference:** Linear login, Clerk auth pages

**Layout:** centered card on subtle gradient background

```
┌──────────────────────────┐
│                          │
│   ┌──────────────────┐   │
│   │  [Logo]          │   │
│   │                  │   │
│   │  Welcome back    │   │
│   │                  │   │
│   │  [Email input]   │   │
│   │  [Password input]│   │
│   │                  │   │
│   │  [Login button]  │   │
│   │                  │   │
│   │  ── or ──        │   │
│   │                  │   │
│   │  [Google Login]  │   │
│   │                  │   │
│   │  Don't have an   │   │
│   │  account? Sign up│   │
│   └──────────────────┘   │
│                          │
└──────────────────────────┘
```

- Use `Card` + `Form` (React Hook Form + Zod validation)
- Inputs: `Input` + `Label` from shadcn
- Validation: inline error messages, field highlighting
- Google OAuth: button with Google icon
- Link to `/register`
- **After login:** store `access_token` in localStorage, redirect to previous page or home

### 6.7 Register page (`/register`)

Same layout as login, fields: Full name, Email, Password, Confirm password.
Link to `/login`. After register → redirect to email verification page.

### 6.8 404 page

- Centered: large "404" number, "Page not found" text, "Go home" link
- Subtle, clean, on-brand

---

## 7. Interaction patterns

| Pattern | Implementation |
|---------|---------------|
| **Loading states** | shadcn `Skeleton` for cards, lists; full-page spinner for route transitions |
| **Empty states** | Custom `EmptyState` component with illustration + message + CTA |
| **Error states** | Inline alert (shadcn style) + retry button; `ErrorBoundary` at route level |
| **Toast notifications** | Sonner: success (green), error (red), info (blue) |
| **Page transitions** | Framer Motion `AnimatePresence` with fade + slight translateY |
| **Card hover** | `translateY(-2px)` + shadow increase, 150ms ease |
| **Focus rings** | `ring-2 ring-ring ring-offset-2` (Tailwind + shadcn default) |
| **Mobile navigation** | Hamburger → `Sheet` sliding from right, full links list |
| **Breadcrumbs** | `Home / Courses / [Title]` on detail + study pages |
| **Active nav link** | Bottom border indicator (2px, primary) on desktop; background highlight on mobile |
| **Scroll to top** | On route change |
| **Keyboard navigation** | All interactive elements focusable; Escape closes dialogs/sheets |

---

## 8. Responsive breakpoints

| Breakpoint | Name | Layout behavior |
|------------|------|-----------------|
| `< 640px` | **sm** | Single column, stacked cards, hamburger nav, no sidebar |
| `640–768px` | **md** | 2-column card grid, still hamburger nav |
| `768–1024px` | **lg** | Top nav visible, 3-column grid, filter sidebar on catalog |
| `> 1024px` | **xl** | Full layout, study hub sidebar, sticky price card on detail |

**Touch targets:** minimum 44×44px for all interactive elements on mobile.

---

## 9. File structure (target)

```
frontend/src/
├── main.tsx
├── App.tsx                       # Routes + providers (QueryClient, Router)
├── api/
│   ├── client.ts                 # fetch wrapper with auth header
│   ├── courses.ts                # TanStack Query hooks: useCourses, useCourse
│   ├── studyHub.ts               # useContentTree
│   ├── auth.ts                   # useLogin, useRegister, useLogout, useMe
│   └── types.ts                  # API response types
├── components/
│   ├── ui/                       # shadcn/ui components (Button, Card, etc.)
│   ├── layout/
│   │   ├── TopNav.tsx            # Marketing nav with mobile drawer
│   │   ├── Sidebar.tsx           # Study hub sidebar
│   │   ├── Footer.tsx
│   │   ├── MarketingLayout.tsx   # TopNav + Outlet + Footer
│   │   └── StudyLayout.tsx       # Sidebar + compact top bar + Outlet
│   ├── course/
│   │   ├── CourseCard.tsx
│   │   ├── CourseGrid.tsx
│   │   ├── PriceTag.tsx
│   │   └── ContentOutlineItem.tsx
│   ├── study/
│   │   ├── ContentTreeItem.tsx
│   │   ├── SidebarNav.tsx
│   │   └── ProgressBar.tsx
│   ├── shared/
│   │   ├── PageHeader.tsx        # Breadcrumb + title
│   │   ├── EmptyState.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── AuthGuard.tsx
│   └── home/
│       ├── HeroSection.tsx
│       ├── StepCard.tsx
│       ├── FeaturedCourses.tsx
│       └── ValueProps.tsx
├── hooks/
│   ├── useAuth.ts                # Auth context + token management
│   └── useMediaQuery.ts          # Responsive helpers
├── lib/
│   ├── utils.ts                  # cn() helper (Tailwind merge)
│   └── constants.ts              # Route paths, API paths
├── pages/
│   ├── HomePage.tsx
│   ├── CoursesPage.tsx
│   ├── CourseDetailPage.tsx
│   ├── StudyHubLandingPage.tsx
│   ├── StudyHubPage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   └── NotFoundPage.tsx
└── styles/
    └── globals.css               # Tailwind directives + CSS variable overrides
```

---

## 10. Accessibility checklist

- [ ] All images have `alt` text
- [ ] Form inputs have associated `<label>` elements
- [ ] Focus is visible on all interactive elements (shadcn default ring)
- [ ] Color contrast meets WCAG AA (4.5:1 for body text)
- [ ] Navigation landmarks: `<nav>`, `<main>`, `<footer>`, `<aside>` for sidebar
- [ ] Dialogs trap focus (Radix handles this)
- [ ] Keyboard: Tab through all links/buttons, Enter to activate, Escape to close overlays
- [ ] Screen reader: route changes announced (React Router + `aria-live`)
- [ ] Touch targets ≥ 44px on mobile

---

## 11. Backend API endpoints used

All under `VITE_API_URL` (e.g. `http://localhost:8000/api/v1`):

| Endpoint | Used by | Auth |
|----------|---------|------|
| `GET /courses` | CoursesPage, HomePage teaser | Optional |
| `GET /courses/{slug}` | CourseDetailPage | Optional |
| `GET /courses/{course_id}/content` | StudyHubPage | Optional |
| `GET /content/{id}` | Future content viewer | Required |
| `GET /content/{id}/video` | Future video player | Required |
| `GET /content/{id}/note` | Future note viewer | Required |
| `GET /content/{id}/live` | Future live class | Required |
| `PATCH /content/{id}/progress` | Progress tracking | Required |
| `POST /auth/register` | RegisterPage | No |
| `POST /auth/verify-email` | Email verification flow | No |
| `POST /auth/login` | LoginPage | No |
| `POST /auth/refresh` | Token refresh interceptor | Cookie |
| `POST /auth/logout` | Logout action | Cookie |
| `GET /auth/me` | Current user state | Required |
| `GET /auth/google` | Google OAuth redirect | No |

---

## 12. Key dependencies to install

```bash
npm install @tanstack/react-query react-hook-form @hookform/resolvers zod
npm install framer-motion sonner lucide-react
npm install tailwindcss postcss autoprefixer    # then: npx tailwindcss init -p
npm install -D @types/node
# shadcn/ui init:
npx shadcn-ui@latest init
# Then add components:
npx shadcn-ui@latest add button card badge input label select dialog sheet \
  dropdown-menu separator skeleton avatar tabs progress tooltip scroll-area \
  accordion form navigation-menu
```

---

## 13. Implementation priorities

1. **Tailwind + shadcn/ui setup** (globals.css, tailwind.config, cn utility)
2. **Layouts** (MarketingLayout with TopNav + Footer, StudyLayout with Sidebar)
3. **Home page** (hero, steps, featured courses with TanStack Query)
4. **Courses catalog** (grid, filters, pagination)
5. **Course detail** (tabs, outline, sticky price card)
6. **Login / Register** (React Hook Form + Zod + API wiring)
7. **Study Hub** (sidebar layout, content tree)
8. **Dark mode** toggle
9. **Mobile responsive** polish
10. **Accessibility** audit

---

## Changelog

- **2026-04-08:** Initial Phase 7b shell (routes, global CSS, basic pages).
- **2026-04-08:** Redesign specification added — complete architecture for professional frontend.
