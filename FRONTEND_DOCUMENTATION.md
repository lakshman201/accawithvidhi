# AccawithVidhi Frontend Documentation

## Project Overview

**AccawithVidhi** is an ACCA learning platform built with React, TypeScript, and Tailwind CSS. The project is structured as a monorepo with separate frontend and backend directories.

---

## Directory Structure

```
accawithvidhi/
├── frontend/                    # React + TypeScript frontend
│   ├── src/
│   │   ├── api/                # API client and endpoints
│   │   ├── components/
│   │   │   ├── layout/        # Layout components (TopNav, Footer, etc.)
│   │   │   ├── shared/        # Shared components
│   │   │   ├── study/         # Study-related components
│   │   │   └── ui/            # UI components (shadcn/ui)
│   │   ├── hooks/             # Custom React hooks
│   │   ├── lib/               # Utility functions
│   │   ├── pages/             # Page components
│   │   ├── test/              # Test utilities and fixtures
│   │   └── main.tsx           # App entry point
│   ├── index.html
│   ├── tailwind.config.ts     # Tailwind configuration
│   ├── package.json
│   └── vite.config.ts         # Vite configuration
├── backend/                    # Python FastAPI backend
└── docs/                      # Documentation
```

---

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Routing**: React Router v6
- **State Management**: React Context (useTheme, useAuth hooks)
- **Testing**: Vitest + React Testing Library
- **Icons**: Lucide React

---

## Color Scheme

The platform uses a sophisticated color scheme with these key colors:

### Primary Colors (Navy Blues)
- `#1c2f5e` - Deep navy (dark mode primary)
- `#2a4b88` - Medium navy
- `#6D8196` - Muted blue-gray (light mode)
- `#07131a`, `#0a1d28`, `#10293a` - Gradient variations

### Accent Colors
- `#7C3AED` - Purple (primary accent)
- `#D4AF37` - Gold (secondary accent)
- `#FDE68A` - Light gold (highlights)

### Additional Accents
- `#67E8F9`, `#0ea5a0` - Teal (for variety)
- `#f97316` - Orange (CTA buttons in light mode)

### Text Colors
- Dark mode: `#E6FFFA`, `#E8F0F7`, `#B8CCDE`, `#F2F6FA`
- Light mode: `#0f172a`, `#111`, `#6D8196`, `#5b5b5b`

---

## Homepage Structure (HomePage.tsx)

The homepage is the main landing page and contains multiple sections in a cohesive flow:

### 1. Top Bar Section
- **Purpose**: Contact info and social links
- **Features**:
  - Phone number and email links
  - Social media icons (LinkedIn, YouTube, Instagram)
  - Theme toggle button (sun/moon)
  - Login button
- **Styling**: Gradient background with animated decorative blur elements
- **Animations**: Hover scale effects on all interactive elements

### 2. Navigation Bar
- **Purpose**: Main navigation menu
- **Features**:
  - Left nav: Planners, Test Series, Mock Evaluation
  - Center: Logo (BEING ACCA)
  - Right nav: Consultation Call, Courses, About Us
- **Mode Differences**:
  - Light mode: Simple text links with hover effects
  - Dark mode: Expandable pill-style links with icons

### 3. Hero Section
- **Purpose**: Main marketing message with CTA
- **Features**:
  - Rotating hero slides (3 messages)
  - Animated geometric shapes on the right
  - Navigation arrows
  - Slide indicator dots
- **Animations**: Fade-in-up on load, slide-in-right for shapes

### 4. Highlight Cards Section
- **Purpose**: Quick overview of key benefits
- **Cards** (3 columns):
  - Personalized Mentorship (icon: Users)
  - Large Community (icon: Sparkles)
  - Success Stories (icon: Star)
- **Styling**: Glass-morphism effect with backdrop blur
- **Animations**: Staggered fade-in-up, hover lift effect

### 5. Section Divider
- **Purpose**: Smooth visual transition
- **Styling**: SVG wave/curve with gradient fill

### 6. About Us Section
- **Purpose**: Platform introduction
- **Features**:
  - Two-column layout (text + image placeholder)
  - Three feature points with icons (Award, Library, Heart)
  - Gradient background with decorative blur orbs
- **Animations**: Fade-in-up with hover effects on feature items

### 7. Mission & Journey Section
- **Purpose**: Platform story and goals
- **Features**:
  - Two cards side by side
  - Icons (Target, TrendingUp)
  - Glass-morphism cards with hover scale
- **Animations**: Staggered fade-in-up

### 8. Founders Section (Meet Our Founders)
- **Purpose**: Introduce the founders
- **Features**:
  - Two founder cards (Vidhi Kapoor, Tushita Gupta)
  - Tags for each founder (ACCA Affiliate, Big Four, Trader)
  - Image placeholder with decorative elements
- **Styling**: Glass-morphism cards with gradient accent blurs

### 9. Why Choose Us Section
- **Purpose**: Services and benefits
- **Features**:
  - 5 service cards in grid (Test Series, Planners, Courses, Mock Evaluation, Consultation Call)
  - Each with unique icon and color accent
- **Styling**: Glass-morphism with colored icon backgrounds
- **Animations**: Staggered fade-in-up, hover scale

### 10. Testimonials Section
- **Purpose**: Student success stories
- **Features**:
  - 6 testimonial cards in 3-column grid
  - Quote styling with large quote marks
  - Student names highlighted
- **Styling**: Glass-morphism cards
- **Animations**: Staggered fade-in-up

### 11. FAQ Section (Know Your Doubts)
- **Purpose**: Answer common questions
- **Features**:
  - Accordion component with 5 questions
  - Smooth expand/collapse animation
- **Styling**: Glass-morphism container

---

## Animations & Effects

