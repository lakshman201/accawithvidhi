from __future__ import annotations

from datetime import datetime, timedelta, timezone

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.exceptions import AppError
from app.models.oauth_provider import OauthProvider
from app.models.otp_code import OtpCode
from app.models.refresh_token import RefreshToken
from app.models.role import Role
from app.models.user import User
from app.utils import jwt_tokens
from app.utils.security import (
    generate_numeric_otp,
    generate_refresh_token_string,
    hash_otp_code,
    hash_password,
    hash_token,
    verify_otp_code,
    verify_password,
)


def _otp_pepper() -> str:
    return f"{settings.jwt_secret}|otp"


def _now() -> datetime:
    return datetime.now(timezone.utc)


async def _role_id_free_user(session: AsyncSession) -> int:
    result = await session.execute(select(Role.id).where(Role.name == "free_user"))
    rid = result.scalar_one_or_none()
    if rid is None:
        raise AppError("ROLE_MISSING", "free_user role not seeded", status_code=500)
    return int(rid)


async def get_user_by_email(session: AsyncSession, email: str) -> User | None:
    normalized = email.lower().strip()
    result = await session.execute(select(User).where(User.email == normalized))
    return result.scalar_one_or_none()


async def register(
    session: AsyncSession,
    *,
    full_name: str,
    email: str,
    password: str,
) -> tuple[User, str | None]:
    if await get_user_by_email(session, email):
        raise AppError("EMAIL_TAKEN", "Email already registered", status_code=409)

    role_id = await _role_id_free_user(session)
    user = User(
        role_id=role_id,
        full_name=full_name.strip(),
        email=email.lower().strip(),
        password_hash=hash_password(password),
        is_email_verified=False,
        is_active=True,
    )
    session.add(user)
    await session.flush()

    code = generate_numeric_otp()
    otp = OtpCode(
        identifier=user.email,
        user_id=user.id,
        purpose="verify_email",
        code_hash=hash_otp_code(code, secret_pepper=_otp_pepper()),
        expires_at=_now() + timedelta(minutes=settings.otp_exp_minutes),
        created_at=_now(),
    )
    session.add(otp)
    await session.flush()

    debug_otp = code if settings.auth_debug_return_otp else None
    return user, debug_otp


async def verify_email(
    session: AsyncSession,
    *,
    email: str,
    code: str,
) -> User:
    user = await get_user_by_email(session, email)
    if not user:
        raise AppError("NOT_FOUND", "User not found", status_code=404)
    if user.is_email_verified:
        raise AppError("ALREADY_VERIFIED", "Email already verified", status_code=400)

    otp = await _latest_valid_otp(session, identifier=user.email, purpose="verify_email")
    if not otp:
        raise AppError("OTP_INVALID", "Invalid or expired code", status_code=400)
    if not verify_otp_code(code, otp.code_hash, secret_pepper=_otp_pepper()):
        raise AppError("OTP_INVALID", "Invalid or expired code", status_code=400)

    otp.consumed_at = _now()
    user.is_email_verified = True
    await session.flush()
    return user


async def _latest_valid_otp(
    session: AsyncSession,
    *,
    identifier: str,
    purpose: str,
) -> OtpCode | None:
    stmt = (
        select(OtpCode)
        .where(
            OtpCode.identifier == identifier.lower().strip(),
            OtpCode.purpose == purpose,
            OtpCode.consumed_at.is_(None),
            OtpCode.expires_at > _now(),
        )
        .order_by(OtpCode.id.desc())
        .limit(1)
    )
    result = await session.execute(stmt)
    return result.scalar_one_or_none()


async def login(
    session: AsyncSession,
    *,
    email: str,
    password: str,
) -> User:
    user = await get_user_by_email(session, email)
    if not user or not user.password_hash:
        raise AppError("AUTH_INVALID", "Invalid email or password", status_code=401)
    if not verify_password(password, user.password_hash):
        raise AppError("AUTH_INVALID", "Invalid email or password", status_code=401)
    if not user.is_active:
        raise AppError("AUTH_DISABLED", "Account disabled", status_code=403)
    if not user.is_email_verified:
        raise AppError("EMAIL_NOT_VERIFIED", "Verify your email before login", status_code=403)
    return user


async def issue_token_pair(session: AsyncSession, user: User) -> tuple[str, str]:
    access = jwt_tokens.create_access_token(user_id=user.id, role_id=user.role_id)
    raw_refresh = generate_refresh_token_string()
    rt = RefreshToken(
        user_id=user.id,
        token_hash=hash_token(raw_refresh),
        expires_at=_now() + timedelta(days=settings.jwt_refresh_token_exp_days),
        created_at=_now(),
    )
    session.add(rt)
    await session.flush()
    return access, raw_refresh


