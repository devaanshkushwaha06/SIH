# app/routers/analytics.py
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional, Dict, List
from time import time

router = APIRouter()
EVENTS: List[Dict] = []

class EventIn(BaseModel):
    timestamp: Optional[int] = None
    action: str
    data: Optional[Dict] = None
    userAgent: Optional[str] = None

@router.post("/events")
def ingest_event(ev: EventIn):
    EVENTS.append({"ts": ev.timestamp or int(time()*1000), "action": ev.action, "data": ev.data, "ua": ev.userAgent})
    return {"ok": True}

@router.get("/overview")
def overview():
    return {"events": len(EVENTS)}