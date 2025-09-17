// Interactive Map Implementation using OpenLayers
// This file implements an interactive map for Jharkhand Eco-Culture Explorer

class InteractiveMap {
    constructor() {
        this.map = null;
        this.markers = [];
        this.currentFilter = 'all';
        this.jharkhandLocations = this.getJharkhandLocations();
    }

    // Initialize the interactive map
    async initializeMap() {
        console.log('🗺️ Initializing interactive map...');
        
        const mapContainer = document.getElementById('interactiveMap');
        if (!mapContainer) {
            console.error('Map container not found');
            return;
        }

        try {
            // Initialize Leaflet map centered on Jharkhand
            this.map = L.map('interactiveMap').setView([23.6102, 85.2799], 7);
            
            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18
            }).addTo(this.map);

            // Add all locations
            this.addAllLocations();
            
            // Add map controls
            this.addMapControls();
            
            console.log('✅ Interactive map initialized successfully');
        } catch (error) {
            console.error('❌ Failed to initialize map:', error);
            this.showMapError();
        }
    }

    // Get Jharkhand locations data
    getJharkhandLocations() {
        return {
            eco: [
                {
                    name: "Netarhat Hills",
                    lat: 23.4833,
                    lng: 84.2667,
                    type: "eco",
                    description: "Queen of Chotanagpur - Scenic hill station with eco trails",
                    icon: "🌲"
                },
                {
                    name: "Betla National Park",
                    lat: 23.9167,
                    lng: 84.1167,
                    type: "eco",
                    description: "Tiger reserve with diverse wildlife and forest trails",
                    icon: "🐅"
                },
                {
                    name: "Palamau Tiger Reserve",
                    lat: 24.0167,
                    lng: 84.0667,
                    type: "eco",
                    description: "Protected forest area with tiger conservation",
                    icon: "🌿"
                },
                {
                    name: "Saranda Forest",
                    lat: 22.5000,
                    lng: 85.5000,
                    type: "eco",
                    description: "Largest Sal forest in Asia with rich biodiversity",
                    icon: "🌳"
                }
            ],
            culture: [
                {
                    name: "Tribal Museum, Ranchi",
                    lat: 23.3441,
                    lng: 85.3096,
                    type: "culture",
                    description: "Showcases rich tribal heritage of Jharkhand's 32 tribes",
                    icon: "🏛️"
                },
                {
                    name: "Hazaribagh Wildlife Sanctuary",
                    lat: 24.0167,
                    lng: 85.3500,
                    type: "culture",
                    description: "Cultural significance with tribal communities",
                    icon: "🎭"
                },
                {
                    name: "Deoghar Temple",
                    lat: 24.4833,
                    lng: 86.7000,
                    type: "culture",
                    description: "Ancient temple with cultural and religious importance",
                    icon: "🛕"
                }
            ],
            wildlife: [
                {
                    name: "Hazaribagh Wildlife Sanctuary",
                    lat: 24.0167,
                    lng: 85.3500,
                    type: "wildlife",
                    description: "Home to various wildlife species and bird watching",
                    icon: "🦅"
                },
                {
                    name: "Koderma Wildlife Sanctuary",
                    lat: 24.4667,
                    lng: 85.5167,
                    type: "wildlife",
                    description: "Protected area with diverse flora and fauna",
                    icon: "🦌"
                },
                {
                    name: "Palamau Tiger Reserve",
                    lat: 24.0167,
                    lng: 84.0667,
                    type: "wildlife",
                    description: "Tiger conservation area with rich wildlife",
                    icon: "🐅"
                }
            ],
            waterfalls: [
                {
                    name: "Hundru Falls",
                    lat: 23.3833,
                    lng: 85.3167,
                    type: "waterfalls",
                    description: "Famous waterfall with scenic beauty and hiking trails",
                    icon: "💧"
                },
                {
                    name: "Dassam Falls",
                    lat: 23.3500,
                    lng: 85.3000,
                    type: "waterfalls",
                    description: "Multi-tiered waterfall with natural swimming pools",
                    icon: "🌊"
                },
                {
                    name: "Jonha Falls",
                    lat: 23.4000,
                    lng: 85.2500,
                    type: "waterfalls",
                    description: "Picturesque waterfall surrounded by lush greenery",
                    icon: "💦"
                },
                {
                    name: "Lodh Falls",
                    lat: 23.9167,
                    lng: 84.1167,
                    type: "waterfalls",
                    description: "Highest waterfall in Jharkhand with stunning views",
                    icon: "🌊"
                }
            ]
        };
    }

    // Add all locations to the map
    addAllLocations() {
        Object.values(this.jharkhandLocations).flat().forEach(location => {
            this.addMarker(location);
        });
    }

    // Add a marker to the map
    addMarker(location) {
        // Create custom icon
        const customIcon = L.divIcon({
            html: `<div class="custom-marker ${location.type}">${location.icon}</div>`,
            className: 'custom-marker-container',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });

        // Create marker
        const marker = L.marker([location.lat, location.lng], {
            icon: customIcon
        }).addTo(this.map);

        // Add popup
        marker.bindPopup(`
            <div class="marker-popup">
                <h4>${location.name}</h4>
                <p>${location.description}</p>
                <button class="btn btn-sm btn-primary" onclick="planTripFromMap('${location.name}')">
                    Plan Trip
                </button>
            </div>
        `);

        // Store marker reference
        this.markers.push({
            marker: marker,
            location: location
        });
    }

    // Add map controls
    addMapControls() {
        // Add scale control
        L.control.scale().addTo(this.map);
        
        // Add fullscreen control
        this.map.addControl(new L.Control.Fullscreen());
    }

    // Filter map content
    filterContent(filter) {
        console.log(`🗺️ Filtering map by: ${filter}`);
        this.currentFilter = filter;
        
        // Update active filter button
        document.querySelectorAll('.map-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });

        // Show/hide markers based on filter
        this.markers.forEach(markerData => {
            const location = markerData.location;
            const marker = markerData.marker;
            
            if (filter === 'all' || location.type === filter) {
                marker.addTo(this.map);
            } else {
                marker.remove();
            }
        });

        // Update map view to show filtered markers
        this.fitMapToFilteredMarkers(filter);
    }

    // Fit map to show filtered markers
    fitMapToFilteredMarkers(filter) {
        const visibleMarkers = this.markers.filter(markerData => {
            const location = markerData.location;
            return filter === 'all' || location.type === filter;
        });

        if (visibleMarkers.length > 0) {
            const group = new L.featureGroup(visibleMarkers.map(m => m.marker));
            this.map.fitBounds(group.getBounds().pad(0.1));
        }
    }

    // Show map error
    showMapError() {
        const mapContainer = document.getElementById('interactiveMap');
        if (mapContainer) {
            mapContainer.innerHTML = `
                <div class="map-error">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Map Loading Error</h3>
                    <p>Unable to load the interactive map.</p>
                    <p>Please check your internet connection and try again.</p>
                    <button onclick="window.MapService.initializeMap()" class="btn btn-primary">
                        Retry
                    </button>
            </div>
        `;
    }
    }

    // Get user's current location
    getUserLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    
                    // Add user location marker
                    const userIcon = L.divIcon({
                        html: '<div class="user-location-marker"><i class="fas fa-user"></i></div>',
                        className: 'user-marker-container',
                        iconSize: [25, 25],
                        iconAnchor: [12, 12]
                    });
                    
                    L.marker([lat, lng], { icon: userIcon })
                        .addTo(this.map)
                        .bindPopup('Your Location')
                        .openPopup();
                    
                    // Center map on user location
                    this.map.setView([lat, lng], 10);
                },
                (error) => {
                    console.warn('Geolocation error:', error);
                }
            );
        }
    }

    // Search for locations
    searchLocations(query) {
        const results = [];
        Object.values(this.jharkhandLocations).flat().forEach(location => {
            if (location.name.toLowerCase().includes(query.toLowerCase()) ||
                location.description.toLowerCase().includes(query.toLowerCase())) {
                results.push(location);
            }
        });
        return results;
    }

    // Show search results
    showSearchResults(query) {
        const results = this.searchLocations(query);
        
        if (results.length > 0) {
            // Clear existing markers
            this.markers.forEach(markerData => {
                markerData.marker.remove();
            });
            this.markers = [];
            
            // Add search result markers
            results.forEach(location => {
                this.addMarker(location);
            });
            
            // Fit map to results
            this.fitMapToFilteredMarkers('all');
        }
    }
}

