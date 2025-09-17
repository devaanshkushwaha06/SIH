from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.models.user import User
from app.models.trip import Trip
from app.models.site import Site
from app.core.deps import get_current_user
from typing import Dict, Any

router = APIRouter()

@router.get("/dashboard")
async def get_dashboard_analytics(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    # Get user's trip statistics
    user_trips = await Trip.get_by_user(db, current_user.id)
    total_trips = len(user_trips)
    completed_trips = len([trip for trip in user_trips if trip.status == "completed"])
    
    # Get eco points
    eco_points = current_user.eco_points
    
    # Get most visited sites
    site_visits = {}
    for trip in user_trips:
        for site_id in trip.site_ids or []:
            site_visits[site_id] = site_visits.get(site_id, 0) + 1
    
    most_visited_sites = sorted(site_visits.items(), key=lambda x: x[1], reverse=True)[:5]
    
    return {
        "total_trips": total_trips,
        "completed_trips": completed_trips,
        "eco_points": eco_points,
        "most_visited_sites": most_visited_sites
    }

@router.get("/site-popularity")
async def get_site_popularity(db: AsyncSession = Depends(get_db)):
    sites = await Site.get_all(db)
    site_popularity = []
    
    for site in sites:
        # Count trips that include this site
        trips_with_site = await Trip.get_by_site(db, site.id)
        popularity_score = len(trips_with_site)
        
        site_popularity.append({
            "site_id": site.id,
            "site_name": site.name,
            "popularity_score": popularity_score
        })
    
    return sorted(site_popularity, key=lambda x: x["popularity_score"], reverse=True)

@router.get("/user-stats")
async def get_user_stats(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    user_trips = await Trip.get_by_user(db, current_user.id)
    
    # Calculate various statistics
    total_distance = sum(trip.distance or 0 for trip in user_trips)
    total_duration = sum(trip.duration or 0 for trip in user_trips)
    
    # Get achievement count
    user_achievements = await UserAchievement.get_by_user(db, current_user.id)
    achievement_count = len(user_achievements)
    
    return {
        "total_distance_km": total_distance,
        "total_duration_hours": total_duration,
        "achievement_count": achievement_count,
        "eco_points": current_user.eco_points
    }
