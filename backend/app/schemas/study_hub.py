from __future__ import annotations

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class ContentTreeItem(BaseModel):
    id: int
    title: str
    content_type: str
    is_free: bool
    can_access: bool


class ContentItemResponse(BaseModel):
    id: int
    course_id: int
    title: str
    content_type: str
    is_free: bool


class VideoResponse(BaseModel):
    content_item_id: int
    provider: str
    provider_video_id: Optional[str] = None
    embed_url: Optional[str] = None
    duration_seconds: Optional[int] = None


class NoteResponse(BaseModel):
    content_item_id: int
    body: Optional[str] = None
    pdf_url: Optional[str] = None


class LiveResponse(BaseModel):
    content_item_id: int
    provider: str
    provider_room_id: Optional[str] = None
    scheduled_at: datetime
    status: str
    join_url: Optional[str] = None
    recording_url: Optional[str] = None


class ProgressPatchRequest(BaseModel):
    progress_percent: int = Field(..., ge=0, le=100)


class ProgressResponse(BaseModel):
    content_item_id: int
    progress_percent: int
    is_completed: bool
    last_viewed_at: datetime


class AdminContentCreateRequest(BaseModel):
    course_id: int
    title: str = Field(..., min_length=1, max_length=255)
    content_type: str = Field(..., pattern="^(video|live|note|test)$")
    is_free: bool = False
    is_published: bool = False
    sort_order: int = 0


class AdminContentUpdateRequest(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)
    is_free: Optional[bool] = None
    is_published: Optional[bool] = None
    sort_order: Optional[int] = None


class AdminVideoAttachRequest(BaseModel):
    provider: str = Field(..., min_length=1, max_length=50)
    provider_video_id: Optional[str] = Field(default=None, max_length=255)
    embed_url: Optional[str] = Field(default=None, max_length=500)
    duration_seconds: Optional[int] = None


class AdminNoteAttachRequest(BaseModel):
    body: Optional[str] = None
    pdf_url: Optional[str] = Field(default=None, max_length=500)


class AdminLiveAttachRequest(BaseModel):
    provider: str = Field(..., min_length=1, max_length=50)
    provider_room_id: Optional[str] = Field(default=None, max_length=255)
    scheduled_at: datetime
    status: str = Field(default="scheduled", pattern="^(scheduled|live|ended|cancelled)$")
    join_url: Optional[str] = Field(default=None, max_length=500)
    recording_url: Optional[str] = Field(default=None, max_length=500)


class MessageResponse(BaseModel):
    message: str
