# Requirement: Testing Plan

## What the specification requires

- **Unit:** Services with mocked DAOs; JWT/OTP helpers; scoring; certificate triggers; payment signature verification.
- **Integration:** TestClient + test DB—auth flows, content gating, full attempt lifecycle, payment mock + webhook, enrollment, forum.
- **E2E:** Playwright (TypeScript)—signup through verify, purchase, paid content, MCQ, certificate verify, forum, admin publish flow.
- **Coverage targets:** Unit 80%+, integration 70%+; E2E for critical happy paths.
- **CI:** Lint (ruff, mypy), unit, integration (ephemeral Postgres), Docker build, E2E on staging.

## Frontend (current)

- **Stack:** Vitest (jsdom) + React Testing Library + `@testing-library/user-event`, configured in the Vite config (`test` block).
- **Commands:** `cd frontend && npm run test` (CI), `npm run test:watch` (local).
- **Scope today:** Checkout page states (guest, enrolled, errors, mock pay success) and course-detail links to `/courses/:slug/checkout` / login. Shared fixtures live under `frontend/src/test/`.

## How we will fulfill it

1. **Fixtures:** Pytest fixtures for DB session, test user factories, role assignments, and gateway mocks.
2. **Isolation:** Integration tests use transactions or truncate between tests for speed and repeatability.
3. **E2E:** Seed staging with test gateway keys; run Playwright in CI after deploy to staging or use docker-compose stack.
4. **Gates:** PR cannot merge if lint or unit/integration fails; E2E on main or nightly if too slow for every PR.

## Acceptance checklist

- [ ] Critical paths in spec have at least one automated test each.
- [ ] Payment tests never hit real gateways in CI.
