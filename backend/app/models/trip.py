from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Float, Integer, ARRAY, ForeignKey, DateTime
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.base import Base
from datetime import datetime

class Trip(Base):
    __tablename__ = "trips"
    
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    name: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(String(1000), nullable=True)
    start_date: Mapped[datetime] = mapped_column(DateTime)
    end_date: Mapped[datetime] = mapped_column(DateTime)
    site_ids: Mapped[list] = mapped_column(ARRAY(Integer), default=[])
    trail_ids: Mapped[list] = mapped_column(ARRAY(Integer), default=[])
    homestay_id: Mapped[int] = mapped_column(Integer, nullable=True)
    status: Mapped[str] = mapped_column(String(20), default="planned")  # planned, active, completed, cancelled
    distance: Mapped[float] = mapped_column(Float, nullable=True)  # in km
    duration: Mapped[int] = mapped_column(Integer, nullable=True)  # in minutes

    # Relationship
    user = relationship("User", back_populates="trips")

    @staticmethod
    async def get_by_user(db: AsyncSession, user_id: int):
        result = await db.execute(select(Trip).where(Trip.user_id == user_id))
        return result.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, trip_id: int):
        result = await db.execute(select(Trip).where(Trip.id == trip_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def get_by_site(db: AsyncSession, site_id: int):
        result = await db.execute(select(Trip).where(Trip.site_ids.contains([site_id])))
        return result.scalars().all()

    @staticmethod
    async def get_by_status(db: AsyncSession, status: str):
        result = await db.execute(select(Trip).where(Trip.status == status))
        return result.scalars().all()