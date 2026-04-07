from app.config import Settings


def test_settings_defaults() -> None:
    settings = Settings(_env_file=None)

    assert settings.app_name == "accawithvidhi-api"
    assert settings.api_prefix == "/api/v1"
    assert settings.app_port == 8000
