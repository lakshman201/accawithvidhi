from __future__ import annotations

import hashlib
import hmac
import secrets
import string
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

_password_hasher = PasswordHasher()


def hash_password(plain: str) -> str:
    return _password_hasher.hash(plain)


def verify_password(plain: str, password_hash: str) -> bool:
    try:
        _password_hasher.verify(password_hash, plain)
        return True
    except VerifyMismatchError:
        return False


def hash_token(raw_token: str) -> str:
    return hashlib.sha256(raw_token.encode("utf-8")).hexdigest()


def hash_otp_code(code: str, *, secret_pepper: str) -> str:
    return hashlib.sha256(f"{secret_pepper}:{code}".encode("utf-8")).hexdigest()


def verify_otp_code(code: str, code_hash: str, *, secret_pepper: str) -> bool:
    expected = hash_otp_code(code, secret_pepper=secret_pepper)
    return hmac.compare_digest(expected, code_hash)


def generate_refresh_token_string() -> str:
    return secrets.token_urlsafe(48)


def generate_numeric_otp(length: int = 6) -> str:
    return "".join(secrets.choice(string.digits) for _ in range(length))
