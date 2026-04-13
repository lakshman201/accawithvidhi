from typing import Optional

from fastapi import APIRouter, Body, Depends, Path
from sqlalchemy.ext.asyncio import AsyncSession

from app.dependencies.auth import get_current_user, get_current_user_optional, require_role
from app.dependencies.db import get_db
from app.dao import content_item_dao
from app.models.user import User as UserModel
from app.schemas.study_hub import (
    AdminContentCreateRequest,
    AdminContentUpdateRequest,
    AdminLiveAttachRequest,
    AdminNoteAttachRequest,
    AdminVideoAttachRequest,
    ContentItemResponse,
    ContentTreeItem,
    LiveResponse,
    MessageResponse,
    NoteResponse,
    ProgressPatchRequest,
    ProgressResponse,
    VideoResponse,
)
from app.services import study_hub_service

public_router = APIRouter()
admin_router = APIRouter(prefix="/admin")


@public_router.get("/courses/{course_id}/content", response_model=list[ContentTreeItem])
async def get_course_content_tree(
    course_id: int = Path(..., ge=1),
    db: AsyncSession = Depends(get_db),
    user: Optional[UserModel] = Depends(get_current_user_optional),
) -> list[ContentTreeItem]:
    return await study_hub_service.list_course_content_tree(db, course_id=course_id, user=user)


@public_router.get("/content/{content_item_id}", response_model=ContentItemResponse)
async def get_content_item(
    content_item_id: int = Path(..., ge=1),
    db: AsyncSession = Depends(get_db),
    user: Optional[UserModel] = Depends(get_current_user_optional),
) -> ContentItemResponse:
    return await study_hub_service.get_content_item(db, content_item_id=content_item_id, user=user)


@public_router.get("/content/{content_item_id}/video", response_model=VideoResponse)
async def get_content_video(
    content_item_id: int = Path(..., ge=1),
    db: AsyncSession = Depends(get_db),
    user: Optional[UserModel] = Depends(get_current_user_optional),
) -> VideoResponse:
    return await study_hub_service.get_content_video(db, content_item_id=content_item_id, user=user)


@public_router.get("/content/{content_item_id}/note", response_model=NoteResponse)
async def get_content_note(
    content_item_id: int = Path(..., ge=1),
    db: AsyncSession = Depends(get_db),
    user: Optional[UserModel] = Depends(get_current_user_optional),
) -> NoteResponse:
    return await study_hub_service.get_content_note(db, content_item_id=content_item_id, user=user)


@public_router.get("/content/{content_item_id}/live", response_model=LiveResponse)
async def get_content_live(
    content_item_id: int = Path(..., ge=1),
    db: AsyncSession = Depends(get_db),
    user: Optional[UserModel] = Depends(get_current_user_optional),
) -> LiveResponse:
    return await study_hub_service.get_content_live(db, content_item_id=content_item_id, user=user)


@public_router.patch("/content/{content_item_id}/progress", response_model=ProgressResponse)
async def patch_content_progress(
    content_item_id: int = Path(..., ge=1),
    body: ProgressPatchRequest = Body(...),
    db: AsyncSession = Depends(get_db),
    user: UserModel = Depends(get_current_user),
) -> ProgressResponse:
    row = await study_hub_service.patch_progress(
        db,
        content_item_id=content_item_id,
        user=user,
        progress_percent=body.progress_percent,
    )
    await db.commit()
    return row


@admin_router.post("/content", response_model=ContentItemResponse)
async def admin_create_content(
    body: AdminContentCreateRequest,
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> ContentItemResponse:
    content_id = await study_hub_service.admin_create_content(db, body)
    await db.commit()
    item = await content_item_dao.get_by_id(db, content_id)
    assert item is not None
    return ContentItemResponse(
        id=int(item.id),
        course_id=int(item.course_id),
        title=item.title,
        content_type=str(item.content_type),
        is_free=item.is_free,
    )


@admin_router.patch("/content/{content_item_id}", response_model=MessageResponse)
async def admin_update_content(
    content_item_id: int = Path(..., ge=1),
    body: AdminContentUpdateRequest = Body(...),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await study_hub_service.admin_update_content(db, content_item_id=content_item_id, body=body)
    await db.commit()
    return MessageResponse(message="Updated.")


@admin_router.delete("/content/{content_item_id}", response_model=MessageResponse)
async def admin_delete_content(
    content_item_id: int = Path(..., ge=1),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await study_hub_service.admin_delete_content(db, content_item_id=content_item_id)
    await db.commit()
    return MessageResponse(message="Deleted.")


@admin_router.post("/content/{content_item_id}/video", response_model=MessageResponse)
async def admin_attach_video(
    content_item_id: int = Path(..., ge=1),
    body: AdminVideoAttachRequest = Body(...),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await study_hub_service.admin_attach_video(db, content_item_id=content_item_id, body=body)
    await db.commit()
    return MessageResponse(message="Video attached.")


@admin_router.post("/content/{content_item_id}/note", response_model=MessageResponse)
async def admin_attach_note(
    content_item_id: int = Path(..., ge=1),
    body: AdminNoteAttachRequest = Body(...),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await study_hub_service.admin_attach_note(db, content_item_id=content_item_id, body=body)
    await db.commit()
    return MessageResponse(message="Note attached.")


@admin_router.post("/content/{content_item_id}/live", response_model=MessageResponse)
async def admin_attach_live(
    content_item_id: int = Path(..., ge=1),
    body: AdminLiveAttachRequest = Body(...),
    db: AsyncSession = Depends(get_db),
    _: UserModel = Depends(require_role("admin", "super_admin")),
) -> MessageResponse:
    await study_hub_service.admin_attach_live(db, content_item_id=content_item_id, body=body)
    await db.commit()
    return MessageResponse(message="Live metadata attached.")
