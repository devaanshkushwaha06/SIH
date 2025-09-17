from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Float, Integer, ARRAY
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.base import Base

class Trail(Base):
    __tablename__ = "trails"
    
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255))
    description: Mapped[str] = mapped_column(String(1000), nullable=True)
    difficulty: Mapped[str] = mapped_column(String(20))  # easy, medium, hard
    distance: Mapped[float] = mapped_column(Float)  # in km
    duration: Mapped[int] = mapped_column(Integer)  # in minutes
    start_latitude: Mapped[float] = mapped_column(Float)
    start_longitude: Mapped[float] = mapped_column(Float)
    end_latitude: Mapped[float] = mapped_column(Float)
    end_longitude: Mapped[float] = mapped_column(Float)
    site_ids: Mapped[list] = mapped_column(ARRAY(Integer), default=[])

    @staticmethod
    async def get_all(db: AsyncSession):
        result = await db.execute(select(Trail))
        return result.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, trail_id: int):
        result = await db.execute(select(Trail).where(Trail.id == trail_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def get_near_location(db: AsyncSession, lat: float, lng: float, radius: float):
        # This is a simplified version - in production you'd use PostGIS for proper distance calculations
        result = await db.execute(select(Trail))
        trails = result.scalars().all()
        # Filter by radius (simplified calculation)
        nearby_trails = []
        for trail in trails:
            # Simple distance calculation (not accurate for large distances)
            distance = ((trail.start_latitude - lat) ** 2 + (trail.start_longitude - lng) ** 2) ** 0.5
            if distance <= radius / 111:  # Rough conversion from km to degrees
                nearby_trails.append(trail)
        return nearby_trails

    @staticmethod
    async def get_by_ids(db: AsyncSession, trail_ids: list):
        result = await db.execute(select(Trail).where(Trail.id.in_(trail_ids)))
        return result.scalars().all()