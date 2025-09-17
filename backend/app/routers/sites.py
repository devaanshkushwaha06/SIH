# app/routers/sites.py
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update, delete
from app.core.db import get_db
from app.schemas.site import SiteCreate, SiteOut
from app.models.site import Site
from typing import List

router = APIRouter()

@router.get("/", response_model=List[SiteOut])
async def list_sites(category: str | None = Query(default=None), db: AsyncSession = Depends(get_db)):
    stmt = select(Site)
    if category:
        stmt = stmt.where(Site.category == category)
    res = await db.execute(stmt)
    return res.scalars().all()

@router.post("/", response_model=SiteOut)
async def create_site(payload: SiteCreate, db: AsyncSession = Depends(get_db)):
    site = Site(**payload.model_dump())
    db.add(site)
    await db.commit()
    await db.refresh(site)
    return site

@router.get("/{site_id}", response_model=SiteOut)
async def get_site(site_id: int, db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Site).where(Site.id == site_id))
    site = res.scalar_one_or_none()
    if not site:
        raise HTTPException(status_code=404, detail="Not found")
    return site

@router.put("/{site_id}", response_model=SiteOut)
async def update_site(site_id: int, payload: SiteCreate, db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Site).where(Site.id == site_id))
    site = res.scalar_one_or_none()
    if not site:
        raise HTTPException(status_code=404, detail="Not found")
    for k, v in payload.model_dump().items():
        setattr(site, k, v)
    await db.commit()
    await db.refresh(site)
    return site

@router.delete("/{site_id}")
async def delete_site(site_id: int, db: AsyncSession = Depends(get_db)):
    await db.execute(delete(Site).where(Site.id == site_id))
    await db.commit()
    return {"ok": True}