### Custom Animations (tailwind.config.ts)

```typescript
// Keyframes
"fade-in-up": {
  "0%": { opacity: "0", transform: "translateY(20px)" },
  "100%": { opacity: "1", transform: "translateY(0)" },
},
"slide-in-right": {
  "0%": { opacity: "0", transform: "translateX(30px)" },
  "100%": { opacity: "1", transform: "translateX(0)" },
},
```

### Animation Classes Used
- `animate-fade-in-up` - Page element entrance
- `animate-slide-in-right` - Hero shapes
- `animate-pulse` - Decorative blur elements
- `hover:scale-105`, `hover:scale-110` - Button/card hover
- `hover:-translate-y-2` - Card lift effect
- `hover:rotate-6` - Icon rotation on hover
- `transition-all duration-300/500/700` - Smooth transitions

### Visual Effects
- `backdrop-blur-sm` - Glass-morphism
- `blur-3xl` - Background blur orbs
- `shadow-[...]` - Custom shadows
- `bg-gradient-to-br` - Gradient backgrounds

---

## Dark/Light Mode Support

The entire homepage supports both dark and light modes:

### Light Mode Colors
- Backgrounds: `#FFFFE3`, `#dbeafe`, white
- Text: `#0f172a`, `#111`, `#6D8196`
- Accents: Orange (`#f97316`) for primary CTA

### Dark Mode Colors
- Backgrounds: Navy gradients (`#07131a` to `#2a4b88`)
- Text: `#E6FFFA`, `#E8F0F7`, `#B8CCDE`
- Accents: Teal (`#0ea5a0`) for primary CTA

---

## Key Components

### Hooks
- `useTheme` - Manages dark/light mode (located in `hooks/useTheme.tsx`)
- `useAuth` - Authentication state management

### UI Components (shadcn/ui)
- `Button` - Styled buttons with variants
- `Accordion` - Expandable FAQ sections
- Various primitives (card, badge, input, etc.)

### Layout Components
- `MarketingLayout` - Main layout for public pages
- `TopNav` - Navigation bar (hidden on home page)
- `Footer` - Site footer

---

## Routing Structure (App.tsx)

```typescript
// Marketing Routes (MarketingLayout)
"/"                    -> HomePage
"/courses"              -> CoursesPage
"/courses/:slug"        -> CourseDetailPage
"/courses/:slug/checkout" -> CheckoutPage
"/login"                -> LoginPage
"/register"             -> RegisterPage
"/verify-email"         -> VerifyEmailPage
"/study"                -> StudyHubLandingPage

// Study Routes (StudyLayout)
"/courses/:courseId/study" -> StudyHubPage

// Fallback
"*" -> NotFoundPage (redirect to /404)
```

---

## Testing

### Test Files
- `HomePage.test.tsx` - Homepage tests (reduced after section removal)
- `App.test.tsx` - App-level integration tests

### Running Tests
```bash
npm test        # Run all tests
npm run lint    # Check code quality
npm run typecheck  # Type checking
```

---

## Prompts for AI Agents

### Prompt 1: Add New Section
```
Add a new section to the AccawithVidhi homepage after the Testimonials section.
The section should be about "Success Stats" showing:
- 15,000+ Students
- 500+ Passes
- 50+ Expert Tutors
- 100+ Mock Tests

Use the existing color scheme (navy, purple, gold).
Add glass-morphism cards with staggered animations.
Include proper dark/light mode support.
Match the styling of existing sections.
```

### Prompt 2: Update Existing Section
```
Update the FAQ section on the AccawithVidhi homepage to:
- Add 3 more FAQ questions
- Change the background gradient
- Add hover effects on accordion items
- Ensure consistency with other sections
```

### Prompt 3: Add Animations
```
Add scroll-triggered animations to the About Us section.
Use intersection observer or CSS animations.
Make elements fade in as user scrolls down.
Keep performance in mind.
```

### Prompt 4: Theme Updates
```
Change the accent color from purple (#7C3AED) to blue (#3B82F6) 
throughout the homepage. Update all relevant CSS classes.
Ensure dark mode still works properly.
```

### Prompt 5: Add New Page
```
Create a new "Contact Us" page at /contact.
Use the MarketingLayout.
Include:
- Contact form with name, email, message fields
- Contact info (phone, email)
- Map placeholder
- Match homepage styling and color scheme
```

### Prompt 6: Fix Issues
```
The highlight cards on the homepage are not showing properly on mobile.
Fix the responsive layout to stack vertically on screens < 768px.
Maintain the glass-morphism effect.
```

### Prompt 7: Performance Optimization
```
Optimize the homepage for better performance:
- Lazy load images
- Optimize animations
- Reduce bundle size
- Add proper loading states
```

---

## Important Notes for Agents

1. **Color Consistency**: Always use the defined color scheme (#1c2f5e, #2a4b88, #7C3AED, #D4AF37, #FDE68A)

2. **Dark/Light Mode**: All new sections must support both modes

3. **Animations**: Use existing animation classes or add new ones to tailwind.config.ts

4. **Testing**: Run `npm test` and `npm run lint` after making changes

5. **Glass-morphism**: Use `backdrop-blur-sm` with semi-transparent backgrounds

6. **Section Dividers**: Use consistent gradient dividers between sections

7. **Responsive Design**: Ensure mobile compatibility with proper breakpoints

---

## File References

- **Main Page**: `frontend/src/pages/HomePage.tsx`
- **Tailwind Config**: `frontend/tailwind.config.ts`
- **App Routes**: `frontend/src/App.tsx`
- **Layout**: `frontend/src/components/layout/MarketingLayout.tsx`
- **Theme Hook**: `frontend/src/hooks/useTheme.tsx`

---

*Last Updated: April 2026*