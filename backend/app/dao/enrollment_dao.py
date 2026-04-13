from __future__ import annotations

from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.enrollment import Enrollment


async def get_active_enrollment(
    session: AsyncSession,
    *,
    user_id: int,
    course_id: int,
) -> Enrollment | None:
    stmt = (
        select(Enrollment)
        .where(
            Enrollment.user_id == user_id,
            Enrollment.course_id == course_id,
            Enrollment.is_active.is_(True),
            or_(
                Enrollment.expires_at.is_(None),
                Enrollment.expires_at > func.now(),
            ),
        )
        .limit(1)
    )
    result = await session.execute(stmt)
    return result.scalar_one_or_none()


async def enrolled_course_ids(
    session: AsyncSession,
    *,
    user_id: int,
    course_ids: list[int],
) -> set[int]:
    if not course_ids:
        return set()
    stmt = select(Enrollment.course_id).where(
        Enrollment.user_id == user_id,
        Enrollment.course_id.in_(course_ids),
        Enrollment.is_active.is_(True),
        or_(
            Enrollment.expires_at.is_(None),
            Enrollment.expires_at > func.now(),
        ),
    )
    result = await session.execute(stmt)
    return {int(r) for r in result.scalars().all()}
