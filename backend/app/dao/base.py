from __future__ import annotations

from typing import Generic, TypeVar

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.base import Base

TModel = TypeVar("TModel", bound=Base)


class BaseDAO(Generic[TModel]):
    """Shared data access helpers; feature DAOs subclass with a concrete model."""

    def __init__(self, session: AsyncSession, model: type[TModel]) -> None:
        self._session = session
        self._model = model

    async def get_by_id(self, id_: int) -> TModel | None:
        return await self._session.get(self._model, id_)

    async def list_all(self, *, limit: int = 100, offset: int = 0) -> list[TModel]:
        stmt = select(self._model).limit(limit).offset(offset)
        result = await self._session.execute(stmt)
        return list(result.scalars().all())

    async def add(self, instance: TModel) -> TModel:
        self._session.add(instance)
        await self._session.flush()
        return instance

    async def delete(self, instance: TModel) -> None:
        await self._session.delete(instance)
