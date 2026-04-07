from __future__ import annotations

from typing import Optional

from sqlalchemy.ext.asyncio import AsyncSession

from app.dao import content_item_dao, enrollment_dao
from app.exceptions import AppError
from app.models.content_item import ContentItem
from app.models.course import Course
from app.models.live_class import LiveClass
from app.models.note import Note
from app.models.user import User
from app.models.video import Video
from app.schemas.study_hub import (
    AdminContentCreateRequest,
    AdminContentUpdateRequest,
    AdminLiveAttachRequest,
    AdminNoteAttachRequest,
    AdminVideoAttachRequest,
    ContentItemResponse,
    ContentTreeItem,
    LiveResponse,
    NoteResponse,
    ProgressResponse,
    VideoResponse,
)
from app.services.access_service import check_content_access


async def list_course_content_tree(
    session: AsyncSession,
    *,
    course_id: int,
    user: Optional[User],
) -> list[ContentTreeItem]:
    course = await session.get(Course, course_id)
    if course is None or not course.is_published:
        raise AppError("COURSE_NOT_FOUND", "Course not found", status_code=404)
    items = await content_item_dao.list_published_for_course(session, course_id)

    is_enrolled = False
    if user is not None:
        enr = await enrollment_dao.get_active_enrollment(session, user_id=user.id, course_id=course_id)
        is_enrolled = enr is not None

    return [
        ContentTreeItem(
            id=int(i.id),
            title=i.title,
            content_type=str(i.content_type),
            is_free=i.is_free,
            can_access=(user is not None and (i.is_free or is_enrolled)),
        )
        for i in items
    ]


async def get_content_item(
    session: AsyncSession,
    *,
    content_item_id: int,
    user: Optional[User],
) -> ContentItemResponse:
    item = await check_content_access(session, content_item_id=content_item_id, user=user)
    return ContentItemResponse(
        id=int(item.id),
        course_id=int(item.course_id),
        title=item.title,
        content_type=str(item.content_type),
        is_free=item.is_free,
    )


async def get_content_video(
    session: AsyncSession,
    *,
    content_item_id: int,
    user: Optional[User],
) -> VideoResponse:
    item = await check_content_access(session, content_item_id=content_item_id, user=user)
    if str(item.content_type) != "video":
        raise AppError("NOT_VIDEO_CONTENT", "Content is not a video", status_code=400)
    video = await content_item_dao.get_video_by_content_id(session, content_item_id)
    if video is None:
        raise AppError("VIDEO_NOT_FOUND", "Video payload missing", status_code=404)
    return VideoResponse(
        content_item_id=int(item.id),
        provider=video.provider,
        provider_video_id=video.provider_video_id,
        embed_url=video.embed_url,
        duration_seconds=video.duration_seconds,
    )


async def get_content_note(
    session: AsyncSession,
    *,
    content_item_id: int,
    user: Optional[User],
) -> NoteResponse:
    item = await check_content_access(session, content_item_id=content_item_id, user=user)
    if str(item.content_type) != "note":
        raise AppError("NOT_NOTE_CONTENT", "Content is not a note", status_code=400)
    note = await content_item_dao.get_note_by_content_id(session, content_item_id)
    if note is None:
        raise AppError("NOTE_NOT_FOUND", "Note payload missing", status_code=404)
    return NoteResponse(content_item_id=int(item.id), body=note.body, pdf_url=note.pdf_url)


async def get_content_live(
    session: AsyncSession,
    *,
    content_item_id: int,
    user: Optional[User],
) -> LiveResponse:
    item = await check_content_access(session, content_item_id=content_item_id, user=user)
    if str(item.content_type) != "live":
        raise AppError("NOT_LIVE_CONTENT", "Content is not a live class", status_code=400)
    live = await content_item_dao.get_live_by_content_id(session, content_item_id)
    if live is None:
        raise AppError("LIVE_NOT_FOUND", "Live metadata missing", status_code=404)
    return LiveResponse(
        content_item_id=int(item.id),
        provider=live.provider,
        provider_room_id=live.provider_room_id,
        scheduled_at=live.scheduled_at,
        status=live.status,
        join_url=live.join_url,
        recording_url=live.recording_url,
    )


