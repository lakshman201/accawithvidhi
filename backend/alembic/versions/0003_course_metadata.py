"""course metadata for listing filters

Revision ID: 0003_course_metadata
Revises: 0002_auth_tables
Create Date: 2026-04-08
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


revision: str = "0003_course_metadata"
down_revision: Union[str, Sequence[str], None] = "0002_auth_tables"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("courses", sa.Column("category", sa.String(length=100), nullable=True))
    op.add_column(
        "courses",
        sa.Column("tags", postgresql.ARRAY(sa.String()), nullable=True),
    )
    op.add_column("courses", sa.Column("thumbnail_url", sa.String(length=500), nullable=True))
    op.add_column(
        "courses",
        sa.Column("created_by", sa.BigInteger(), sa.ForeignKey("users.id"), nullable=True),
    )


def downgrade() -> None:
    op.drop_column("courses", "created_by")
    op.drop_column("courses", "thumbnail_url")
    op.drop_column("courses", "tags")
    op.drop_column("courses", "category")
