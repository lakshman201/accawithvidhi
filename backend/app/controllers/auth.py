from __future__ import annotations

import secrets
from typing import Optional

from fastapi import APIRouter, Body, Depends, Query, Request, Response
from fastapi.responses import JSONResponse, RedirectResponse
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.dependencies.auth import get_current_user, get_current_user_optional
from app.dependencies.db import get_db
from app.dependencies.rate_limit import enforce_auth_rate_limit
from app.exceptions import AppError
from app.models.user import User
from app.schemas.auth import (
    ForgotPasswordRequest,
    LoginRequest,
    MessageResponse,
    RefreshRequest,
    RegisterRequest,
    RegisterResponse,
    ResetPasswordRequest,
    TokenResponse,
    VerifyEmailRequest,
)
import httpx

from app.services import auth_service
from app.services import google_oauth
from app.utils import jwt_tokens

router = APIRouter(
    prefix="/auth",
    dependencies=[Depends(enforce_auth_rate_limit)],
)


def _cookie_params() -> dict:
    return {
        "key": settings.auth_cookie_refresh_name,
        "httponly": True,
        "secure": settings.auth_cookie_secure,
        "samesite": settings.auth_cookie_samesite,
        "max_age": settings.jwt_refresh_token_exp_days * 86400,
        "path": f"{settings.api_prefix}/auth",
    }


@router.post("/register", response_model=RegisterResponse)
async def register(
    body: RegisterRequest,
    db: AsyncSession = Depends(get_db),
) -> RegisterResponse:
    _, debug_otp = await auth_service.register(
        db,
        full_name=body.full_name,
        email=str(body.email),
        password=body.password,
    )
    return RegisterResponse(
        message="Registration successful. Verify your email with the OTP sent.",
        debug_otp=debug_otp,
    )


