# app/models/user.py
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Integer
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.models.base import Base

class User(Base):
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    name: Mapped[str] = mapped_column(String(120))
    role: Mapped[str] = mapped_column(String(20), default="tourist")
    eco_points: Mapped[int] = mapped_column(Integer, default=0)

    # Relationships
    trips = relationship("Trip", back_populates="user")
    achievements = relationship("UserAchievement", back_populates="user")

    @staticmethod
    async def get_by_email(db: AsyncSession, email: str):
        res = await db.execute(select(User).where(User.email == email))
        return res.scalar_one_or_none()

    @staticmethod
    async def get_by_id(db: AsyncSession, user_id: int):
        res = await db.execute(select(User).where(User.id == user_id))
        return res.scalar_one_or_none()

    @staticmethod
    async def get_leaderboard(db: AsyncSession, limit: int = 10):
        result = await db.execute(
            select(User.id, User.name, User.eco_points)
            .order_by(User.eco_points.desc())
            .limit(limit)
        )
        return result.all()