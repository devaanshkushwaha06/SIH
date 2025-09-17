from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.models.trail import Trail
from app.schemas.trail import TrailOut, TrailCreate, TrailUpdate
from typing import List

router = APIRouter()

@router.get("/", response_model=List[TrailOut])
async def get_trails(db: AsyncSession = Depends(get_db)):
    trails = await Trail.get_all(db)
    return trails

@router.get("/{trail_id}", response_model=TrailOut)
async def get_trail(trail_id: int, db: AsyncSession = Depends(get_db)):
    trail = await Trail.get_by_id(db, trail_id)
    if not trail:
        raise HTTPException(status_code=404, detail="Trail not found")
    return trail

@router.post("/", response_model=TrailOut)
async def create_trail(trail: TrailCreate, db: AsyncSession = Depends(get_db)):
    new_trail = Trail(**trail.dict())
    db.add(new_trail)
    await db.commit()
    await db.refresh(new_trail)
    return new_trail

@router.put("/{trail_id}", response_model=TrailOut)
async def update_trail(
    trail_id: int, 
    trail_update: TrailUpdate, 
    db: AsyncSession = Depends(get_db)
):
    trail = await Trail.get_by_id(db, trail_id)
    if not trail:
        raise HTTPException(status_code=404, detail="Trail not found")
    
    for field, value in trail_update.dict(exclude_unset=True).items():
        setattr(trail, field, value)
    
    await db.commit()
    await db.refresh(trail)
    return trail

@router.delete("/{trail_id}")
async def delete_trail(trail_id: int, db: AsyncSession = Depends(get_db)):
    trail = await Trail.get_by_id(db, trail_id)
    if not trail:
        raise HTTPException(status_code=404, detail="Trail not found")
    
    await db.delete(trail)
    await db.commit()
    return {"message": "Trail deleted successfully"}
