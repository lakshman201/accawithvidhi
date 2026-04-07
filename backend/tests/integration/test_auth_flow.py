"""Requires Postgres with migrations applied (see docs/auth-implementation.md)."""

from __future__ import annotations

import uuid

import pytest
from fastapi.testclient import TestClient

from app.config import settings
from app.main import app


@pytest.fixture(autouse=True)
def _high_auth_rate_limit(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(settings, "auth_rate_limit_per_minute", 10_000)


@pytest.fixture
def fixed_otp(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr("app.services.auth_service.generate_numeric_otp", lambda: "123456")


def test_register_verify_login_refresh_logout(fixed_otp) -> None:
    email = f"u{uuid.uuid4().hex[:10]}@example.com"
    with TestClient(app) as client:
        r = client.post(
            "/api/v1/auth/register",
            json={
                "full_name": "Auth Test",
                "email": email,
                "password": "password123",
            },
        )
        assert r.status_code == 200, r.text

        r2 = client.post(
            "/api/v1/auth/verify-email",
            json={"email": email, "code": "123456"},
        )
        assert r2.status_code == 200, r2.text

        r3 = client.post(
            "/api/v1/auth/login",
            json={"email": email, "password": "password123"},
        )
        assert r3.status_code == 200, r3.text
        body = r3.json()
        assert "access_token" in body
        assert body.get("token_type") == "bearer"
        refresh = r3.cookies.get("refresh_token")
        assert refresh

        r4 = client.post("/api/v1/auth/refresh", cookies={"refresh_token": refresh})
        assert r4.status_code == 200, r4.text
        new_refresh = r4.cookies.get("refresh_token")
        assert new_refresh

        access = r4.json()["access_token"]
        r5 = client.get(
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {access}"},
        )
        assert r5.status_code == 200
        assert r5.json()["email"] == email

        r6 = client.post(
            "/api/v1/auth/logout",
            cookies={"refresh_token": new_refresh},
        )
        assert r6.status_code == 200

        r7 = client.post(
            "/api/v1/auth/refresh",
            json={"refresh_token": new_refresh},
        )
        assert r7.status_code == 401


def test_refresh_reuse_revokes_family(fixed_otp) -> None:
    """After rotation, presenting the old refresh token triggers reuse handling (401)."""
    email = f"u{uuid.uuid4().hex[:10]}@example.com"
    with TestClient(app) as client:
        client.post(
            "/api/v1/auth/register",
            json={
                "full_name": "Reuse Test",
                "email": email,
                "password": "password123",
            },
        )
        client.post(
            "/api/v1/auth/verify-email",
            json={"email": email, "code": "123456"},
        )
        r = client.post(
            "/api/v1/auth/login",
            json={"email": email, "password": "password123"},
        )
        old_refresh = r.cookies.get("refresh_token")
        assert old_refresh

        r2 = client.post("/api/v1/auth/refresh", cookies={"refresh_token": old_refresh})
        assert r2.status_code == 200
        new_refresh = r2.cookies.get("refresh_token")
        assert new_refresh and new_refresh != old_refresh

        r3 = client.post("/api/v1/auth/refresh", cookies={"refresh_token": old_refresh})
        assert r3.status_code == 401
