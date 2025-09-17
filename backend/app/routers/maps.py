from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.models.site import Site
from app.models.trail import Trail
from app.schemas.site import SiteOut
from app.schemas.trail import TrailOut
from typing import List, Optional
from app.services.maps import MapsService

router = APIRouter()

@router.get("/sites", response_model=List[SiteOut])
async def get_sites_near_location(
    lat: float,
    lng: float,
    radius: float = 10.0,  # km
    db: AsyncSession = Depends(get_db)
):
    sites = await Site.get_near_location(db, lat, lng, radius)
    return sites

@router.get("/trails", response_model=List[TrailOut])
async def get_trails_near_location(
    lat: float,
    lng: float,
    radius: float = 10.0,  # km
    db: AsyncSession = Depends(get_db)
):
    trails = await Trail.get_near_location(db, lat, lng, radius)
    return trails

@router.get("/directions")
async def get_directions(
    origin_lat: float,
    origin_lng: float,
    destination_lat: float,
    destination_lng: float,
    mode: str = "driving"  # driving, walking, cycling
):
    maps_service = MapsService()
    directions = await maps_service.get_directions(
        origin=(origin_lat, origin_lng),
        destination=(destination_lat, destination_lng),
        mode=mode
    )
    return directions

@router.get("/geocode")
async def geocode_address(address: str):
    maps_service = MapsService()
    coordinates = await maps_service.geocode_address(address)
    return coordinates

@router.get("/reverse-geocode")
async def reverse_geocode(lat: float, lng: float):
    maps_service = MapsService()
    address = await maps_service.reverse_geocode(lat, lng)
    return address