@router.post("/verify-email", response_model=MessageResponse)
async def verify_email(
    body: VerifyEmailRequest,
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    await auth_service.verify_email(
        db,
        email=str(body.email),
        code=body.code,
    )
    return MessageResponse(message="Email verified.")


@router.post("/login", response_model=TokenResponse)
async def login(
    body: LoginRequest,
    db: AsyncSession = Depends(get_db),
) -> Response:
    user = await auth_service.login(
        db,
        email=str(body.email),
        password=body.password,
    )
    access, raw_refresh = await auth_service.issue_token_pair(db, user)
    resp = JSONResponse(
        content=TokenResponse(
            access_token=access,
            expires_in=settings.jwt_access_token_exp_minutes * 60,
        ).model_dump(),
    )
    resp.set_cookie(value=raw_refresh, **_cookie_params())
    return resp


@router.post("/refresh", response_model=TokenResponse)
async def refresh(
    request: Request,
    body: Optional[RefreshRequest] = Body(default=None),
    db: AsyncSession = Depends(get_db),
) -> Response:
    raw = None
    if body is not None and body.refresh_token:
        raw = body.refresh_token
    if raw is None:
        raw = request.cookies.get(settings.auth_cookie_refresh_name)
    if not raw:
        raise AppError("REFRESH_MISSING", "Refresh token missing", status_code=401)

    access, new_raw = await auth_service.refresh_access_token(db, raw_refresh=raw)
    resp = JSONResponse(
        content=TokenResponse(
            access_token=access,
            expires_in=settings.jwt_access_token_exp_minutes * 60,
        ).model_dump(),
    )
    resp.set_cookie(value=new_raw, **_cookie_params())
    return resp


@router.post("/logout")
async def logout(
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> JSONResponse:
    raw = request.cookies.get(settings.auth_cookie_refresh_name)
    await auth_service.logout(db, raw_refresh=raw)
    resp = JSONResponse(content={"message": "Logged out"})
    resp.delete_cookie(
        key=settings.auth_cookie_refresh_name,
        path=f"{settings.api_prefix}/auth",
    )
    return resp


@router.post("/password/forgot", response_model=MessageResponse)
async def password_forgot(
    body: ForgotPasswordRequest,
    db: AsyncSession = Depends(get_db),
) -> MessageResponse | JSONResponse:
    debug = await auth_service.forgot_password(db, email=str(body.email))
    msg = MessageResponse(
        message="If an account exists for this email, a reset code was sent.",
    )
    if debug is not None:
        return JSONResponse(content={**msg.model_dump(), "debug_otp": debug})
    return msg


@router.post("/password/reset", response_model=MessageResponse)
async def password_reset(
    body: ResetPasswordRequest,
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    await auth_service.reset_password(
        db,
        email=str(body.email),
        code=body.code,
        new_password=body.new_password,
    )
    return MessageResponse(message="Password updated.")


@router.get("/google")
async def google_start() -> RedirectResponse:
    if not settings.google_oauth_client_id or not settings.google_oauth_client_secret:
        raise AppError(
            "OAUTH_NOT_CONFIGURED",
            "Google OAuth is not configured (set GOOGLE_OAUTH_* in .env)",
            status_code=503,
        )
    nonce = secrets.token_urlsafe(16)
    state = jwt_tokens.create_oauth_state_token(nonce=nonce)
    url = google_oauth.google_authorize_url(state=state)
    return RedirectResponse(url=url, status_code=302)


@router.get("/google/callback")
async def google_callback(
    code: Optional[str] = Query(None),
    state: Optional[str] = Query(None),
    error: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
) -> Response:
    if error:
        raise AppError("OAUTH_DENIED", f"OAuth error: {error}", status_code=400)
    if not code or not state:
        raise AppError("OAUTH_INVALID", "Missing code or state", status_code=400)
    if not settings.google_oauth_client_id or not settings.google_oauth_client_secret:
        raise AppError(
            "OAUTH_NOT_CONFIGURED",
            "Google OAuth is not configured",
            status_code=503,
        )
    try:
        payload = jwt_tokens.decode_oauth_state_token(state)
    except Exception as exc:
        raise AppError("OAUTH_INVALID", "Invalid state", status_code=400) from exc
    if payload.get("typ") != "oauth_state":
        raise AppError("OAUTH_INVALID", "Invalid state token", status_code=400)

    try:
        tokens = await google_oauth.exchange_google_code(code=code)
    except httpx.HTTPError as exc:
        raise AppError(
            "OAUTH_TOKEN",
            "Failed to exchange authorization code with Google",
            status_code=502,
        ) from exc
    access_token = tokens.get("access_token")
    if not access_token:
        raise AppError("OAUTH_TOKEN", "No access token from Google", status_code=502)

    try:
        profile = await google_oauth.fetch_google_userinfo(access_token=access_token)
    except httpx.HTTPError as exc:
        raise AppError(
            "OAUTH_PROFILE",
            "Failed to load Google user profile",
            status_code=502,
        ) from exc
    google_sub = profile.get("sub")
    email = profile.get("email")
    name = profile.get("name") or ""
    if not google_sub or not email:
        raise AppError("OAUTH_PROFILE", "Incomplete Google profile", status_code=400)

    user = await auth_service.upsert_google_user(
        db,
        google_sub=str(google_sub),
        email=str(email),
        full_name=str(name),
    )
    access, raw_refresh = await auth_service.issue_token_pair(db, user)
    resp = JSONResponse(
        content=TokenResponse(
            access_token=access,
            expires_in=settings.jwt_access_token_exp_minutes * 60,
        ).model_dump(),
    )
    resp.set_cookie(value=raw_refresh, **_cookie_params())
    return resp


@router.get("/me")
async def auth_me(
    user: User = Depends(get_current_user),
) -> dict:
    return {
        "id": user.id,
        "email": user.email,
        "full_name": user.full_name,
        "role_id": user.role_id,
        "is_email_verified": user.is_email_verified,
    }


@router.get("/status")
async def auth_status(
    user: Optional[User] = Depends(get_current_user_optional),
) -> dict:
    return {"authenticated": user is not None, "user_id": user.id if user else None}
