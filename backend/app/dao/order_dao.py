from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.order import Order


async def get_by_id_for_user(session: AsyncSession, *, order_id: int, user_id: int) -> Order | None:
    stmt = select(Order).where(Order.id == order_id, Order.user_id == user_id).limit(1)
    result = await session.execute(stmt)
    return result.scalar_one_or_none()


async def get_by_gateway_order_id(
    session: AsyncSession, *, gateway_order_id: str
) -> Order | None:
    stmt = select(Order).where(Order.gateway_order_id == gateway_order_id).limit(1)
    result = await session.execute(stmt)
    return result.scalar_one_or_none()
