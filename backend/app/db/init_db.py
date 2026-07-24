"""
Database initialization.

For this project's scope (SQLite, academic/portfolio deployment) we
create tables directly from the ORM metadata on startup rather than
introducing a full Alembic migration pipeline. This is documented as
a known tradeoff in docs/ARCHITECTURE.md — swap for Alembic if the
project graduates to Postgres / a team environment.
"""
from app.db.session import engine
from app.models.base import Base

# Import all models so they're registered on Base.metadata before create_all.
from app.models import (  # noqa: F401
    user,
    resume,
    resume_analysis,
    ats_review,
    cover_letter,
    interview_session,
    skill_gap_report,
    chat,
)


async def init_db() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
