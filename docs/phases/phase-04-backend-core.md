# Phase 4 — Backend core architecture

## Goal

Stable foundation: DI, error handling, pagination, and auth dependencies before feature modules grow.

## Prerequisites

- Phase 3 complete.

## Tasks

- [x] Async SQLAlchemy session + `get_db` dependency.
- [x] Base DAO pattern (generic CRUD optional).
- [x] Service layer: business logic only; routers stay thin.
- [x] Standard error payload (status, code, message); map validation errors consistently.
- [x] `PaginatedResponse` and list query helpers per [05-api-layer.md](../05-api-layer.md).
- [x] Dependencies: `get_current_user` (optional vs required), later extended in Phase 5.

## Deliverables

- [x] Conventions documented in [runbook](../runbook.md) (where to put new routes, services, DAOs).
- [x] Example feature slice (e.g. ping or version) proves the stack.

## Validation

- New endpoints can be added without copy-pasting DB/session boilerplate incorrectly.
