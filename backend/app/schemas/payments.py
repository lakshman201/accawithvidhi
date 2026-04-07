from __future__ import annotations

from decimal import Decimal
from typing import Literal, Optional

from pydantic import BaseModel, Field


class PaymentOrderCreateRequest(BaseModel):
    course_id: int = Field(..., ge=1)
    gateway: Literal["mock", "razorpay"] = "mock"


class PaymentOrderCreateResponse(BaseModel):
    order_id: int
    gateway: str
    gateway_order_id: str
    amount: Decimal
    currency: str
    status: str
    debug_gateway_payment_id: Optional[str] = None
    debug_signature: Optional[str] = None


class PaymentVerifyRequest(BaseModel):
    order_id: int = Field(..., ge=1)
    gateway_payment_id: str = Field(..., min_length=1, max_length=120)
    signature: str = Field(..., min_length=1, max_length=256)


class PaymentVerifyResponse(BaseModel):
    order_id: int
    status: str
    enrolled: bool


class PaymentWebhookRequest(BaseModel):
    event: str = Field(..., min_length=1, max_length=100)
    gateway_order_id: str = Field(..., min_length=1, max_length=120)
    gateway_payment_id: str = Field(..., min_length=1, max_length=120)
    signature: Optional[str] = Field(default=None, max_length=256)


class MessageResponse(BaseModel):
    message: str
