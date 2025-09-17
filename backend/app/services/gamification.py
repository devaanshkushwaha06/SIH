# app/routers/gamification.py
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List
from app.core.db import get_db
from app.core.deps import get_current_user
from app.models.gamification import Badge, PointLog
from app.models.user import User
from app.schemas.gamification import BadgeOut, LeaderboardEntry

router = APIRouter()

@router.get("/badges", response_model=List[BadgeOut])
async def list_badges(db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Badge))
    return res.scalars().all()

@router.get("/me", response_model=dict)
async def my_gamification(user: User = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(PointLog).where(PointLog.user_id == user.id))
    logs = res.scalars().all()
    return {"eco_points": user.eco_points, "point_logs": [{"points": l.points, "reason": l.reason} for l in logs]}

@router.get("/leaderboard", response_model=List[LeaderboardEntry])
async def leaderboard(db: AsyncSession = Depends(get_db)):
    # simple leaderboard by eco_points
    res = await db.execute(select(User).order_by(User.eco_points.desc()).limit(20))
    users = res.scalars().all()
    return [{"user_id": u.id, "name": u.name, "eco_points": u.eco_points} for u in users]