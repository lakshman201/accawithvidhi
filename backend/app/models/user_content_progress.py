from __future__ import annotations

from datetime import datetime

import sqlalchemy as sa
from sqlalchemy import BigInteger, Boolean, DateTime, ForeignKey, Integer, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class UserContentProgress(Base):
    __tablename__ = "user_content_progress"
    __table_args__ = (UniqueConstraint("user_id", "content_item_id", name="uq_progress_user_content"),)

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(BigInteger, ForeignKey("users.id"), nullable=False)
    content_item_id: Mapped[int] = mapped_column(BigInteger, ForeignKey("content_items.id"), nullable=False)
    progress_percent: Mapped[int] = mapped_column(Integer, nullable=False, server_default=sa.text("0"))
    is_completed: Mapped[bool] = mapped_column(Boolean, nullable=False, server_default=sa.text("false"))
    last_viewed_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=sa.text("now()")
    )
