from __future__ import annotations

from datetime import datetime
from decimal import Decimal
from typing import Optional

import sqlalchemy as sa
from sqlalchemy import BigInteger, DateTime, Enum as SAEnum, ForeignKey, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

order_status_enum = SAEnum(
    "pending",
    "paid",
    "failed",
    "refunded",
    name="order_status_enum",
    create_type=False,
)


class Order(Base):
    __tablename__ = "orders"

    id: Mapped[int] = mapped_column(BigInteger, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(BigInteger, ForeignKey("users.id"), nullable=False)
    course_id: Mapped[int] = mapped_column(BigInteger, ForeignKey("courses.id"), nullable=False)
    amount: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    currency: Mapped[str] = mapped_column(String(10), nullable=False, server_default="INR")
    status: Mapped[str] = mapped_column(order_status_enum, nullable=False, server_default="pending")
    gateway_provider: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)
    gateway_order_id: Mapped[Optional[str]] = mapped_column(String(120), nullable=True)
    gateway_payment_id: Mapped[Optional[str]] = mapped_column(String(120), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=sa.text("now()"), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=sa.text("now()"), nullable=False
    )

    user = relationship("User", back_populates="orders")
    course = relationship("Course", back_populates="orders")
    enrollments = relationship("Enrollment", back_populates="order")
