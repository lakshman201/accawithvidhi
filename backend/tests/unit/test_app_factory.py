from app.main import create_app


def test_create_app_registers_health_routes() -> None:
    app = create_app()
    paths = {route.path for route in app.routes}

    assert "/health" in paths
    assert "/api/v1/health" in paths
    assert "/api/v1/ping" in paths