async def patch_progress(
    session: AsyncSession,
    *,
    content_item_id: int,
    user: User,
    progress_percent: int,
) -> ProgressResponse:
    await check_content_access(session, content_item_id=content_item_id, user=user)
    row = await content_item_dao.upsert_progress(
        session,
        user_id=user.id,
        content_item_id=content_item_id,
        progress_percent=progress_percent,
    )
    return ProgressResponse(
        content_item_id=int(content_item_id),
        progress_percent=row.progress_percent,
        is_completed=row.is_completed,
        last_viewed_at=row.last_viewed_at,
    )


async def admin_create_content(session: AsyncSession, body: AdminContentCreateRequest) -> int:
    course = await session.get(Course, body.course_id)
    if course is None:
        raise AppError("COURSE_NOT_FOUND", "Course not found", status_code=404)
    item = ContentItem(
        course_id=body.course_id,
        title=body.title.strip(),
        content_type=body.content_type,
        is_free=body.is_free,
        is_published=body.is_published,
        sort_order=body.sort_order,
    )
    session.add(item)
    await session.flush()
    return int(item.id)


async def admin_update_content(
    session: AsyncSession,
    *,
    content_item_id: int,
    body: AdminContentUpdateRequest,
) -> None:
    item = await content_item_dao.get_by_id(session, content_item_id)
    if item is None:
        raise AppError("CONTENT_NOT_FOUND", "Content not found", status_code=404)
    if body.title is not None:
        item.title = body.title.strip()
    if body.is_free is not None:
        item.is_free = body.is_free
    if body.is_published is not None:
        item.is_published = body.is_published
    if body.sort_order is not None:
        item.sort_order = body.sort_order
    await session.flush()


async def admin_delete_content(session: AsyncSession, *, content_item_id: int) -> None:
    item = await content_item_dao.get_by_id(session, content_item_id)
    if item is None:
        raise AppError("CONTENT_NOT_FOUND", "Content not found", status_code=404)
    await session.delete(item)
    await session.flush()


async def admin_attach_video(
    session: AsyncSession,
    *,
    content_item_id: int,
    body: AdminVideoAttachRequest,
) -> None:
    item = await content_item_dao.get_by_id(session, content_item_id)
    if item is None:
        raise AppError("CONTENT_NOT_FOUND", "Content not found", status_code=404)
    if str(item.content_type) != "video":
        raise AppError("NOT_VIDEO_CONTENT", "Content is not a video", status_code=400)
    existing = await content_item_dao.get_video_by_content_id(session, content_item_id)
    if existing is None:
        existing = Video(content_item_id=content_item_id, provider=body.provider.strip())
        session.add(existing)
    existing.provider = body.provider.strip()
    existing.provider_video_id = body.provider_video_id
    existing.embed_url = body.embed_url
    existing.duration_seconds = body.duration_seconds
    await session.flush()


async def admin_attach_note(
    session: AsyncSession,
    *,
    content_item_id: int,
    body: AdminNoteAttachRequest,
) -> None:
    item = await content_item_dao.get_by_id(session, content_item_id)
    if item is None:
        raise AppError("CONTENT_NOT_FOUND", "Content not found", status_code=404)
    if str(item.content_type) != "note":
        raise AppError("NOT_NOTE_CONTENT", "Content is not a note", status_code=400)
    existing = await content_item_dao.get_note_by_content_id(session, content_item_id)
    if existing is None:
        existing = Note(content_item_id=content_item_id)
        session.add(existing)
    existing.body = body.body
    existing.pdf_url = body.pdf_url
    await session.flush()


async def admin_attach_live(
    session: AsyncSession,
    *,
    content_item_id: int,
    body: AdminLiveAttachRequest,
) -> None:
    item = await content_item_dao.get_by_id(session, content_item_id)
    if item is None:
        raise AppError("CONTENT_NOT_FOUND", "Content not found", status_code=404)
    if str(item.content_type) != "live":
        raise AppError("NOT_LIVE_CONTENT", "Content is not a live class", status_code=400)
    existing = await content_item_dao.get_live_by_content_id(session, content_item_id)
    if existing is None:
        existing = LiveClass(
            content_item_id=content_item_id,
            provider=body.provider.strip(),
            scheduled_at=body.scheduled_at,
            status=body.status,
        )
        session.add(existing)
    existing.provider = body.provider.strip()
    existing.provider_room_id = body.provider_room_id
    existing.scheduled_at = body.scheduled_at
    existing.status = body.status
    existing.join_url = body.join_url
    existing.recording_url = body.recording_url
    await session.flush()
