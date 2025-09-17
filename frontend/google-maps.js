// Google Maps Integration for Jharkhand Tourism
let map;
let markers = {};
let infoWindow;

// Location data with coordinates
const locations = {
    netarhat: {
        name: 'Netarhat Hills',
        lat: 23.4619,
        lng: 84.2504,
        type: 'eco',
        description: 'Known as the "Queen of Chotanagpur", Netarhat is a beautiful hill station famous for its sunrise and sunset views.',
        activities: ['Sunrise viewing', 'Nature walks', 'Photography', 'Picnicking'],
        bestTime: 'October to March',
        icon: '🌿'
    },
    deoghar: {
        name: 'Deoghar Temple',
        lat: 24.4851,
        lng: 86.6972,
        type: 'culture',
        description: 'Baba Baidyanath Dham is one of the twelve Jyotirlingas and a major pilgrimage site for Hindus.',
        activities: ['Temple visit', 'Religious ceremonies', 'Local shopping', 'Cultural exploration'],
        bestTime: 'October to March',
        icon: '🏛️'
    },
    betla: {
        name: 'Betla National Park',
        lat: 23.8659,
        lng: 84.1917,
        type: 'wildlife',
        description: 'Home to tigers, elephants, and various wildlife species in the heart of Jharkhand.',
        activities: ['Wildlife safari', 'Bird watching', 'Photography', 'Nature trails'],
        bestTime: 'November to June',
        icon: '🐅'
    },
    hundru: {
        name: 'Hundru Falls',
        lat: 23.4183,
        lng: 85.5981,
        type: 'waterfalls',
        description: 'A spectacular waterfall on the Subarnarekha River, perfect for nature lovers.',
        activities: ['Waterfall viewing', 'Swimming', 'Photography', 'Trekking'],
        bestTime: 'July to October',
        icon: '💧'
    }
};

// Color scheme for different categories
const categoryColors = {
    eco: '#4CAF50',
    culture: '#FF9800',
    wildlife: '#795548',
    waterfalls: '#2196F3'
};

// Google Maps API Key - Replace with your actual API key
const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY_HERE';

// Initialize Google Map
function initMap() {
    // Check if Google Maps API is loaded
    if (typeof google === 'undefined') {
        console.error('Google Maps API not loaded. Using fallback method.');
        initFallbackMap();
        return;
    }

    const mapContainer = document.getElementById('interactiveMap');
    if (!mapContainer) {
        console.error('Map container not found');
        return;
    }

    // Set responsive map options
    const screenWidth = window.innerWidth;
    const initialZoom = screenWidth >= 768 ? 8 : 7;

    // Map options
    const mapOptions = {
        zoom: initialZoom,
        center: { lat: 23.6100, lng: 85.2799 }, // Jharkhand center
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        styles: getCustomMapStyles(),
        zoomControl: true,
        mapTypeControl: false,
        scaleControl: true,
        streetViewControl: false,
        rotateControl: false,
        fullscreenControl: true,
        gestureHandling: 'cooperative'
    };

    // Create map
    map = new google.maps.Map(mapContainer, mapOptions);

    // Initialize info window
    infoWindow = new google.maps.InfoWindow();

    // Add location markers
    addAllMarkers();

    // Add custom legend
    addMapLegend();

    // Handle responsive resize
    window.addEventListener('resize', handleMapResize);

    console.log('🗺️ Google Maps initialized successfully');
}

// Custom map styles for Jharkhand theme
function getCustomMapStyles() {
    return [
        {
            featureType: 'landscape.natural',
            elementType: 'geometry.fill',
            stylers: [{ color: '#e8f5e8' }]
        },
        {
            featureType: 'poi.park',
            elementType: 'geometry.fill',
            stylers: [{ color: '#c8e6c9' }]
        },
        {
            featureType: 'water',
            elementType: 'geometry.fill',
            stylers: [{ color: '#81c784' }]
        },
        {
            featureType: 'road',
            elementType: 'geometry.stroke',
            stylers: [{ color: '#4caf50' }, { weight: 1 }]
        }
    ];
}

// Add all markers to the map
function addAllMarkers() {
    Object.keys(locations).forEach(locationId => {
        const location = locations[locationId];
        const marker = createGoogleMarker(location, locationId);
        markers[locationId] = marker;
    });
}

// Create Google Maps marker
function createGoogleMarker(location, locationId) {
    const position = { lat: location.lat, lng: location.lng };
    const color = categoryColors[location.type];

    // Create custom marker icon
    const markerIcon = {
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: color,
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 3,
        scale: 12
    };

    // Create marker
    const marker = new google.maps.Marker({
        position: position,
        map: map,
        title: location.name,
        icon: markerIcon,
        animation: google.maps.Animation.DROP
    });

    // Create info window content
    const infoContent = createInfoWindowContent(location);

    // Add click listener
    marker.addListener('click', () => {
        infoWindow.setContent(infoContent);
        infoWindow.open(map, marker);
        
        // Animate marker
        marker.setAnimation(google.maps.Animation.BOUNCE);
        setTimeout(() => {
            marker.setAnimation(null);
        }, 2000);
    });

    return marker;
}

