from __future__ import annotations

import time
from typing import Any

import jwt

from app.config import settings


def create_access_token(*, user_id: int, role_id: int) -> str:
    now = int(time.time())
    exp = now + settings.jwt_access_token_exp_minutes * 60
    payload: dict[str, Any] = {
        "sub": str(user_id),
        "role_id": role_id,
        "iat": now,
        "exp": exp,
        "typ": "access",
    }
    return jwt.encode(
        payload,
        settings.jwt_secret,
        algorithm=settings.jwt_algorithm,
    )


def decode_access_token(token: str) -> dict[str, Any]:
    return jwt.decode(
        token,
        settings.jwt_secret,
        algorithms=[settings.jwt_algorithm],
    )


def create_oauth_state_token(*, nonce: str) -> str:
    return jwt.encode(
        {"nonce": nonce, "iat": int(time.time()), "typ": "oauth_state"},
        settings.jwt_secret,
        algorithm=settings.jwt_algorithm,
    )


def decode_oauth_state_token(token: str) -> dict[str, Any]:
    return jwt.decode(
        token,
        settings.jwt_secret,
        algorithms=[settings.jwt_algorithm],
    )
