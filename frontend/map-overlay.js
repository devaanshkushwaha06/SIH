// Interactive Map Overlay with Clickable Markers
class MapOverlay {
    constructor() {
        this.activePopup = null;
        this.locations = {
            netarhat: {
                id: 'netarhat',
                name: 'Netarhat Hills',
                category: 'eco',
                icon: '🏔️',
                coordinates: { top: '38%', left: '30%' }, // Adjusted based on screenshot - southwest Jharkhand
                description: 'Known as the "Queen of Chotanagpur", Netarhat offers breathtaking sunrise and sunset views with cool climate year-round.',
                activities: ['Sunrise/Sunset viewing', 'Nature walks', 'Photography', 'Boating at Magnolia Point'],
                timing: 'Best time: October to March',
                location: 'Latehar District, Jharkhand'
            },
            deoghar: {
                id: 'deoghar',
                name: 'Deoghar Temple',
                category: 'culture',
                icon: '🛕',
                coordinates: { top: '12%', left: '85%' }, // Adjusted - northeast corner based on screenshot
                description: 'Sacred pilgrimage site housing the famous Baidyanath Jyotirlinga, one of the twelve Jyotirlingas in India.',
                activities: ['Temple visits', 'Spiritual ceremonies', 'Local cuisine', 'Cultural programs'],
                timing: 'Open: 4:00 AM - 9:00 PM',
                location: 'Deoghar District, Jharkhand'
            },
            betla: {
                id: 'betla',
                name: 'Betla National Park',
                category: 'wildlife',
                icon: '🐅',
                coordinates: { top: '45%', left: '25%' }, // Adjusted - western side near Latehar
                description: 'Rich wildlife sanctuary famous for tigers, elephants, and diverse flora and fauna across 979 square kilometers.',
                activities: ['Wildlife safari', 'Bird watching', 'Elephant spotting', 'Nature photography'],
                timing: 'Open: 6:00 AM - 6:00 PM',
                location: 'Palamu District, Jharkhand'
            },
            hundru: {
                id: 'hundru',
                name: 'Hundru Falls',
                category: 'waterfalls',
                icon: '💧',
                coordinates: { top: '42%', left: '55%' }, // Adjusted - near Ranchi in central area
                description: 'Spectacular 98-meter high waterfall formed by the Subarnarekha River, surrounded by lush green forests.',
                activities: ['Waterfall viewing', 'Photography', 'Trekking', 'Picnicking'],
                timing: 'Best time: July to October',
                location: 'Ranchi District, Jharkhand'
            }
        };

        this.init();
    }

    init() {
        this.createOverlay();
        this.createMarkers();
        this.attachEventListeners();
    }

    createOverlay() {
        const mapContainer = document.getElementById('interactiveMap');
        if (!mapContainer) return;

        const overlay = document.createElement('div');
        overlay.className = 'map-overlay';
        overlay.innerHTML = `
            <div class="location-markers"></div>
            <div class="location-popup" id="locationPopup"></div>
        `;
        
        mapContainer.appendChild(overlay);
    }

    createMarkers() {
        const markersContainer = document.querySelector('.location-markers');
        if (!markersContainer) return;

        Object.values(this.locations).forEach(location => {
            const marker = this.createMarker(location);
            markersContainer.appendChild(marker);
        });
    }

    createMarker(location) {
        const marker = document.createElement('div');
        marker.className = `marker ${location.category}-marker`;
        marker.style.top = location.coordinates.top;
        marker.style.left = location.coordinates.left;
        marker.dataset.locationId = location.id;

        marker.innerHTML = `
            <div class="marker-icon">${location.icon}</div>
            <div class="marker-label">${location.name}</div>
        `;

        marker.addEventListener('click', (e) => {
            e.stopPropagation();
            this.showLocationPopup(location, e.target.closest('.marker'));
        });

        // Add resize handler to keep markers positioned correctly
        const updateMarkerPosition = () => {
            // Markers will stay in position because they use percentage positioning
            // relative to the map container, not the iframe content
        };

        window.addEventListener('resize', updateMarkerPosition);

        return marker;
    }

