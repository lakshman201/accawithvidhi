from __future__ import annotations

from fastapi import APIRouter, Body, Depends, Path
from sqlalchemy.ext.asyncio import AsyncSession

from app.dependencies.auth import get_current_user
from app.dependencies.db import get_db
from app.models.user import User as UserModel
from app.schemas.payments import (
    MessageResponse,
    PaymentOrderCreateRequest,
    PaymentOrderCreateResponse,
    PaymentVerifyRequest,
    PaymentVerifyResponse,
    PaymentWebhookRequest,
)
from app.services import payment_service

router = APIRouter(prefix="/payments")


@router.post("/order", response_model=PaymentOrderCreateResponse)
async def create_payment_order(
    body: PaymentOrderCreateRequest,
    db: AsyncSession = Depends(get_db),
    user: UserModel = Depends(get_current_user),
) -> PaymentOrderCreateResponse:
    return await payment_service.create_order(
        db,
        user=user,
        course_id=body.course_id,
        gateway=body.gateway,
    )


@router.post("/verify", response_model=PaymentVerifyResponse)
async def verify_payment(
    body: PaymentVerifyRequest,
    db: AsyncSession = Depends(get_db),
    user: UserModel = Depends(get_current_user),
) -> PaymentVerifyResponse:
    return await payment_service.verify_payment(
        db,
        user=user,
        order_id=body.order_id,
        gateway_payment_id=body.gateway_payment_id,
        signature=body.signature,
    )


@router.post("/webhook/{gateway}", response_model=MessageResponse)
async def payment_webhook(
    gateway: str = Path(..., min_length=1, max_length=30),
    body: PaymentWebhookRequest = Body(...),
    db: AsyncSession = Depends(get_db),
) -> MessageResponse:
    await payment_service.process_webhook(
        db,
        gateway=gateway,
        event=body.event,
        gateway_order_id=body.gateway_order_id,
        gateway_payment_id=body.gateway_payment_id,
        signature=body.signature or "",
    )
    return MessageResponse(message="ok")
