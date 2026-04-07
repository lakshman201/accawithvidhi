from __future__ import annotations

import uuid

import psycopg2
import pytest
from fastapi.testclient import TestClient

from app.config import settings
from app.main import app
from app.services import payment_service


@pytest.fixture(autouse=True)
def _high_auth_rate_limit(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(settings, "auth_rate_limit_per_minute", 10_000)


@pytest.fixture
def fixed_otp(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr("app.services.auth_service.generate_numeric_otp", lambda: "123456")


def _sync_dsn() -> str:
    return settings.database_url.replace("postgresql+asyncpg://", "postgresql://", 1)


def _set_user_role(email: str, role_name: str) -> None:
    conn = psycopg2.connect(_sync_dsn())
    try:
        with conn.cursor() as cur:
            cur.execute(
                "UPDATE users SET role_id = (SELECT id FROM roles WHERE name = %s) WHERE email = %s",
                (role_name, email),
            )
        conn.commit()
    finally:
        conn.close()


def _count_enrollments(user_email: str, course_id: int) -> int:
    conn = psycopg2.connect(_sync_dsn())
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT id FROM users WHERE email = %s", (user_email,))
            row = cur.fetchone()
            assert row is not None
            uid = int(row[0])
            cur.execute(
                "SELECT count(*) FROM enrollments WHERE user_id = %s AND course_id = %s AND is_active = true",
                (uid, course_id),
            )
            return int(cur.fetchone()[0])
    finally:
        conn.close()


def _register_verify_login(client: TestClient, email: str, password: str = "password123") -> str:
    r = client.post(
        "/api/v1/auth/register",
        json={"full_name": "Payments Tester", "email": email, "password": password},
    )
    assert r.status_code == 200, r.text
    r2 = client.post("/api/v1/auth/verify-email", json={"email": email, "code": "123456"})
    assert r2.status_code == 200, r2.text
    r3 = client.post("/api/v1/auth/login", json={"email": email, "password": password})
    assert r3.status_code == 200, r3.text
    return r3.json()["access_token"]


def test_mock_payment_verify_and_webhook_are_idempotent(fixed_otp) -> None:
    admin_email = f"admin{uuid.uuid4().hex[:8]}@example.com"
    learner_email = f"learner{uuid.uuid4().hex[:8]}@example.com"
    slug = f"payments-{uuid.uuid4().hex[:8]}"

    with TestClient(app) as client:
        admin_token = _register_verify_login(client, admin_email)
        _set_user_role(admin_email, "admin")
        learner_token = _register_verify_login(client, learner_email)

        r_create = client.post(
            "/api/v1/admin/courses",
            json={
                "title": "Payments Course",
                "slug": slug,
                "description": "Paid test course",
                "price": "149.00",
                "currency": "INR",
                "is_published": True,
            },
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert r_create.status_code == 200, r_create.text
        course_id = int(r_create.json()["id"])

        r_order = client.post(
            "/api/v1/payments/order",
            json={"course_id": course_id, "gateway": "mock"},
            headers={"Authorization": f"Bearer {learner_token}"},
        )
        assert r_order.status_code == 200, r_order.text
        order_id = int(r_order.json()["order_id"])
        gateway_order_id = str(r_order.json()["gateway_order_id"])

        payment_id = f"pay_{uuid.uuid4().hex[:10]}"
        sig = payment_service.mock_signature(gateway_order_id, payment_id)
        r_verify = client.post(
            "/api/v1/payments/verify",
            json={
                "order_id": order_id,
                "gateway_payment_id": payment_id,
                "signature": sig,
            },
            headers={"Authorization": f"Bearer {learner_token}"},
        )
        assert r_verify.status_code == 200, r_verify.text
        assert r_verify.json()["status"] == "paid"
        assert _count_enrollments(learner_email, course_id) == 1

        r_webhook = client.post(
            "/api/v1/payments/webhook/mock",
            json={
                "event": "payment.captured",
                "gateway_order_id": gateway_order_id,
                "gateway_payment_id": payment_id,
                "signature": sig,
            },
        )
        assert r_webhook.status_code == 200, r_webhook.text
        assert _count_enrollments(learner_email, course_id) == 1
