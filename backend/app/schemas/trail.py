from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class TrailBase(BaseModel):
    name: str
    description: Optional[str] = None
    difficulty: str  # easy, medium, hard
    distance: float  # in km
    duration: int  # in minutes
    start_latitude: float
    start_longitude: float
    end_latitude: float
    end_longitude: float
    site_ids: Optional[List[int]] = []

class TrailCreate(TrailBase):
    pass

class TrailUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    difficulty: Optional[str] = None
    distance: Optional[float] = None
    duration: Optional[int] = None
    start_latitude: Optional[float] = None
    start_longitude: Optional[float] = None
    end_latitude: Optional[float] = None
    end_longitude: Optional[float] = None
    site_ids: Optional[List[int]] = None

class TrailOut(TrailBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
