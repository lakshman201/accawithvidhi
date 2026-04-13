"""FastAPI dependencies."""

from app.dependencies.auth import (
    get_current_user,
    get_current_user_optional,
    require_role,
)
from app.dependencies.db import get_db

__all__ = ["get_db", "get_current_user", "get_current_user_optional", "require_role"]
