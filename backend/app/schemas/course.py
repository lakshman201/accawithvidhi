from __future__ import annotations

from decimal import Decimal
from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field

from app.schemas.pagination import PaginatedResponse


class CourseSort(str, Enum):
    newest = "newest"
    oldest = "oldest"
    price_asc = "price_asc"
    price_desc = "price_desc"


class ContentOutlineItem(BaseModel):
    id: int
    title: str
    content_type: str
    is_free: bool
    can_access: bool


class CourseListItem(BaseModel):
    id: int
    title: str
    slug: str
    description: Optional[str] = None
    price: Decimal
    currency: str
    category: Optional[str] = None
    tags: list[str] = Field(default_factory=list)
    thumbnail_url: Optional[str] = None
    is_enrolled: bool = False


class CourseDetailResponse(BaseModel):
    id: int
    title: str
    slug: str
    description: Optional[str] = None
    price: Decimal
    currency: str
    category: Optional[str] = None
    tags: list[str] = Field(default_factory=list)
    thumbnail_url: Optional[str] = None
    is_enrolled: Optional[bool] = None
    outline: list[ContentOutlineItem] = Field(default_factory=list)


class AdminCourseCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    slug: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    price: Decimal = Field(default=Decimal("0"), ge=Decimal("0"))
    currency: str = Field(default="INR", max_length=10)
    category: Optional[str] = Field(default=None, max_length=100)
    tags: Optional[list[str]] = None
    thumbnail_url: Optional[str] = Field(default=None, max_length=500)
    is_published: bool = False


class AdminCourseUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)
    slug: Optional[str] = Field(default=None, min_length=1, max_length=255)
    description: Optional[str] = None
    price: Optional[Decimal] = Field(default=None, ge=Decimal("0"))
    currency: Optional[str] = Field(default=None, max_length=10)
    category: Optional[str] = Field(default=None, max_length=100)
    tags: Optional[list[str]] = None
    thumbnail_url: Optional[str] = Field(default=None, max_length=500)
    is_published: Optional[bool] = None


class ThumbnailUrlBody(BaseModel):
    thumbnail_url: str = Field(..., min_length=1, max_length=500)


class MessageResponse(BaseModel):
    message: str


class CourseIdResponse(BaseModel):
    id: int


PaginatedCourseResponse = PaginatedResponse[CourseListItem]