// Create info window content
function createInfoWindowContent(location) {
    return `
        <div class="google-maps-popup">
            <div class="popup-header">
                <span class="popup-icon">${location.icon}</span>
                <h3>${location.name}</h3>
            </div>
            <p class="popup-description">${location.description}</p>
            <div class="popup-activities">
                <strong>Activities:</strong>
                <ul>
                    ${location.activities.map(activity => `<li>${activity}</li>`).join('')}
                </ul>
            </div>
            <div class="popup-timing">
                <strong>Best Time to Visit:</strong> ${location.bestTime}
            </div>
            <div class="popup-actions">
                <button onclick="getDirections(${location.lat}, ${location.lng})" class="directions-btn">
                    📍 Get Directions
                </button>
                <button onclick="planTrip('${location.name}')" class="plan-btn">
                    📋 Plan Trip
                </button>
            </div>
        </div>
    `;
}

// Function called when location card is clicked
function showLocationOnMap(locationId, locationName, category) {
    const location = locations[locationId];
    if (!location) {
        console.error('Location not found:', locationId);
        return;
    }

    if (!map) {
        console.error('Map not initialized');
        return;
    }

    // Pan to location with zoom
    const position = { lat: location.lat, lng: location.lng };
    map.panTo(position);
    map.setZoom(12);

    // Open info window
    setTimeout(() => {
        const marker = markers[locationId];
        if (marker) {
            google.maps.event.trigger(marker, 'click');
        }
    }, 1000);

    // Highlight the clicked card
    highlightLocationCard(category);
}

// Highlight the selected location card
function highlightLocationCard(category) {
    // Remove previous highlights
    document.querySelectorAll('.location-card').forEach(card => {
        card.classList.remove('highlighted');
    });

    // Add highlight to current card
    const currentCard = document.querySelector(`.location-card.${category}`);
    if (currentCard) {
        currentCard.classList.add('highlighted');
        
        // Remove highlight after 3 seconds
        setTimeout(() => {
            currentCard.classList.remove('highlighted');
        }, 3000);
    }
}

// Add custom legend to the map
function addMapLegend() {
    const legend = document.createElement('div');
    legend.id = 'google-maps-legend';
    legend.innerHTML = `
        <div class="legend-content">
            <h4>Categories</h4>
            <div class="legend-item">
                <span class="legend-color" style="background-color: ${categoryColors.eco}"></span>
                Eco Tourism
            </div>
            <div class="legend-item">
                <span class="legend-color" style="background-color: ${categoryColors.culture}"></span>
                Cultural Sites
            </div>
            <div class="legend-item">
                <span class="legend-color" style="background-color: ${categoryColors.wildlife}"></span>
                Wildlife
            </div>
            <div class="legend-item">
                <span class="legend-color" style="background-color: ${categoryColors.waterfalls}"></span>
                Waterfalls
            </div>
        </div>
    `;

    // Add legend to map
    map.controls[google.maps.ControlPosition.RIGHT_BOTTOM].push(legend);
}

// Get directions using Google Maps
function getDirections(lat, lng) {
    const destination = `${lat},${lng}`;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    window.open(url, '_blank');
}

// Plan trip functionality
function planTrip(locationName) {
    alert(`Planning trip to ${locationName}. This feature will be implemented with trip planning functionality.`);
}

// Handle responsive map resize
function handleMapResize() {
    if (!map) return;

    // Trigger resize event
    google.maps.event.trigger(map, 'resize');

    // Re-center map
    setTimeout(() => {
        map.setCenter({ lat: 23.6100, lng: 85.2799 });
    }, 100);
}

// Reset map view
function resetMapView() {
    if (map) {
        const screenWidth = window.innerWidth;
        const zoom = screenWidth >= 768 ? 8 : 7;
        map.setCenter({ lat: 23.6100, lng: 85.2799 });
        map.setZoom(zoom);
        infoWindow.close();
    }
}

