from __future__ import annotations

import uuid
import asyncio

import psycopg2
import pytest
from fastapi.testclient import TestClient

from app.config import settings
from app.db.session import engine
from app.main import app


@pytest.fixture(autouse=True)
def _high_auth_rate_limit(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(settings, "auth_rate_limit_per_minute", 10_000)


@pytest.fixture
def fixed_otp(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr("app.services.auth_service.generate_numeric_otp", lambda: "123456")


@pytest.fixture(autouse=True)
def _reset_engine_pool() -> None:
    asyncio.run(engine.dispose())
    yield
    asyncio.run(engine.dispose())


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


def _insert_enrollment(user_email: str, course_id: int) -> None:
    conn = psycopg2.connect(_sync_dsn())
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT id FROM users WHERE email = %s", (user_email,))
            uid = cur.fetchone()[0]
            cur.execute(
                """
                INSERT INTO enrollments (user_id, course_id, order_id, is_active)
                VALUES (%s, %s, NULL, true)
                ON CONFLICT ON CONSTRAINT uq_enrollments_user_course
                DO UPDATE SET is_active = EXCLUDED.is_active
                """,
                (uid, course_id),
            )
        conn.commit()
    finally:
        conn.close()


def _register_verify_login(client: TestClient, email: str, password: str = "password123") -> str:
    assert (
        client.post(
            "/api/v1/auth/register",
            json={"full_name": "Study Hub Tester", "email": email, "password": password},
        ).status_code
        == 200
    )
    assert client.post("/api/v1/auth/verify-email", json={"email": email, "code": "123456"}).status_code == 200
    r = client.post("/api/v1/auth/login", json={"email": email, "password": password})
    assert r.status_code == 200, r.text
    return r.json()["access_token"]


def test_study_hub_content_access_and_progress(fixed_otp) -> None:
    admin_email = f"admin{uuid.uuid4().hex[:8]}@example.com"
    learner_email = f"learner{uuid.uuid4().hex[:8]}@example.com"
    stranger_email = f"stranger{uuid.uuid4().hex[:8]}@example.com"

    with TestClient(app) as client:
        admin_token = _register_verify_login(client, admin_email)
        _set_user_role(admin_email, "admin")

        slug = f"hub-course-{uuid.uuid4().hex[:8]}"
        c = client.post(
            "/api/v1/admin/courses",
            json={"title": "Hub Course", "slug": slug, "price": "10.00", "currency": "INR"},
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert c.status_code == 200, c.text
        course_id = c.json()["id"]
        assert (
            client.post(
                f"/api/v1/admin/courses/{course_id}/publish",
                headers={"Authorization": f"Bearer {admin_token}"},
            ).status_code
            == 200
        )

        free_item = client.post(
            "/api/v1/admin/content",
            json={
                "course_id": course_id,
                "title": "Free Note",
                "content_type": "note",
                "is_free": True,
                "is_published": True,
                "sort_order": 1,
            },
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        paid_item = client.post(
            "/api/v1/admin/content",
            json={
                "course_id": course_id,
                "title": "Paid Video",
                "content_type": "video",
                "is_free": False,
                "is_published": True,
                "sort_order": 2,
            },
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert free_item.status_code == 200
        assert paid_item.status_code == 200
        free_id = free_item.json()["id"]
        paid_id = paid_item.json()["id"]
        live_item = client.post(
            "/api/v1/admin/content",
            json={
                "course_id": course_id,
                "title": "Live Session",
                "content_type": "live",
                "is_free": False,
                "is_published": True,
                "sort_order": 3,
            },
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert live_item.status_code == 200
        live_id = live_item.json()["id"]

        assert (
            client.post(
                f"/api/v1/admin/content/{free_id}/note",
                json={"body": "hello", "pdf_url": "https://example.com/note.pdf"},
                headers={"Authorization": f"Bearer {admin_token}"},
            ).status_code
            == 200
        )
        assert (
            client.post(
                f"/api/v1/admin/content/{paid_id}/video",
                json={"provider": "youtube", "embed_url": "https://youtube.com/embed/x"},
                headers={"Authorization": f"Bearer {admin_token}"},
            ).status_code
            == 200
        )
        assert (
            client.post(
                f"/api/v1/admin/content/{live_id}/live",
                json={
                    "provider": "100ms",
                    "scheduled_at": "2026-04-09T10:00:00Z",
                    "status": "scheduled",
                    "join_url": "https://live.example.com/room",
                },
                headers={"Authorization": f"Bearer {admin_token}"},
            ).status_code
            == 200
        )

        guest_tree = client.get(f"/api/v1/courses/{course_id}/content")
        assert guest_tree.status_code == 200
        assert len(guest_tree.json()) == 3
        assert guest_tree.json()[0]["can_access"] is False

        learner_token = _register_verify_login(client, learner_email)
        stranger_token = _register_verify_login(client, stranger_email)

        learner_tree = client.get(
            f"/api/v1/courses/{course_id}/content",
            headers={"Authorization": f"Bearer {learner_token}"},
        )
        assert learner_tree.status_code == 200
        assert learner_tree.json()[0]["can_access"] is True
        assert learner_tree.json()[1]["can_access"] is False
        assert learner_tree.json()[2]["can_access"] is False

        assert client.get(f"/api/v1/content/{free_id}").status_code == 401
        assert client.get(f"/api/v1/content/{paid_id}").status_code == 401

        assert (
            client.get(
                f"/api/v1/content/{free_id}",
                headers={"Authorization": f"Bearer {learner_token}"},
            ).status_code
            == 200
        )
        assert (
            client.get(
                f"/api/v1/content/{paid_id}",
                headers={"Authorization": f"Bearer {learner_token}"},
            ).status_code
            == 403
        )

        _insert_enrollment(learner_email, course_id)
        assert (
            client.get(
                f"/api/v1/content/{paid_id}",
                headers={"Authorization": f"Bearer {learner_token}"},
            ).status_code
            == 200
        )
        assert (
            client.get(
                f"/api/v1/content/{paid_id}/video",
                headers={"Authorization": f"Bearer {learner_token}"},
            ).status_code
            == 200
        )
        assert (
            client.get(
                f"/api/v1/content/{live_id}/live",
                headers={"Authorization": f"Bearer {learner_token}"},
            ).status_code
            == 200
        )
        assert (
            client.get(
                f"/api/v1/content/{free_id}/note",
                headers={"Authorization": f"Bearer {learner_token}"},
            ).status_code
            == 200
        )
        assert (
            client.get(
                f"/api/v1/content/{paid_id}",
                headers={"Authorization": f"Bearer {stranger_token}"},
            ).status_code
            == 403
        )

        p1 = client.patch(
            f"/api/v1/content/{paid_id}/progress",
            json={"progress_percent": 40},
            headers={"Authorization": f"Bearer {learner_token}"},
        )
        p2 = client.patch(
            f"/api/v1/content/{paid_id}/progress",
            json={"progress_percent": 100},
            headers={"Authorization": f"Bearer {learner_token}"},
        )
        assert p1.status_code == 200, p1.text
        assert p2.status_code == 200, p2.text
        assert p2.json()["is_completed"] is True
