from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class HomestayBase(BaseModel):
    name: str
    description: Optional[str] = None
    owner_name: str
    contact_phone: str
    contact_email: Optional[str] = None
    address: str
    latitude: float
    longitude: float
    price_per_night: float
    max_guests: int
    amenities: Optional[List[str]] = []
    rating: Optional[float] = None
    is_verified: bool = False

class HomestayCreate(HomestayBase):
    pass

class HomestayUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    owner_name: Optional[str] = None
    contact_phone: Optional[str] = None
    contact_email: Optional[str] = None
    address: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    price_per_night: Optional[float] = None
    max_guests: Optional[int] = None
    amenities: Optional[List[str]] = None
    rating: Optional[float] = None
    is_verified: Optional[bool] = None

class HomestayOut(HomestayBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
