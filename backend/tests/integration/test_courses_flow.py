"""Requires Postgres with migrations applied (see docs/runbook.md)."""

from __future__ import annotations

import uuid
from typing import Optional

import psycopg2
import pytest
from fastapi import HTTPException
from fastapi.testclient import TestClient

from app.config import settings
from app.main import app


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


def _insert_enrollment(user_email: str, course_id: int) -> None:
    conn = psycopg2.connect(_sync_dsn())
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT id FROM users WHERE email = %s", (user_email,))
            row = cur.fetchone()
            assert row is not None
            uid = row[0]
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


def _insert_two_content_items(course_id: int) -> tuple[int, int]:
    conn = psycopg2.connect(_sync_dsn())
    try:
        with conn.cursor() as cur:
            cur.execute(
                """
                INSERT INTO content_items
                    (course_id, title, content_type, is_free, is_published, sort_order)
                VALUES (%s, %s, 'note', true, true, 0)
                RETURNING id
                """,
                (course_id, "Free intro"),
            )
            free_id = int(cur.fetchone()[0])
            cur.execute(
                """
                INSERT INTO content_items
                    (course_id, title, content_type, is_free, is_published, sort_order)
                VALUES (%s, %s, 'video', false, true, 1)
                RETURNING id
                """,
                (course_id, "Paid deep dive"),
            )
            paid_id = int(cur.fetchone()[0])
        conn.commit()
        return free_id, paid_id
    finally:
        conn.close()


def _run_access_checks(
    *,
    free_id: int,
    paid_id: int,
    learner_email: str,
    stranger_email: str,
) -> None:
    import asyncio

    from sqlalchemy import select

    from app.db.session import async_session_factory
    from app.models.user import User
    from app.services import access_service

    async def _run() -> None:
        async with async_session_factory() as db:
            for cid, email, expect in (
                (free_id, None, 401),
                (paid_id, None, 401),
                (free_id, learner_email, 200),
                (paid_id, learner_email, 200),
                (paid_id, stranger_email, 403),
            ):
                user: Optional[User] = None
                if email:
                    u = await db.execute(select(User).where(User.email == email))
                    user = u.scalar_one()
                if expect == 200:
                    row = await access_service.check_content_access(db, content_item_id=cid, user=user)
                    assert row.id == cid
                else:
                    with pytest.raises(HTTPException) as ei:
                        await access_service.check_content_access(db, content_item_id=cid, user=user)
                    assert ei.value.status_code == expect

    asyncio.run(_run())


def _register_verify_login(client: TestClient, email: str, password: str = "password123") -> str:
    r = client.post(
        "/api/v1/auth/register",
        json={"full_name": "Course Tester", "email": email, "password": password},
    )
    assert r.status_code == 200, r.text
    r2 = client.post("/api/v1/auth/verify-email", json={"email": email, "code": "123456"})
    assert r2.status_code == 200, r2.text
    r3 = client.post("/api/v1/auth/login", json={"email": email, "password": password})
    assert r3.status_code == 200, r3.text
    return r3.json()["access_token"]


def test_courses_list_detail_enrollment_and_access(fixed_otp) -> None:
    admin_email = f"admin{uuid.uuid4().hex[:10]}@example.com"
    learner_email = f"learn{uuid.uuid4().hex[:10]}@example.com"
    stranger_email = f"str{uuid.uuid4().hex[:10]}@example.com"

    with TestClient(app) as client:
        admin_token = _register_verify_login(client, admin_email)
        _set_user_role(admin_email, "admin")

        slug = f"test-course-{uuid.uuid4().hex[:8]}"
        r_create = client.post(
            "/api/v1/admin/courses",
            json={
                "title": "Phase 6 Course",
                "slug": slug,
                "description": "Desc",
                "price": "99.00",
                "currency": "INR",
                "category": "ACCA",
                "tags": ["f1", "paper1"],
                "is_published": False,
            },
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert r_create.status_code == 200, r_create.text
        course_id = r_create.json()["id"]

        r_list_empty = client.get("/api/v1/courses")
        assert r_list_empty.status_code == 200
        slugs = [x["slug"] for x in r_list_empty.json()["items"]]
        assert slug not in slugs

        r_pub = client.post(
            f"/api/v1/admin/courses/{course_id}/publish",
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert r_pub.status_code == 200, r_pub.text

        r_list = client.get("/api/v1/courses", params={"category": "ACCA", "tag": "f1"})
        assert r_list.status_code == 200
        body = r_list.json()
        assert body["total"] >= 1
        assert any(x["slug"] == slug for x in body["items"])

        r_detail_guest = client.get(f"/api/v1/courses/{slug}")
        assert r_detail_guest.status_code == 200
        assert r_detail_guest.json()["is_enrolled"] is None

        learner_token = _register_verify_login(client, learner_email)
        r_detail_user = client.get(
            f"/api/v1/courses/{slug}",
            headers={"Authorization": f"Bearer {learner_token}"},
        )
        assert r_detail_user.status_code == 200
        assert r_detail_user.json()["is_enrolled"] is False

        _insert_enrollment(learner_email, course_id)

        r_detail_enr = client.get(
            f"/api/v1/courses/{slug}",
            headers={"Authorization": f"Bearer {learner_token}"},
        )
        assert r_detail_enr.status_code == 200
        assert r_detail_enr.json()["is_enrolled"] is True

        free_id, paid_id = _insert_two_content_items(course_id)

        _register_verify_login(client, stranger_email)

        r_del = client.delete(
            f"/api/v1/admin/courses/{course_id}",
            headers={"Authorization": f"Bearer {admin_token}"},
        )
        assert r_del.status_code == 409, r_del.text

    _run_access_checks(
        free_id=free_id,
        paid_id=paid_id,
        learner_email=learner_email,
        stranger_email=stranger_email,
    )
