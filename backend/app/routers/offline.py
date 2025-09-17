from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.models.user import User
from app.models.site import Site
from app.models.trail import Trail
from app.core.deps import get_current_user
from app.services.offline import OfflineService
from typing import List, Dict, Any

router = APIRouter()

@router.get("/download-content")
async def download_offline_content(
    site_ids: List[int] = None,
    trail_ids: List[int] = None,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    offline_service = OfflineService()
    
    content = {
        "sites": [],
        "trails": [],
        "maps": []
    }
    
    if site_ids:
        sites = await Site.get_by_ids(db, site_ids)
        content["sites"] = [site.dict() for site in sites]
    
    if trail_ids:
        trails = await Trail.get_by_ids(db, trail_ids)
        content["trails"] = [trail.dict() for trail in trails]
    
    # Generate offline maps for the content
    offline_maps = await offline_service.generate_offline_maps(content)
    content["maps"] = offline_maps
    
    return content

@router.get("/sync-status")
async def get_sync_status(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    offline_service = OfflineService()
    sync_status = await offline_service.get_sync_status(current_user.id)
    return sync_status

@router.post("/sync")
async def sync_offline_data(
    sync_data: Dict[str, Any],
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    offline_service = OfflineService()
    result = await offline_service.sync_data(current_user.id, sync_data, db)
    return result

@router.get("/available-content")
async def get_available_offline_content(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    offline_service = OfflineService()
    available_content = await offline_service.get_available_content(current_user.id, db)
    return available_content
