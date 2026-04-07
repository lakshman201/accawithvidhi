from __future__ import annotations

from fastapi import Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.dao import content_item_dao, enrollment_dao
from app.dependencies.auth import get_current_user
from app.dependencies.db import get_db
from app.models.content_item import ContentItem
from app.models.user import User


async def check_content_access(
    db: AsyncSession,
    *,
    content_item_id: int,
    user: User | None,
) -> ContentItem:
    """
    Study Hub access rules:
    - Free published items: registered users only (401 if guest).
    - Paid published items: active enrollment (401 if guest, 403 if not enrolled).
    - Unpublished: 404.
    """
    item = await content_item_dao.get_by_id(db, content_item_id)
    if item is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Content not found")
    if not item.is_published:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Content not found")

    if item.is_free:
        if user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Not authenticated",
            )
        return item

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
        )
    enr = await enrollment_dao.get_active_enrollment(
        db,
        user_id=user.id,
        course_id=item.course_id,
    )
    if enr is None:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Purchase this course to access",
        )
    return item


async def require_enrollment(
    course_id: int,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
) -> None:
    enr = await enrollment_dao.get_active_enrollment(
        db,
        user_id=user.id,
        course_id=course_id,
    )
    if enr is None:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Enrollment required",
        )
