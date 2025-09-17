from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.models.vendor import Vendor
from app.schemas.vendor import VendorOut, VendorCreate, VendorUpdate
from typing import List

router = APIRouter()

@router.get("/", response_model=List[VendorOut])
async def get_vendors(db: AsyncSession = Depends(get_db)):
    vendors = await Vendor.get_all(db)
    return vendors

@router.get("/{vendor_id}", response_model=VendorOut)
async def get_vendor(vendor_id: int, db: AsyncSession = Depends(get_db)):
    vendor = await Vendor.get_by_id(db, vendor_id)
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    return vendor

@router.post("/", response_model=VendorOut)
async def create_vendor(vendor: VendorCreate, db: AsyncSession = Depends(get_db)):
    new_vendor = Vendor(**vendor.dict())
    db.add(new_vendor)
    await db.commit()
    await db.refresh(new_vendor)
    return new_vendor

@router.put("/{vendor_id}", response_model=VendorOut)
async def update_vendor(
    vendor_id: int, 
    vendor_update: VendorUpdate, 
    db: AsyncSession = Depends(get_db)
):
    vendor = await Vendor.get_by_id(db, vendor_id)
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    
    for field, value in vendor_update.dict(exclude_unset=True).items():
        setattr(vendor, field, value)
    
    await db.commit()
    await db.refresh(vendor)
    return vendor

@router.delete("/{vendor_id}")
async def delete_vendor(vendor_id: int, db: AsyncSession = Depends(get_db)):
    vendor = await Vendor.get_by_id(db, vendor_id)
    if not vendor:
        raise HTTPException(status_code=404, detail="Vendor not found")
    
    await db.delete(vendor)
    await db.commit()
    return {"message": "Vendor deleted successfully"}
