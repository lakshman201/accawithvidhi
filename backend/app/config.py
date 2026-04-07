from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "accawithvidhi-api"
    app_env: str = "development"
    app_debug: bool = True
    app_host: str = "0.0.0.0"
    app_port: int = 8000
    api_prefix: str = "/api/v1"
    database_url: str = "postgresql+asyncpg://postgres:postgres@127.0.0.1:5433/accawithvidhi"
    redis_url: str = "redis://localhost:6379/0"

    # JWT access (HS256). Production may switch to RS256; see docs/auth-implementation.md
    jwt_secret: str = Field(
        default="dev-only-change-me-min-32-chars-for-hs256!!",
        min_length=32,
    )
    jwt_algorithm: str = "HS256"
    jwt_access_token_exp_minutes: int = 15
    jwt_refresh_token_exp_days: int = 30

    otp_exp_minutes: int = 15
    auth_rate_limit_per_minute: int = 30
    auth_cookie_refresh_name: str = "refresh_token"
    auth_cookie_secure: bool = True
    auth_cookie_samesite: str = "strict"
    # When True, register/verify OTP responses include `debug_otp` (tests / local only)
    auth_debug_return_otp: bool = False

    # Google OAuth (leave empty to disable Google routes)
    google_oauth_client_id: str = ""
    google_oauth_client_secret: str = ""
    google_oauth_redirect_uri: str = "http://127.0.0.1:8000/api/v1/auth/google/callback"

    # Comma-separated origins for browser clients. Empty disables CORS. Override in production.
    cors_allowed_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    payment_mock_secret: str = "dev-mock-payment-secret"
    payment_webhook_secret: str = "dev-mock-webhook-secret"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @field_validator("auth_cookie_samesite")
    @classmethod
    def validate_samesite(cls, v: str) -> str:
        allowed = {"strict", "lax", "none"}
        if v.lower() not in allowed:
            raise ValueError(f"auth_cookie_samesite must be one of {allowed}")
        return v.lower()


settings = Settings()