// Initialize map when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit for the map container to be ready
    setTimeout(() => {
        window.MapService = new InteractiveMap();
    window.MapService.initializeMap();
    }, 1000);
});

// Global function for map filtering
function filterMapContent(filter) {
    if (window.MapService) {
        window.MapService.filterContent(filter);
    }
}

// Global function for trip planning from map
function planTripFromMap(destination) {
    console.log(`🗺️ Planning trip to: ${destination}`);
    if (window.planTrip) {
        window.planTrip(destination);
    }
}

// Add CSS for custom markers
const mapStyles = `
<style>
.custom-marker-container {
    background: transparent;
    border: none;
}

.custom-marker {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    border: 2px solid white;
    cursor: pointer;
    transition: transform 0.2s ease;
}

.custom-marker:hover {
    transform: scale(1.2);
}

.custom-marker.eco {
    background: #4CAF50;
}

.custom-marker.culture {
    background: #FF9800;
}

.custom-marker.wildlife {
    background: #2196F3;
}

.custom-marker.waterfalls {
    background: #00BCD4;
}

.user-marker-container {
    background: transparent;
    border: none;
}

.user-location-marker {
    width: 25px;
    height: 25px;
    border-radius: 50%;
    background: #FF5722;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    border: 2px solid white;
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
}

.marker-popup {
    min-width: 200px;
}

.marker-popup h4 {
    margin: 0 0 8px 0;
    color: #333;
}

.marker-popup p {
    margin: 0 0 12px 0;
    color: #666;
    font-size: 14px;
}

.map-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 400px;
    text-align: center;
    color: #666;
}

.map-error i {
    font-size: 3rem;
    color: #ff4444;
    margin-bottom: 1rem;
}

.map-error h3 {
    margin: 0 0 1rem 0;
    color: #333;
}

.map-error p {
    margin: 0 0 0.5rem 0;
}

#interactiveMap {
    height: 500px;
    width: 100%;
    border-radius: 10px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
}
</style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', mapStyles);