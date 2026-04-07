from __future__ import annotations

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import asc, select

from app.models.content_item import ContentItem
from app.models.live_class import LiveClass
from app.models.note import Note
from app.models.user_content_progress import UserContentProgress
from app.models.video import Video


async def get_by_id(session: AsyncSession, content_item_id: int) -> ContentItem | None:
    return await session.get(ContentItem, content_item_id)


async def list_published_for_course(session: AsyncSession, course_id: int) -> list[ContentItem]:
    stmt = (
        select(ContentItem)
        .where(ContentItem.course_id == course_id, ContentItem.is_published.is_(True))
        .order_by(asc(ContentItem.sort_order), asc(ContentItem.id))
    )
    result = await session.execute(stmt)
    return list(result.scalars().all())


async def get_video_by_content_id(session: AsyncSession, content_item_id: int) -> Video | None:
    stmt = select(Video).where(Video.content_item_id == content_item_id).limit(1)
    result = await session.execute(stmt)
    return result.scalar_one_or_none()


async def get_note_by_content_id(session: AsyncSession, content_item_id: int) -> Note | None:
    stmt = select(Note).where(Note.content_item_id == content_item_id).limit(1)
    result = await session.execute(stmt)
    return result.scalar_one_or_none()


async def get_live_by_content_id(session: AsyncSession, content_item_id: int) -> LiveClass | None:
    stmt = select(LiveClass).where(LiveClass.content_item_id == content_item_id).limit(1)
    result = await session.execute(stmt)
    return result.scalar_one_or_none()


async def upsert_progress(
    session: AsyncSession,
    *,
    user_id: int,
    content_item_id: int,
    progress_percent: int,
) -> UserContentProgress:
    stmt = select(UserContentProgress).where(
        UserContentProgress.user_id == user_id,
        UserContentProgress.content_item_id == content_item_id,
    )
    result = await session.execute(stmt)
    row = result.scalar_one_or_none()
    if row is None:
        row = UserContentProgress(
            user_id=user_id,
            content_item_id=content_item_id,
            progress_percent=progress_percent,
            is_completed=progress_percent >= 100,
        )
        session.add(row)
    else:
        row.progress_percent = progress_percent
        row.is_completed = progress_percent >= 100
    await session.flush()
    return row
