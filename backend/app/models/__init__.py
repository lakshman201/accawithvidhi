"""ORM models — import side effects register mappers."""

from app.models.content_item import ContentItem
from app.models.course import Course
from app.models.enrollment import Enrollment
from app.models.live_class import LiveClass
from app.models.note import Note
from app.models.oauth_provider import OauthProvider
from app.models.order import Order
from app.models.otp_code import OtpCode
from app.models.refresh_token import RefreshToken
from app.models.role import Role
from app.models.user_content_progress import UserContentProgress
from app.models.user import User
from app.models.video import Video

__all__ = [
    "ContentItem",
    "Course",
    "Enrollment",
    "LiveClass",
    "Note",
    "OauthProvider",
    "Order",
    "OtpCode",
    "RefreshToken",
    "Role",
    "UserContentProgress",
    "User",
    "Video",
]
