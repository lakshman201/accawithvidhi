# accawithvidhi

Phase 2 bootstrap is in place with backend, frontend, and local infra skeletons.

**CI:** GitHub Actions runs frontend lint/typecheck/tests and backend ruff/mypy/unit tests — see [.github/workflows/ci.yml](.github/workflows/ci.yml).

## Quick start

### 1) Start local infra

```bash
docker compose up -d
```

### 2) Start backend

```bash
cd backend
cp .env.example .env
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
make run
```

Health check:

- `http://localhost:8000/health`
- `http://localhost:8000/api/v1/health`

### 3) Start frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Checks (lint, types, unit tests):

```bash
cd frontend && npm run lint && npm run typecheck && npm run test
```