from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.db import get_db
from app.models.user import User
from app.models.gamification import Achievement, UserAchievement
from app.schemas.gamification import AchievementOut, UserAchievementOut
from app.core.deps import get_current_user
from typing import List

router = APIRouter()

@router.get("/achievements", response_model=List[AchievementOut])
async def get_achievements(db: AsyncSession = Depends(get_db)):
    achievements = await Achievement.get_all(db)
    return achievements

@router.get("/my-achievements", response_model=List[UserAchievementOut])
async def get_my_achievements(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    user_achievements = await UserAchievement.get_by_user(db, current_user.id)
    return user_achievements

@router.post("/achievements/{achievement_id}/claim")
async def claim_achievement(
    achievement_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    achievement = await Achievement.get_by_id(db, achievement_id)
    if not achievement:
        raise HTTPException(status_code=404, detail="Achievement not found")
    
    # Check if user already has this achievement
    existing = await UserAchievement.get_by_user_and_achievement(db, current_user.id, achievement_id)
    if existing:
        raise HTTPException(status_code=400, detail="Achievement already claimed")
    
    # Create user achievement
    user_achievement = UserAchievement(
        user_id=current_user.id,
        achievement_id=achievement_id
    )
    db.add(user_achievement)
    
    # Add eco points to user
    current_user.eco_points += achievement.points
    await db.commit()
    
    return {"message": "Achievement claimed successfully", "points_earned": achievement.points}

@router.get("/leaderboard")
async def get_leaderboard(db: AsyncSession = Depends(get_db)):
    leaderboard = await User.get_leaderboard(db)
    return leaderboard
