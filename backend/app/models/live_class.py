from __future__ import annotations

from datetime import datetime
from typing import Optional

from sqlalchemy import BigInteger, DateTime, Enum as SAEnum, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

live_status_enum = SAEnum(
    "scheduled",
    "live",
    "ended",
    "cancelled",
    name="live_status_enum",
    create_type=False,
)


class LiveClass(Base):
    __tablename__ = "live_classes"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    content_item_id: Mapped[int] = mapped_column(
        BigInteger, ForeignKey("content_items.id"), nullable=False, unique=True
    )
    provider: Mapped[str] = mapped_column(String(50), nullable=False)
    provider_room_id: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    scheduled_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
    status: Mapped[str] = mapped_column(live_status_enum, nullable=False, server_default="scheduled")
    join_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    recording_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)

    content_item = relationship("ContentItem")
