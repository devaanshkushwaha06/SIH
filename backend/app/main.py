# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.routers import auth, users, sites, trails, vendors, homestays, trips, gamification, analytics, maps, offline

app = FastAPI(title="Jharkhand Eco-Culture Explorer", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(sites.router, prefix="/sites", tags=["sites"])
app.include_router(trails.router, prefix="/trails", tags=["trails"])
app.include_router(vendors.router, prefix="/vendors", tags=["vendors"])
app.include_router(homestays.router, prefix="/homestays", tags=["homestays"])
app.include_router(trips.router, prefix="/trips", tags=["trips"])
app.include_router(gamification.router, prefix="/gamification", tags=["gamification"])
app.include_router(analytics.router, prefix="/analytics", tags=["analytics"])
app.include_router(maps.router, prefix="/maps", tags=["maps"])
app.include_router(offline.router, prefix="/offline", tags=["offline"])

@app.get("/")
async def root():
    return {"message": "Jharkhand Eco-Culture Explorer API", "status": "running", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": "2025-01-27T00:00:00Z"}