    showLocationPopup(location, marker) {
        const popup = document.getElementById('locationPopup');
        if (!popup) return;

        // Hide any existing popup
        this.hidePopup();

        // Create popup content
        popup.innerHTML = `
            <button class="popup-close" onclick="mapOverlay.hidePopup()">&times;</button>
            <div class="popup-header">
                <span class="popup-icon">${location.icon}</span>
                <h4 class="popup-title">${location.name}</h4>
            </div>
            <p class="popup-description">${location.description}</p>
            <div class="popup-activities">
                <strong>Activities:</strong>
                <ul>
                    ${location.activities.map(activity => `<li>${activity}</li>`).join('')}
                </ul>
            </div>
            <div class="popup-timing">
                <strong>⏰ ${location.timing}</strong>
            </div>
            <div style="font-size: 0.8rem; color: #666; margin: 0.5rem 0;">
                📍 ${location.location}
            </div>
            <div class="popup-actions">
                <button class="popup-btn directions-btn" onclick="mapOverlay.getDirections('${location.name}')">
                    Get Directions
                </button>
                <button class="popup-btn close-btn" onclick="mapOverlay.hidePopup()">
                    Close
                </button>
            </div>
        `;

        // Position popup near marker
        const markerRect = marker.getBoundingClientRect();
        const mapRect = document.getElementById('interactiveMap').getBoundingClientRect();
        
        const relativeTop = markerRect.top - mapRect.top;
        const relativeLeft = markerRect.left - mapRect.left;
        
        // Adjust popup position to stay within map bounds
        let popupTop = relativeTop - 20;
        let popupLeft = relativeLeft + 50;
        
        if (popupLeft + 300 > mapRect.width) {
            popupLeft = relativeLeft - 320;
        }
        
        if (popupTop < 0) {
            popupTop = relativeTop + 50;
        }

        popup.style.top = `${popupTop}px`;
        popup.style.left = `${popupLeft}px`;

        // Show popup with animation
        popup.classList.add('show');
        
        // Mark marker as active
        document.querySelectorAll('.marker').forEach(m => m.classList.remove('active'));
        marker.classList.add('active');

        // Highlight corresponding location card
        this.highlightLocationCard(location.id);

        this.activePopup = popup;
    }

    hidePopup() {
        const popup = document.getElementById('locationPopup');
        if (popup) {
            popup.classList.remove('show');
        }

        // Remove active state from markers
        document.querySelectorAll('.marker').forEach(m => m.classList.remove('active'));
        
        // Remove highlight from location cards
        document.querySelectorAll('.location-card').forEach(card => {
            card.classList.remove('highlighted');
        });

        this.activePopup = null;
    }

    highlightLocationCard(locationId) {
        document.querySelectorAll('.location-card').forEach(card => {
            card.classList.remove('highlighted');
            if (card.dataset.location === locationId) {
                card.classList.add('highlighted');
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }

    getDirections(locationName) {
        // Open Google Maps directions in new tab
        const query = encodeURIComponent(`${locationName}, Jharkhand, India`);
        const url = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
        window.open(url, '_blank');
    }

    attachEventListeners() {
        // Close popup when clicking outside
        document.addEventListener('click', (e) => {
            if (this.activePopup && !e.target.closest('.location-popup') && !e.target.closest('.marker')) {
                this.hidePopup();
            }
        });

        // Handle location card clicks
        document.querySelectorAll('.location-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Prevent double handling if clicked on visit button
                if (e.target.classList.contains('visit-btn')) {
                    return;
                }
                
                const locationId = card.dataset.location;
                if (this.locations[locationId]) {
                    const marker = document.querySelector(`[data-location-id="${locationId}"]`);
                    if (marker) {
                        this.showLocationPopup(this.locations[locationId], marker);
                    }
                }
            });
        });

        // Handle Visit button clicks
        document.querySelectorAll('.visit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const card = e.target.closest('.location-card');
                if (card) {
                    const locationId = card.dataset.location;
                    if (this.locations[locationId]) {
                        const marker = document.querySelector(`[data-location-id="${locationId}"]`);
                        if (marker) {
                            this.showLocationPopup(this.locations[locationId], marker);
                            // Scroll to map section
                            document.getElementById('interactiveMap').scrollIntoView({ 
                                behavior: 'smooth', 
                                block: 'center' 
                            });
                        }
                    }
                }
            });
        });

        // Handle iframe interaction messages (for zoom detection)
        window.addEventListener('message', (event) => {
            // Listen for any iframe zoom changes and adjust markers if needed
            if (event.data && event.data.type === 'mapZoom') {
                // Close any open popups when map is being manipulated
                this.hidePopup();
            }
        });

        // Responsive adjustments
        window.addEventListener('resize', () => {
            if (this.activePopup) {
                this.hidePopup();
            }
        });

        // Add info message about iframe limitations
        this.addMapInfo();
    }

    addMapInfo() {
        // Add a subtle info message about map interaction
        const mapContainer = document.getElementById('interactiveMap');
        if (mapContainer && !document.querySelector('.map-info-overlay')) {
            const infoOverlay = document.createElement('div');
            infoOverlay.className = 'map-info-overlay';
            infoOverlay.innerHTML = `
                <div class="map-info-message">
                    <span>💡 Tip: Click markers for details. Use map controls inside for zoom/pan.</span>
                </div>
            `;
            mapContainer.appendChild(infoOverlay);
        }
    }

    // Public method to show specific location
    showLocation(locationId) {
        const location = this.locations[locationId];
        const marker = document.querySelector(`[data-location-id="${locationId}"]`);
        if (location && marker) {
            this.showLocationPopup(location, marker);
        }
    }
}

// Initialize map overlay when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for the iframe to load
    setTimeout(() => {
        window.mapOverlay = new MapOverlay();
    }, 1000);
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MapOverlay;
}