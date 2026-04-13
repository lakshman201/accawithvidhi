"""Integration tests share a module-level async engine; Starlette TestClient uses
per-request event loops, so pooled asyncpg connections must be recycled between tests."""

from __future__ import annotations

import asyncio

import pytest

from app.db.session import engine


@pytest.fixture(autouse=True)
def _dispose_async_engine_after_test() -> None:
    yield
    asyncio.run(engine.dispose())
