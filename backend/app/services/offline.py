from typing import Dict, Any, List
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.user import User
from app.models.site import Site
from app.models.trail import Trail

class OfflineService:
    def __init__(self):
        self.offline_data_cache = {}

    async def generate_offline_maps(self, content: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Generate offline map data for the given content"""
        maps = []
        
        # Generate map tiles for sites
        for site in content.get("sites", []):
            if site.get("latitude") and site.get("longitude"):
                map_data = {
                    "type": "site",
                    "id": site["id"],
                    "name": site["name"],
                    "latitude": site["latitude"],
                    "longitude": site["longitude"],
                    "zoom_levels": [10, 12, 14, 16],
                    "tile_urls": self._generate_tile_urls(
                        site["latitude"], 
                        site["longitude"], 
                        [10, 12, 14, 16]
                    )
                }
                maps.append(map_data)
        
        # Generate map tiles for trails
        for trail in content.get("trails", []):
            if trail.get("start_latitude") and trail.get("start_longitude"):
                map_data = {
                    "type": "trail",
                    "id": trail["id"],
                    "name": trail["name"],
                    "start_latitude": trail["start_latitude"],
                    "start_longitude": trail["start_longitude"],
                    "end_latitude": trail.get("end_latitude"),
                    "end_longitude": trail.get("end_longitude"),
                    "zoom_levels": [10, 12, 14, 16],
                    "tile_urls": self._generate_tile_urls(
                        trail["start_latitude"], 
                        trail["start_longitude"], 
                        [10, 12, 14, 16]
                    )
                }
                maps.append(map_data)
        
        return maps

    def _generate_tile_urls(self, lat: float, lng: float, zoom_levels: List[int]) -> List[str]:
        """Generate tile URLs for offline maps"""
        # This is a simplified version - in production you'd use a proper tile server
        tile_urls = []
        for zoom in zoom_levels:
            # Calculate tile coordinates
            import math
            n = 2.0 ** zoom
            x = int((lng + 180.0) / 360.0 * n)
            y = int((1.0 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2.0 * n)
            
            # Generate tile URL (this would be your actual tile server)
            tile_url = f"https://tile.openstreetmap.org/{zoom}/{x}/{y}.png"
            tile_urls.append(tile_url)
        
        return tile_urls

    async def get_sync_status(self, user_id: int) -> Dict[str, Any]:
        """Get the sync status for a user's offline data"""
        return {
            "user_id": user_id,
            "last_sync": self.offline_data_cache.get(f"last_sync_{user_id}"),
            "data_size": len(self.offline_data_cache.get(f"data_{user_id}", {})),
            "is_synced": f"last_sync_{user_id}" in self.offline_data_cache
        }

    async def sync_data(self, user_id: int, sync_data: Dict[str, Any], db: AsyncSession) -> Dict[str, Any]:
        """Sync offline data with the server"""
        # Store the sync data
        self.offline_data_cache[f"data_{user_id}"] = sync_data
        self.offline_data_cache[f"last_sync_{user_id}"] = "2024-01-01T00:00:00Z"  # Current timestamp
        
        # Process any data that needs to be synced back to the server
        # This would include things like trip updates, user progress, etc.
        
        return {
            "status": "success",
            "message": "Data synced successfully",
            "synced_items": len(sync_data)
        }

    async def get_available_content(self, user_id: int, db: AsyncSession) -> Dict[str, Any]:
        """Get available offline content for a user"""
        # Get user's trips to determine what content they might want offline
        user = await User.get_by_id(db, user_id)
        if not user:
            return {"sites": [], "trails": [], "maps": []}
        
        # Get sites and trails that the user has visited or might be interested in
        sites = await Site.get_all(db)
        trails = await Trail.get_all(db)
        
        return {
            "sites": [{"id": site.id, "name": site.name, "latitude": site.latitude, "longitude": site.longitude} for site in sites],
            "trails": [{"id": trail.id, "name": trail.name, "start_latitude": trail.start_latitude, "start_longitude": trail.start_longitude} for trail in trails],
            "maps": self.offline_data_cache.get(f"data_{user_id}", {}).get("maps", [])
        }