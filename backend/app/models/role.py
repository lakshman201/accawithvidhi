from __future__ import annotations

from typing import Optional

from sqlalchemy import BigInteger, Enum as SAEnum, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

role_name_enum = SAEnum(
    "super_admin",
    "admin",
    "paid_user",
    "free_user",
    name="role_name_enum",
    create_type=False,
)


class Role(Base):
    __tablename__ = "roles"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(role_name_enum, unique=True, nullable=False)
    description: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)

    users = relationship("User", back_populates="role")
