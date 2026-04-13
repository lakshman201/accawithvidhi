from __future__ import annotations

import hashlib
import hmac
import secrets

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.dao import course_dao, enrollment_dao, order_dao
from app.exceptions import AppError
from app.models.enrollment import Enrollment
from app.models.order import Order
from app.models.user import User
from app.schemas.payments import (
    PaymentOrderCreateResponse,
    PaymentVerifyResponse,
)


def _sign_payload(raw: str, secret: str) -> str:
    return hmac.new(secret.encode("utf-8"), raw.encode("utf-8"), hashlib.sha256).hexdigest()


def mock_signature(gateway_order_id: str, gateway_payment_id: str) -> str:
    payload = f"{gateway_order_id}|{gateway_payment_id}"
    return _sign_payload(payload, settings.payment_mock_secret)


def webhook_signature(payload: str) -> str:
    return _sign_payload(payload, settings.payment_webhook_secret)


async def create_order(
    session: AsyncSession,
    *,
    user: User,
    course_id: int,
    gateway: str,
) -> PaymentOrderCreateResponse:
    course = await course_dao.get_by_id(session, course_id)
    if course is None or not course.is_published:
        raise AppError("COURSE_NOT_FOUND", "Course not found", status_code=404)
    if str(gateway).lower() != "mock":
        raise AppError("GATEWAY_UNSUPPORTED", "Only mock gateway is enabled in this phase", status_code=400)

    active = await enrollment_dao.get_active_enrollment(session, user_id=user.id, course_id=course_id)
    if active is not None:
        raise AppError("ALREADY_ENROLLED", "User already has active enrollment", status_code=409)

    gateway_order_id = f"mock_ord_{secrets.token_hex(10)}"
    debug_gateway_payment_id = f"mock_pay_{secrets.token_hex(8)}"
    debug_sig = mock_signature(gateway_order_id, debug_gateway_payment_id)
    order = Order(
        user_id=user.id,
        course_id=course_id,
        amount=course.price,
        currency=course.currency,
        status="pending",
        gateway_provider="mock",
        gateway_order_id=gateway_order_id,
    )
    session.add(order)
    await session.flush()
    return PaymentOrderCreateResponse(
        order_id=int(order.id),
        gateway="mock",
        gateway_order_id=gateway_order_id,
        amount=order.amount,
        currency=order.currency,
        status=order.status,
        debug_gateway_payment_id=debug_gateway_payment_id,
        debug_signature=debug_sig,
    )


async def _activate_enrollment_if_needed(session: AsyncSession, *, order: Order) -> bool:
    existing = await enrollment_dao.get_active_enrollment(
        session, user_id=int(order.user_id), course_id=int(order.course_id)
    )
    if existing is not None:
        return False
    enrollment = Enrollment(
        user_id=int(order.user_id),
        course_id=int(order.course_id),
        order_id=int(order.id),
        is_active=True,
    )
    session.add(enrollment)
    await session.flush()
    return True


async def verify_payment(
    session: AsyncSession,
    *,
    user: User,
    order_id: int,
    gateway_payment_id: str,
    signature: str,
) -> PaymentVerifyResponse:
    order = await order_dao.get_by_id_for_user(session, order_id=order_id, user_id=user.id)
    if order is None:
        raise AppError("ORDER_NOT_FOUND", "Order not found", status_code=404)
    if order.gateway_provider != "mock" or not order.gateway_order_id:
        raise AppError("ORDER_INVALID", "Order is not eligible for mock verification", status_code=400)

    expected = mock_signature(order.gateway_order_id, gateway_payment_id)
    if not hmac.compare_digest(expected, signature):
        raise AppError("PAYMENT_SIGNATURE_INVALID", "Payment signature mismatch", status_code=400)

    if order.status == "paid":
        return PaymentVerifyResponse(order_id=int(order.id), status="paid", enrolled=True)

    order.status = "paid"
    order.gateway_payment_id = gateway_payment_id
    await session.flush()
    await _activate_enrollment_if_needed(session, order=order)
    return PaymentVerifyResponse(order_id=int(order.id), status="paid", enrolled=True)


async def process_webhook(
    session: AsyncSession,
    *,
    gateway: str,
    event: str,
    gateway_order_id: str,
    gateway_payment_id: str,
    signature: str,
) -> None:
    if gateway != "mock":
        raise AppError("GATEWAY_UNSUPPORTED", "Only mock webhook is enabled in this phase", status_code=400)
    if event != "payment.captured":
        return
    expected = mock_signature(gateway_order_id, gateway_payment_id)
    if not hmac.compare_digest(expected, signature):
        raise AppError("WEBHOOK_SIGNATURE_INVALID", "Webhook signature mismatch", status_code=400)

    order = await order_dao.get_by_gateway_order_id(session, gateway_order_id=gateway_order_id)
    if order is None:
        raise AppError("ORDER_NOT_FOUND", "Order not found for gateway id", status_code=404)
    if order.status != "paid":
        order.status = "paid"
        order.gateway_payment_id = gateway_payment_id
        await session.flush()
    await _activate_enrollment_if_needed(session, order=order)


async def count_enrollments_for_order(session: AsyncSession, *, order_id: int) -> int:
    result = await session.execute(select(Enrollment).where(Enrollment.order_id == order_id))
    return len(list(result.scalars().all()))
