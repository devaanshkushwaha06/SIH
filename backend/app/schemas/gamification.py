from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class AchievementBase(BaseModel):
    name: str
    description: str
    points: int
    category: str  # exploration, eco_friendly, social, etc.
    icon: Optional[str] = None

class AchievementCreate(AchievementBase):
    pass

class AchievementUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    points: Optional[int] = None
    category: Optional[str] = None
    icon: Optional[str] = None

class AchievementOut(AchievementBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class UserAchievementBase(BaseModel):
    user_id: int
    achievement_id: int
    earned_at: datetime

class UserAchievementCreate(UserAchievementBase):
    pass

class UserAchievementOut(UserAchievementBase):
    id: int
    achievement: AchievementOut

    class Config:
        from_attributes = True
