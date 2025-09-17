from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String, Float, Boolean
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.base import Base

class Vendor(Base):
    __tablename__ = "vendors"
    
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(String(1000), nullable=True)
    category: Mapped[str] = mapped_column(String(50))  # food, accommodation, transport, etc.
    contact_phone: Mapped[str] = mapped_column(String(20), nullable=True)
    contact_email: Mapped[str] = mapped_column(String(255), nullable=True)
    address: Mapped[str] = mapped_column(String(500), nullable=True)
    latitude: Mapped[float] = mapped_column(Float, nullable=True)
    longitude: Mapped[float] = mapped_column(Float, nullable=True)
    rating: Mapped[float] = mapped_column(Float, nullable=True)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False)

    @staticmethod
    async def get_all(db: AsyncSession):
        result = await db.execute(select(Vendor))
        return result.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, vendor_id: int):
        result = await db.execute(select(Vendor).where(Vendor.id == vendor_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def get_by_category(db: AsyncSession, category: str):
        result = await db.execute(select(Vendor).where(Vendor.category == category))
        return result.scalars().all()