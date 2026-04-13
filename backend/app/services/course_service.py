from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.dao import course_dao, enrollment_dao
from app.models.content_item import ContentItem
from app.exceptions import AppError
from app.models.course import Course
from app.models.user import User
from app.schemas.course import (
    AdminCourseCreate,
    AdminCourseUpdate,
    ContentOutlineItem,
    CourseDetailResponse,
    CourseListItem,
)
from app.utils import pagination as pagination_utils


def _tags_list(tags: list[str] | None) -> list[str]:
    if not tags:
        return []
    return list(tags)


def _outline_access(*, is_free: bool, user: User | None, is_enrolled: bool) -> bool:
    if user is None:
        return False
    if is_free:
        return True
    return is_enrolled


async def list_courses(
    session: AsyncSession,
    *,
    page: int,
    page_size: int,
    sort: str,
    category: str | None,
    tag: str | None,
    user: User | None,
) -> tuple[list[CourseListItem], int]:
    page = pagination_utils.clamp_page(page)
    total = await course_dao.count_published_filtered(session, category=category, tag=tag)
    offset = (page - 1) * page_size
    rows = await course_dao.list_published_page(
        session,
        category=category,
        tag=tag,
        sort=sort,
        limit=page_size,
        offset=offset,
    )
    course_ids = [c.id for c in rows]
    enrolled: set[int] = set()
    if user is not None and course_ids:
        enrolled = await enrollment_dao.enrolled_course_ids(
            session,
            user_id=user.id,
            course_ids=course_ids,
        )
    items: list[CourseListItem] = []
    for c in rows:
        cid = int(c.id)
        is_enrolled = cid in enrolled
        items.append(
            CourseListItem(
                id=cid,
                title=c.title,
                slug=c.slug,
                description=c.description,
                price=c.price,
                currency=c.currency,
                category=c.category,
                tags=_tags_list(c.tags),
                thumbnail_url=c.thumbnail_url,
                is_enrolled=is_enrolled if user is not None else False,
            )
        )
    return items, total


async def get_course_by_slug(
    session: AsyncSession,
    *,
    slug: str,
    user: User | None,
) -> CourseDetailResponse:
    course = await course_dao.get_by_slug(session, slug)
    if course is None or not course.is_published:
        raise AppError("COURSE_NOT_FOUND", "Course not found", status_code=404)

    is_enrolled: bool | None = None
    if user is not None:
        enr = await enrollment_dao.get_active_enrollment(
            session,
            user_id=user.id,
            course_id=course.id,
        )
        is_enrolled = enr is not None
    else:
        is_enrolled = None

    outline_rows = await course_dao.list_content_outline(session, course.id)
    outline: list[ContentOutlineItem] = []
    for row in outline_rows:
        outline.append(
            ContentOutlineItem(
                id=int(row.id),
                title=row.title,
                content_type=str(row.content_type),
                is_free=row.is_free,
                can_access=_outline_access(
                    is_free=row.is_free,
                    user=user,
                    is_enrolled=bool(is_enrolled),
                ),
            )
        )

    return CourseDetailResponse(
        id=int(course.id),
        title=course.title,
        slug=course.slug,
        description=course.description,
        price=course.price,
        currency=course.currency,
        category=course.category,
        tags=_tags_list(course.tags),
        thumbnail_url=course.thumbnail_url,
        is_enrolled=is_enrolled,
        outline=outline,
    )


async def admin_create_course(
    session: AsyncSession,
    *,
    body: AdminCourseCreate,
    creator_id: int,
) -> int:
    existing = await course_dao.get_by_slug(session, body.slug)
    if existing is not None:
        raise AppError("SLUG_TAKEN", "Course slug already exists", status_code=409)
    cat = None
    if body.category and body.category.strip():
        cat = body.category.strip()
    course = Course(
        title=body.title.strip(),
        slug=body.slug.strip().lower(),
        description=body.description,
        price=body.price,
        currency=body.currency.strip().upper(),
        is_published=body.is_published,
        category=cat,
        tags=body.tags,
        thumbnail_url=body.thumbnail_url,
        created_by=creator_id,
    )
    session.add(course)
    await session.flush()
    return int(course.id)


async def admin_update_course(
    session: AsyncSession,
    *,
    course_id: int,
    body: AdminCourseUpdate,
) -> None:
    course = await course_dao.get_by_id(session, course_id)
    if course is None:
        raise AppError("COURSE_NOT_FOUND", "Course not found", status_code=404)
    if body.slug is not None:
        new_slug = body.slug.strip().lower()
        if new_slug != course.slug:
            other = await course_dao.get_by_slug(session, new_slug)
            if other is not None:
                raise AppError("SLUG_TAKEN", "Course slug already exists", status_code=409)
        course.slug = new_slug
    if body.title is not None:
        course.title = body.title.strip()
    if body.description is not None:
        course.description = body.description
    if body.price is not None:
        course.price = body.price
    if body.currency is not None:
        course.currency = body.currency.strip().upper()
    if body.category is not None:
        course.category = body.category.strip() if body.category.strip() else None
    if body.tags is not None:
        course.tags = body.tags
    if body.thumbnail_url is not None:
        course.thumbnail_url = body.thumbnail_url
    if body.is_published is not None:
        course.is_published = body.is_published
    await session.flush()


async def admin_delete_course(session: AsyncSession, *, course_id: int) -> None:
    course = await course_dao.get_by_id(session, course_id)
    if course is None:
        raise AppError("COURSE_NOT_FOUND", "Course not found", status_code=404)
    cnt = await session.execute(
        select(func.count()).select_from(ContentItem).where(ContentItem.course_id == course_id)
    )
    if int(cnt.scalar_one() or 0) > 0:
        raise AppError(
            "COURSE_HAS_CONTENT",
            "Remove course content before deleting the course",
            status_code=409,
        )
    await session.delete(course)
    await session.flush()


async def admin_publish_course(session: AsyncSession, *, course_id: int) -> None:
    course = await course_dao.get_by_id(session, course_id)
    if course is None:
        raise AppError("COURSE_NOT_FOUND", "Course not found", status_code=404)
    course.is_published = True
    await session.flush()


async def admin_set_thumbnail(
    session: AsyncSession,
    *,
    course_id: int,
    thumbnail_url: str,
) -> None:
    course = await course_dao.get_by_id(session, course_id)
    if course is None:
        raise AppError("COURSE_NOT_FOUND", "Course not found", status_code=404)
    course.thumbnail_url = thumbnail_url.strip()
    await session.flush()