async def refresh_access_token(
    session: AsyncSession,
    *,
    raw_refresh: str,
) -> tuple[str, str]:
    th = hash_token(raw_refresh)
    result = await session.execute(select(RefreshToken).where(RefreshToken.token_hash == th))
    row = result.scalar_one_or_none()

    if row is None:
        raise AppError("REFRESH_INVALID", "Invalid refresh token", status_code=401)

    if row.revoked_at is not None:
        await _revoke_all_refresh_for_user(session, user_id=row.user_id)
        raise AppError("REFRESH_REUSE", "Refresh token reuse detected", status_code=401)

    if row.expires_at <= _now():
        row.revoked_at = _now()
        await session.flush()
        raise AppError("REFRESH_EXPIRED", "Refresh token expired", status_code=401)

    user = await session.get(User, row.user_id)
    if not user or not user.is_active:
        raise AppError("AUTH_INVALID", "Invalid user", status_code=401)

    row.revoked_at = _now()
    await session.flush()

    access = jwt_tokens.create_access_token(user_id=user.id, role_id=user.role_id)
    new_raw = generate_refresh_token_string()
    new_row = RefreshToken(
        user_id=user.id,
        token_hash=hash_token(new_raw),
        expires_at=_now() + timedelta(days=settings.jwt_refresh_token_exp_days),
        created_at=_now(),
    )
    session.add(new_row)
    await session.flush()
    return access, new_raw


async def logout(session: AsyncSession, *, raw_refresh: str | None) -> None:
    if not raw_refresh:
        return
    th = hash_token(raw_refresh)
    result = await session.execute(select(RefreshToken).where(RefreshToken.token_hash == th))
    row = result.scalar_one_or_none()
    if row and row.revoked_at is None:
        row.revoked_at = _now()
        await session.flush()


async def _revoke_all_refresh_for_user(session: AsyncSession, *, user_id: int) -> None:
    result = await session.execute(
        select(RefreshToken).where(
            RefreshToken.user_id == user_id,
            RefreshToken.revoked_at.is_(None),
        )
    )
    for rt in result.scalars().all():
        rt.revoked_at = _now()
    await session.flush()


async def forgot_password(session: AsyncSession, *, email: str) -> str | None:
    user = await get_user_by_email(session, email)
    if not user:
        return None
    code = generate_numeric_otp()
    otp = OtpCode(
        identifier=user.email,
        user_id=user.id,
        purpose="password_reset",
        code_hash=hash_otp_code(code, secret_pepper=_otp_pepper()),
        expires_at=_now() + timedelta(minutes=settings.otp_exp_minutes),
        created_at=_now(),
    )
    session.add(otp)
    await session.flush()
    return code if settings.auth_debug_return_otp else None


async def reset_password(
    session: AsyncSession,
    *,
    email: str,
    code: str,
    new_password: str,
) -> None:
    user = await get_user_by_email(session, email)
    if not user:
        raise AppError("NOT_FOUND", "User not found", status_code=404)

    otp = await _latest_valid_otp(session, identifier=user.email, purpose="password_reset")
    if not otp or not verify_otp_code(code, otp.code_hash, secret_pepper=_otp_pepper()):
        raise AppError("OTP_INVALID", "Invalid or expired code", status_code=400)

    otp.consumed_at = _now()
    user.password_hash = hash_password(new_password)
    await _revoke_all_refresh_for_user(session, user_id=user.id)
    await session.flush()


async def upsert_google_user(
    session: AsyncSession,
    *,
    google_sub: str,
    email: str,
    full_name: str,
) -> User:
    result = await session.execute(
        select(OauthProvider).where(
            OauthProvider.provider == "google",
            OauthProvider.provider_subject == google_sub,
        )
    )
    link = result.scalar_one_or_none()
    if link:
        user = await session.get(User, link.user_id)
        if user:
            return user

    user = await get_user_by_email(session, email)
    if user:
        session.add(
            OauthProvider(
                user_id=user.id,
                provider="google",
                provider_subject=google_sub,
                created_at=_now(),
            )
        )
        await session.flush()
        return user

    role_id = await _role_id_free_user(session)
    user = User(
        role_id=role_id,
        full_name=full_name.strip() if full_name else email.split("@")[0],
        email=email.lower().strip(),
        password_hash=None,
        is_email_verified=True,
        is_active=True,
    )
    session.add(user)
    await session.flush()
    session.add(
        OauthProvider(
            user_id=user.id,
            provider="google",
            provider_subject=google_sub,
            created_at=_now(),
        )
    )
    await session.flush()
    return user
