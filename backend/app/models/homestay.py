from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String, Float, Integer, ARRAY, Boolean
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.base import Base

class Homestay(Base):
    __tablename__ = "homestays"
    
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(String(1000), nullable=True)
    owner_name: Mapped[str] = mapped_column(String(255))
    contact_phone: Mapped[str] = mapped_column(String(20))
    contact_email: Mapped[str] = mapped_column(String(255), nullable=True)
    address: Mapped[str] = mapped_column(String(500))
    latitude: Mapped[float] = mapped_column(Float)
    longitude: Mapped[float] = mapped_column(Float)
    price_per_night: Mapped[float] = mapped_column(Float)
    max_guests: Mapped[int] = mapped_column(Integer)
    amenities: Mapped[list] = mapped_column(ARRAY(String), default=[])
    rating: Mapped[float] = mapped_column(Float, nullable=True)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False)

    @staticmethod
    async def get_all(db: AsyncSession):
        result = await db.execute(select(Homestay))
        return result.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, homestay_id: int):
        result = await db.execute(select(Homestay).where(Homestay.id == homestay_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def get_near_location(db: AsyncSession, lat: float, lng: float, radius: float):
        # Simplified distance calculation
        result = await db.execute(select(Homestay))
        homestays = result.scalars().all()
        nearby_homestays = []
        for homestay in homestays:
            distance = ((homestay.latitude - lat) ** 2 + (homestay.longitude - lng) ** 2) ** 0.5
            if distance <= radius / 111:  # Rough conversion from km to degrees
                nearby_homestays.append(homestay)
        return nearby_homestays