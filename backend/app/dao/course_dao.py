from __future__ import annotations

from sqlalchemy import Select, asc, desc, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.content_item import ContentItem
from app.models.course import Course


async def count_published_filtered(
    session: AsyncSession,
    *,
    category: str | None,
    tag: str | None,
) -> int:
    stmt = select(func.count()).select_from(Course).where(Course.is_published.is_(True))
    if category:
        stmt = stmt.where(Course.category == category)
    if tag:
        stmt = stmt.where(Course.tags.contains([tag]))
    result = await session.execute(stmt)
    return int(result.scalar_one())


def _published_list_base(
    *,
    category: str | None,
    tag: str | None,
) -> Select:
    stmt = select(Course).where(Course.is_published.is_(True))
    if category:
        stmt = stmt.where(Course.category == category)
    if tag:
        stmt = stmt.where(Course.tags.contains([tag]))
    return stmt


async def list_published_page(
    session: AsyncSession,
    *,
    category: str | None,
    tag: str | None,
    sort: str,
    limit: int,
    offset: int,
) -> list[Course]:
    stmt = _published_list_base(category=category, tag=tag)
    order_by = _sort_clause(sort)
    stmt = stmt.order_by(*order_by).limit(limit).offset(offset)
    result = await session.execute(stmt)
    return list(result.scalars().all())


async def get_by_slug(session: AsyncSession, slug: str) -> Course | None:
    stmt = select(Course).where(Course.slug == slug).limit(1)
    result = await session.execute(stmt)
    return result.scalar_one_or_none()


async def get_by_id(session: AsyncSession, course_id: int) -> Course | None:
    return await session.get(Course, course_id)


async def list_content_outline(session: AsyncSession, course_id: int) -> list[ContentItem]:
    stmt = (
        select(ContentItem)
        .where(
            ContentItem.course_id == course_id,
            ContentItem.is_published.is_(True),
        )
        .order_by(asc(ContentItem.sort_order), asc(ContentItem.id))
    )
    result = await session.execute(stmt)
    return list(result.scalars().all())


def _sort_clause(sort: str) -> tuple:
    if sort == "price_asc":
        return (asc(Course.price), asc(Course.id))
    if sort == "price_desc":
        return (desc(Course.price), asc(Course.id))
    if sort == "oldest":
        return (asc(Course.created_at), asc(Course.id))
    # newest (default)
    return (desc(Course.created_at), asc(Course.id))