// Fallback map using iframe if Google Maps API fails
function initFallbackMap() {
    console.log('🔄 Initializing fallback map...');
    
    const mapContainer = document.getElementById('interactiveMap');
    mapContainer.innerHTML = `
        <div class="fallback-map-container">
            <iframe 
                width="100%" 
                height="100%" 
                frameborder="0" 
                style="border:0" 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1897352.1853098263!2d83.32674631640625!3d23.610200000000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e104aa5db7dd%3A0xdc09d49d6899f43e!2sJharkhand!5e0!3m2!1sen!2sin!4v1694432346015!5m2!1sen!2sin"
                allowfullscreen>
            </iframe>
            <div class="fallback-notice">
                <p>📍 Interactive map with Google Maps API</p>
                <p>Click location cards below to view detailed information</p>
            </div>
        </div>
    `;

    // Add basic card click functionality for fallback
    document.querySelectorAll('.location-card').forEach(card => {
        card.addEventListener('click', () => {
            const locationName = card.querySelector('h4').textContent;
            highlightLocationCard(card.classList[1]); // Get category class
            
            // Show basic location info
            showLocationInfo(locationName, card.classList[1]);
        });
    });
}

// Basic location info for fallback
function showLocationInfo(name, category) {
    const location = Object.values(locations).find(loc => loc.name === name);
    if (location) {
        alert(`${location.icon} ${location.name}\n\n${location.description}\n\nBest Time: ${location.bestTime}`);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if Google Maps is available, otherwise use fallback
    if (typeof google !== 'undefined') {
        // Google Maps API is loaded
        console.log('✅ Google Maps API detected');
    } else {
        // Wait for Google Maps API or use fallback
        let attempts = 0;
        const checkGoogle = setInterval(() => {
            attempts++;
            if (typeof google !== 'undefined') {
                clearInterval(checkGoogle);
                initMap();
            } else if (attempts > 20) { // Wait max 10 seconds
                clearInterval(checkGoogle);
                console.warn('⚠️ Google Maps API not loaded, using fallback');
                initFallbackMap();
            }
        }, 500);
    }
});

// Global callback for Google Maps API
window.initMap = initMap;

// Add custom styles for Google Maps popup and legend
const googleMapsStyles = `
    /* Google Maps custom popup styles */
    .google-maps-popup {
        max-width: 300px;
        font-family: 'Poppins', sans-serif;
    }
    
    .popup-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
        padding-bottom: 8px;
        border-bottom: 2px solid #e0e0e0;
    }
    
    .popup-icon {
        font-size: 1.5rem;
    }
    
    .popup-header h3 {
        margin: 0;
        color: #2c3e50;
        font-size: 1.2rem;
    }
    
    .popup-description {
        margin: 10px 0;
        font-size: 0.9rem;
        line-height: 1.4;
        color: #555;
    }
    
    .popup-activities ul {
        margin: 5px 0;
        padding-left: 20px;
    }
    
    .popup-activities li {
        margin: 2px 0;
        font-size: 0.85rem;
    }
    
    .popup-timing {
        margin: 10px 0;
        padding: 8px;
        background-color: #f8f9fa;
        border-radius: 5px;
        font-size: 0.85rem;
    }
    
    .popup-actions {
        display: flex;
        gap: 8px;
        margin-top: 10px;
    }
    
    .directions-btn, .plan-btn {
        flex: 1;
        padding: 8px 12px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 0.8rem;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    
    .directions-btn {
        background: #4CAF50;
        color: white;
    }
    
    .directions-btn:hover {
        background: #45a049;
    }
    
    .plan-btn {
        background: #2196F3;
        color: white;
    }
    
    .plan-btn:hover {
        background: #1976D2;
    }
    
    /* Google Maps legend styles */
    #google-maps-legend {
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        margin: 10px;
        font-family: 'Poppins', sans-serif;
    }
    
    .legend-content {
        padding: 12px;
    }
    
    .legend-content h4 {
        margin: 0 0 8px 0;
        font-size: 0.9rem;
        color: #333;
        font-weight: 600;
    }
    
    .legend-item {
        display: flex;
        align-items: center;
        margin: 4px 0;
        font-size: 0.8rem;
    }
    
    .legend-color {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        margin-right: 8px;
        border: 1px solid #ccc;
    }
    
    /* Fallback map styles */
    .fallback-map-container {
        position: relative;
        width: 100%;
        height: 100%;
    }
    
    .fallback-notice {
        position: absolute;
        top: 10px;
        left: 10px;
        background: rgba(255, 255, 255, 0.95);
        padding: 10px;
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        font-size: 0.8rem;
        max-width: 250px;
    }
    
    .fallback-notice p {
        margin: 2px 0;
        color: #666;
    }
    
    /* Responsive adjustments for mobile */
    @media (max-width: 768px) {
        .google-maps-popup {
            max-width: 250px;
        }
        
        .popup-actions {
            flex-direction: column;
        }
        
        .directions-btn, .plan-btn {
            width: 100%;
            margin: 2px 0;
        }
        
        #google-maps-legend {
            margin: 5px;
        }
        
        .legend-content {
            padding: 8px;
        }
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = googleMapsStyles;
document.head.appendChild(styleSheet);