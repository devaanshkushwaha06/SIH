from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.models.trip import Trip
from app.models.user import User
from app.schemas.trip import TripOut, TripCreate, TripUpdate
from app.core.deps import get_current_user
from typing import List

router = APIRouter()

@router.get("/", response_model=List[TripOut])
async def get_trips(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    trips = await Trip.get_by_user(db, current_user.id)
    return trips

@router.get("/{trip_id}", response_model=TripOut)
async def get_trip(
    trip_id: int, 
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    trip = await Trip.get_by_id(db, trip_id)
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    if trip.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this trip")
    return trip

@router.post("/", response_model=TripOut)
async def create_trip(
    trip: TripCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    trip_data = trip.dict()
    trip_data["user_id"] = current_user.id
    new_trip = Trip(**trip_data)
    db.add(new_trip)
    await db.commit()
    await db.refresh(new_trip)
    return new_trip

@router.put("/{trip_id}", response_model=TripOut)
async def update_trip(
    trip_id: int, 
    trip_update: TripUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    trip = await Trip.get_by_id(db, trip_id)
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    if trip.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this trip")
    
    for field, value in trip_update.dict(exclude_unset=True).items():
        setattr(trip, field, value)
    
    await db.commit()
    await db.refresh(trip)
    return trip

@router.delete("/{trip_id}")
async def delete_trip(
    trip_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    trip = await Trip.get_by_id(db, trip_id)
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    if trip.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this trip")
    
    await db.delete(trip)
    await db.commit()
    return {"message": "Trip deleted successfully"}
