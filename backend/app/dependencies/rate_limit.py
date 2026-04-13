from __future__ import annotations

import asyncio
import time

from fastapi import Request

from app.config import settings
from app.exceptions import AppError

_lock = asyncio.Lock()
_buckets: dict[str, list[float]] = {}


async def enforce_auth_rate_limit(request: Request) -> None:
    """Simple in-memory sliding window (single process; use Redis in production)."""
    client = request.client
    ip = client.host if client else "unknown"
    key = f"auth:{ip}"
    window = 60.0
    limit = float(settings.auth_rate_limit_per_minute)
    now = time.monotonic()
    async with _lock:
        bucket = _buckets.setdefault(key, [])
        cutoff = now - window
        bucket[:] = [t for t in bucket if t > cutoff]
        if len(bucket) >= limit:
            raise AppError(
                "RATE_LIMIT",
                "Too many requests; try again later",
                status_code=429,
            )
        bucket.append(now)
