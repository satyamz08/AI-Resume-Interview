from sqlalchemy import Float, ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class ATSReview(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    __tablename__ = "ats_reviews"

    resume_id: Mapped[str] = mapped_column(ForeignKey("resumes.id", ondelete="CASCADE"), index=True)
    overall_score: Mapped[float] = mapped_column(Float)
    breakdown_json: Mapped[str] = mapped_column(Text)  # per-category scores + explanations

    resume: Mapped["Resume"] = relationship(back_populates="ats_reviews")
