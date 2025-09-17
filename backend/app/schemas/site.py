# app/schemas/site.py
from pydantic import BaseModel
from typing import Any, Dict

class SiteCreate(BaseModel):
    name: str
    description: str
    category: str
    lat: float
    lng: float
    media: Dict[str, Any] | None = None
    verified: bool = False

class SiteOut(SiteCreate):
    id: int
    class Config: from_attributes = True