from __future__ import annotations

from datetime import datetime

import sqlalchemy as sa
from sqlalchemy import BigInteger, Boolean, DateTime, Enum as SAEnum, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

content_type_enum = SAEnum(
    "video",
    "live",
    "note",
    "test",
    name="content_type_enum",
    create_type=False,
)


class ContentItem(Base):
    __tablename__ = "content_items"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    course_id: Mapped[int] = mapped_column(BigInteger, ForeignKey("courses.id"), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    content_type: Mapped[str] = mapped_column(content_type_enum, nullable=False)
    is_free: Mapped[bool] = mapped_column(Boolean, server_default=sa.text("false"), nullable=False)
    is_published: Mapped[bool] = mapped_column(Boolean, server_default=sa.text("false"), nullable=False)
    sort_order: Mapped[int] = mapped_column(Integer, nullable=False, server_default=sa.text("0"))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=sa.text("now()"), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=sa.text("now()"), nullable=False
    )

    course = relationship("Course", back_populates="content_items")
