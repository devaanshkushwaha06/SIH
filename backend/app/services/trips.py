# app/routers/trips.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.db import get_db
from app.core.deps import get_current_user
from app.models.trip import Trip
from app.models.user import User
from app.schemas.trip import TripCreate, TripOut
from app.services.trip_planner import compute_trip_points

router = APIRouter()

@router.post("/", response_model=TripOut)
async def create_trip(payload: TripCreate, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    points, carbon = compute_trip_points(payload.transport, payload.accommodation)
    trip = Trip(
        user_id=user.id,
        destination=payload.destination,
        items=payload.items or [],
        total_co2_estimate=carbon,
        starts_at=payload.starts_at,
        ends_at=payload.ends_at,
        status="planned",
        points_awarded=points,
    )
    db.add(trip)
    user.eco_points += points
    await db.commit()
    await db.refresh(trip)
    return trip

@router.get("/{trip_id}", response_model=TripOut)
async def get_trip(trip_id: int, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    res = await db.execute(select(Trip).where(Trip.id == trip_id, Trip.user_id == user.id))
    trip = res.scalar_one_or_none()
    if not trip:
        raise HTTPException(status_code=404, detail="Not found")
    return trip

@router.post("/{trip_id}/complete", response_model=TripOut)
async def complete_trip(trip_id: int, db: AsyncSession = Depends(get_db), user: User = Depends(get_current_user)):
    res = await db.execute(select(Trip).where(Trip.id == trip_id, Trip.user_id == user.id))
    trip = res.scalar_one_or_none()
    if not trip:
        raise HTTPException(status_code=404, detail="Not found")
    trip.status = "completed"
    await db.commit()
    await db.refresh(trip)
    return trip