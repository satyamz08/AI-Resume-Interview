from sqlalchemy import ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class CoverLetter(Base, UUIDPrimaryKeyMixin, TimestampMixin):
    __tablename__ = "cover_letters"

    user_id: Mapped[str] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    company_name: Mapped[str] = mapped_column(String(255))
    job_title: Mapped[str] = mapped_column(String(255))
    tone: Mapped[str] = mapped_column(String(50))
    content: Mapped[str] = mapped_column(Text)

    user: Mapped["User"] = relationship(back_populates="cover_letters")
