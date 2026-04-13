from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_ping_returns_ok() -> None:
    response = client.get("/api/v1/ping")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_request_id_header_round_trip() -> None:
    response = client.get("/api/v1/ping", headers={"X-Request-ID": "test-req-1"})

    assert response.status_code == 200
    assert response.headers.get("X-Request-ID") == "test-req-1"


def test_not_found_uses_error_envelope() -> None:
    response = client.get("/api/v1/does-not-exist")

    assert response.status_code == 404
    body = response.json()
    assert "error" in body
    assert body["error"]["code"] == "HTTP_ERROR"
