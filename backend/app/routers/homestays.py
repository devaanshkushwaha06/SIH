from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.models.homestay import Homestay
from app.schemas.homestay import HomestayOut, HomestayCreate, HomestayUpdate
from typing import List

router = APIRouter()

@router.get("/", response_model=List[HomestayOut])
async def get_homestays(db: AsyncSession = Depends(get_db)):
    homestays = await Homestay.get_all(db)
    return homestays

@router.get("/{homestay_id}", response_model=HomestayOut)
async def get_homestay(homestay_id: int, db: AsyncSession = Depends(get_db)):
    homestay = await Homestay.get_by_id(db, homestay_id)
    if not homestay:
        raise HTTPException(status_code=404, detail="Homestay not found")
    return homestay

@router.post("/", response_model=HomestayOut)
async def create_homestay(homestay: HomestayCreate, db: AsyncSession = Depends(get_db)):
    new_homestay = Homestay(**homestay.dict())
    db.add(new_homestay)
    await db.commit()
    await db.refresh(new_homestay)
    return new_homestay

@router.put("/{homestay_id}", response_model=HomestayOut)
async def update_homestay(
    homestay_id: int, 
    homestay_update: HomestayUpdate, 
    db: AsyncSession = Depends(get_db)
):
    homestay = await Homestay.get_by_id(db, homestay_id)
    if not homestay:
        raise HTTPException(status_code=404, detail="Homestay not found")
    
    for field, value in homestay_update.dict(exclude_unset=True).items():
        setattr(homestay, field, value)
    
    await db.commit()
    await db.refresh(homestay)
    return homestay

@router.delete("/{homestay_id}")
async def delete_homestay(homestay_id: int, db: AsyncSession = Depends(get_db)):
    homestay = await Homestay.get_by_id(db, homestay_id)
    if not homestay:
        raise HTTPException(status_code=404, detail="Homestay not found")
    
    await db.delete(homestay)
    await db.commit()
    return {"message": "Homestay deleted successfully"}
