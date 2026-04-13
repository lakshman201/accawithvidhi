# Requirement: API Layer (DTOs, DAOs, Controllers, Services)

## What the specification requires

- **Structure:** FastAPI app with `models/`, `schemas/` (Pydantic DTOs), `dao/`, `services/`, `controllers/` (routers), `middleware/`, `jobs/`, `utils/`, `tests/`.
- **DTOs:** Examples for auth, courses, tests, pagination wrapper.
- **REST surface:** Full route list under `/api/v1/` for auth, users, courses, content, videos, live, notes, tests, attempts, payments, certificates, forum, admin.

## How we will fulfill it

1. **Layering:** Routers only parse/validate HTTP and call services; services hold business rules and call DAOs; DAOs run SQLAlchemy queries. No business logic in routers.
2. **Pydantic v2:** Request/response models with strict validation; use `PaginatedResponse[T]` for list endpoints; return stable field names (`is_enrolled`, etc.).
3. **Versioning:** Mount all routes under `/api/v1` for forward compatibility.
4. **OpenAPI:** FastAPI auto-docs; keep DTOs aligned with frontend TypeScript types (generate or hand-maintain shared types).
5. **Error contract:** Consistent HTTP status codes (401/403/404/422) and error body shape for the React app.

## Acceptance checklist

- [ ] Every route listed in the spec exists or is explicitly deferred with a stub and ticket.
- [ ] Admin routes protected by `admin`/`super_admin` dependencies.
- [ ] Integration tests cover critical route groups (`15-testing.md`).
