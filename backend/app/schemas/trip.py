from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class TripBase(BaseModel):
    name: str
    description: Optional[str] = None
    start_date: datetime
    end_date: datetime
    site_ids: Optional[List[int]] = []
    trail_ids: Optional[List[int]] = []
    homestay_id: Optional[int] = None
    status: str = "planned"  # planned, active, completed, cancelled
    distance: Optional[float] = None  # in km
    duration: Optional[int] = None  # in minutes

class TripCreate(TripBase):
    pass

class TripUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    site_ids: Optional[List[int]] = None
    trail_ids: Optional[List[int]] = None
    homestay_id: Optional[int] = None
    status: Optional[str] = None
    distance: Optional[float] = None
    duration: Optional[int] = None

class TripOut(TripBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
