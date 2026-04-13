# Phase 2 — Repo & environment bootstrap

## Goal

Have backend, frontend, and local dependencies runnable with one documented path; quality tools wired.

## Prerequisites

- Phase 1 started (env URLs knowable).

## Version Constraints

| Component | Version | Notes |
|-----------|---------|-------|
| Python | **3.12+** | Required for modern async features |
| Node.js | **20+ LTS** | Required for Vite + modern packages |
| PostgreSQL | **15** | For JSONB, enum support |
| Redis | **7** | For modern Redis commands |
| React | **18+** | With TypeScript 5+ |
| Docker | **24+** | For better compose v2 support |

## Tasks

### Backend

- [x] FastAPI app skeleton matching [05-api-layer.md](../05-api-layer.md) (folders: `models`, `schemas`, `dao`, `services`, `controllers`, etc.).
- [x] `config.py` (Pydantic settings) + `.env.example` (no real secrets).
- [x] Health route: `GET /health` or `/api/v1/health`.

### Frontend

- [x] React + TypeScript app (Vite preferred).
- [x] `.env.example` with `VITE_*` or `NEXT_PUBLIC_*` API base URL as applicable.
- [x] **Do not** lock final UI here; shell layout only. UX consistency is decided per feature in Plan Mode ([phases README](README.md)).

### Local infra

- [x] `docker-compose.yml`: PostgreSQL 15 + Redis 7 (versions pinned).
- [x] README or [runbook](../runbook.md): clone → copy env → compose up → run API → run web.

### Quality gates

- [x] Python: `ruff`, `mypy`, `pytest` in CI or `Makefile`.
- [x] Frontend: ESLint + Prettier + typecheck.

## Deliverables

- [ ] Both apps start locally; health check passes.
- [ ] `.env.example` files committed; real `.env` gitignored.

## Validation

- Fresh machine (or teammate) can follow runbook and reach health + blank UI.
