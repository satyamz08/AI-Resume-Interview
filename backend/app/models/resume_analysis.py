from sqlalchemy import ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class ResumeAnalysis(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    __tablename__ = "resume_analyses"

    resume_id: Mapped[str] = mapped_column(ForeignKey("resumes.id", ondelete="CASCADE"), index=True)

    # Stored as JSON-serialized text; parsed/validated via Pydantic schemas
    # at the service boundary. Keeps the schema flexible as AI output evolves.
    summary: Mapped[str] = mapped_column(Text)
    strengths_json: Mapped[str] = mapped_column(Text)
    weaknesses_json: Mapped[str] = mapped_column(Text)
    suggestions_json: Mapped[str] = mapped_column(Text)
    formatting_suggestions_json: Mapped[str] = mapped_column(Text)
    keyword_suggestions_json: Mapped[str] = mapped_column(Text)
    recruiter_tips_json: Mapped[str] = mapped_column(Text)

    resume: Mapped["Resume"] = relationship(back_populates="analyses")
