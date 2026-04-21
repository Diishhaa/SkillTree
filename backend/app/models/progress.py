from sqlalchemy import Boolean, Float, ForeignKey, Integer, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .database import Base


class UserTopicProgress(Base):
    __tablename__ = "user_topic_progress"
    __table_args__ = (UniqueConstraint("user_id", "topic_id", name="uq_user_topic_progress"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    topic_id: Mapped[int] = mapped_column(ForeignKey("topics.id"), nullable=False, index=True)
    mastery: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    attempts: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    unlocked: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    completed: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    p_l: Mapped[float] = mapped_column(Float, default=0.1, nullable=False)
    p_t: Mapped[float] = mapped_column(Float, default=0.3, nullable=False)
    p_g: Mapped[float] = mapped_column(Float, default=0.25, nullable=False)
    p_s: Mapped[float] = mapped_column(Float, default=0.1, nullable=False)
    # TODO: Add daily_streak field for quest system

    user = relationship("User", back_populates="progress")
    topic = relationship("Topic", back_populates="progress")
