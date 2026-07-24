from sqlalchemy import ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class SkillGapReport(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    __tablename__ = "skill_gap_reports"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    resume_id: Mapped[str | None] = mapped_column(ForeignKey("resumes.id", ondelete="SET NULL"), nullable=True)
    target_role: Mapped[str] = mapped_column(String(255))
    report_json: Mapped[str] = mapped_column(Text)  # current/missing skills, roadmap, certs, projects, advice

    user: Mapped["User"] = relationship(back_populates="skill_gap_reports")
