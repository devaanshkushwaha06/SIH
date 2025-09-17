import httpx
from app.core.config import settings
from typing import Tuple, Dict, Any

class MapsService:
    def __init__(self):
        self.api_key = settings.GOOGLE_MAPS_API_KEY
        self.base_url = "https://maps.googleapis.com/maps/api"

    async def get_directions(
        self, 
        origin: Tuple[float, float], 
        destination: Tuple[float, float], 
        mode: str = "driving"
    ) -> Dict[str, Any]:
        """Get directions between two points"""
        if not self.api_key:
            raise ValueError("Google Maps API key not configured")
        
        url = f"{self.base_url}/directions/json"
        params = {
            "origin": f"{origin[0]},{origin[1]}",
            "destination": f"{destination[0]},{destination[1]}",
            "mode": mode,
            "key": self.api_key
        }
        
        async with httpx.AsyncClient() as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            return response.json()

    async def geocode_address(self, address: str) -> Dict[str, Any]:
        """Convert address to coordinates"""
        if not self.api_key:
            raise ValueError("Google Maps API key not configured")
        
        url = f"{self.base_url}/geocode/json"
        params = {
            "address": address,
            "key": self.api_key
        }
        
        async with httpx.AsyncClient() as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            return response.json()

    async def reverse_geocode(self, lat: float, lng: float) -> Dict[str, Any]:
        """Convert coordinates to address"""
        if not self.api_key:
            raise ValueError("Google Maps API key not configured")
        
        url = f"{self.base_url}/geocode/json"
        params = {
            "latlng": f"{lat},{lng}",
            "key": self.api_key
        }
        
        async with httpx.AsyncClient() as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            return response.json()

    async def get_place_details(self, place_id: str) -> Dict[str, Any]:
        """Get detailed information about a place"""
        if not self.api_key:
            raise ValueError("Google Maps API key not configured")
        
        url = f"{self.base_url}/place/details/json"
        params = {
            "place_id": place_id,
            "key": self.api_key
        }
        
        async with httpx.AsyncClient() as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            return response.json()