from typing import Optional

from fastapi import APIRouter, Body, Depends, Path, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.dependencies.auth import get_current_user_optional, require_role
from app.dependencies.db import get_db
from app.models.user import User as UserModel
from app.schemas.course import (
    AdminCourseCreate,
    AdminCourseUpdate,
    CourseDetailResponse,
    CourseIdResponse,
    CourseSort,
    MessageResponse,
    PaginatedCourseResponse,
    ThumbnailUrlBody,
)
from app.services import course_service
from app.utils import pagination as pagination_utils

public_router = APIRouter(prefix="/courses")
admin_router = APIRouter(prefix="/admin/courses")


@public_router.get("", response_model=PaginatedCourseResponse)
async def list_courses(
    db: AsyncSession = Depends(get_db),
    user: Optional[UserModel] = Depends(get_current_user_optional),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    sort: CourseSort = Query(CourseSort.newest),
    category: Optional[str] = Query(None),
    tag: Optional[str] = Query(None, description="Match if tag is present in course tags"),
) -> PaginatedCourseResponse:
    items, total = await course_service.list_courses(
        db,
        page=page,
        page_size=page_size,
        sort=sort.value,
        category=category.strip() if category and category.strip() else None,
        tag=tag.strip() if tag and tag.strip() else None,
        user=user,
    )
    total_pages = pagination_utils.total_pages(total=total, page_size=page_size)
    return PaginatedCourseResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@public_router.get("/{slug}", response_model=CourseDetailResponse)
async def get_course_detail(
    slug: str,
    db: AsyncSession = Depends(get_db),
    user: Optional[UserModel] = Depends(get_current_user_optional),
) -> CourseDetailResponse:
    return await course_service.get_course_by_slug(db, slug=slug, user=user)


@admin_router.post("", response_model=CourseIdResponse)
async def admin_create_course(
    body: AdminCourseCreate,
    db: AsyncSession = Depends(get_db),
    user: UserModel = Depends(require_role("admin", "super_admin")),
) -> CourseIdResponse:
    course_id = await course_service.admin_create_course(
        db,
        body=body,
        creator_id=user.id,
    )
    await db.commit()
    return CourseIdResponse(id=course_id)


@admin_router.patch("/{course_id}", response_model=MessageResponse)
async def admin_update_course(
    course_id: int = Path(..., ge=1),
    body: AdminCourseUpdate = Body(...),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await course_service.admin_update_course(db, course_id=course_id, body=body)
    await db.commit()
    return MessageResponse(message="Updated.")


@admin_router.delete("/{course_id}", response_model=MessageResponse)
async def admin_delete_course(
    course_id: int = Path(..., ge=1),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await course_service.admin_delete_course(db, course_id=course_id)
    await db.commit()
    return MessageResponse(message="Deleted.")


@admin_router.post("/{course_id}/publish", response_model=MessageResponse)
async def admin_publish_course(
    course_id: int = Path(..., ge=1),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await course_service.admin_publish_course(db, course_id=course_id)
    await db.commit()
    return MessageResponse(message="Published.")


@admin_router.post("/{course_id}/thumbnail", response_model=MessageResponse)
async def admin_set_thumbnail(
    course_id: int = Path(..., ge=1),
    body: ThumbnailUrlBody = Body(...),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await course_service.admin_set_thumbnail(db, course_id=course_id, thumbnail_url=body.thumbnail_url)
    await db.commit()
    return MessageResponse(message="Thumbnail updated.")
