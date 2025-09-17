from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Integer, ForeignKey, DateTime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.models.base import Base
from datetime import datetime

class Achievement(Base):
    __tablename__ = "achievements"
    
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(String(500))
    points: Mapped[int] = mapped_column(Integer)
    category: Mapped[str] = mapped_column(String(50))  # exploration, eco_friendly, social, etc.
    icon: Mapped[str] = mapped_column(String(100), nullable=True)

    @staticmethod
    async def get_all(db: AsyncSession):
        result = await db.execute(select(Achievement))
        return result.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, achievement_id: int):
        result = await db.execute(select(Achievement).where(Achievement.id == achievement_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def get_by_category(db: AsyncSession, category: str):
        result = await db.execute(select(Achievement).where(Achievement.category == category))
        return result.scalars().all()

class UserAchievement(Base):
    __tablename__ = "user_achievements"
    
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    achievement_id: Mapped[int] = mapped_column(ForeignKey("achievements.id"))
    earned_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="achievements")
    achievement = relationship("Achievement")

    @staticmethod
    async def get_by_user(db: AsyncSession, user_id: int):
        result = await db.execute(
            select(UserAchievement, Achievement)
            .join(Achievement)
            .where(UserAchievement.user_id == user_id)
        )
        return result.all()

    @staticmethod
    async def get_by_user_and_achievement(db: AsyncSession, user_id: int, achievement_id: int):
        result = await db.execute(
            select(UserAchievement)
            .where(UserAchievement.user_id == user_id)
            .where(UserAchievement.achievement_id == achievement_id)
        )
        return result.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, user_id: int, achievement_id: int):
        user_achievement = UserAchievement(user_id=user_id, achievement_id=achievement_id)
        db.add(user_achievement)
        await db.commit()
        await db.refresh(user_achievement)
        return user_achievement