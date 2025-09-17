// Interactive Map for Jharkhand Tourism
let map;
let markers = {};

// Location data with coordinates
const locations = {
    netarhat: {
        name: 'Netarhat Hills',
        lat: 23.4619,
        lng: 84.2504,
        type: 'eco',
        description: 'Known as the "Queen of Chotanagpur", Netarhat is a beautiful hill station famous for its sunrise and sunset views.',
        activities: ['Sunrise viewing', 'Nature walks', 'Photography', 'Picnicking'],
        bestTime: 'October to March'
    },
    deoghar: {
        name: 'Deoghar Temple',
        lat: 24.4851,
        lng: 86.6972,
        type: 'culture',
        description: 'Baba Baidyanath Dham is one of the twelve Jyotirlingas and a major pilgrimage site for Hindus.',
        activities: ['Temple visit', 'Religious ceremonies', 'Local shopping', 'Cultural exploration'],
        bestTime: 'October to March'
    },
    betla: {
        name: 'Betla National Park',
        lat: 23.8659,
        lng: 84.1917,
        type: 'wildlife',
        description: 'Home to tigers, elephants, and various wildlife species in the heart of Jharkhand.',
        activities: ['Wildlife safari', 'Bird watching', 'Photography', 'Nature trails'],
        bestTime: 'November to June'
    },
    hundru: {
        name: 'Hundru Falls',
        lat: 23.4183,
        lng: 85.5981,
        type: 'waterfalls',
        description: 'A spectacular waterfall on the Subarnarekha River, perfect for nature lovers.',
        activities: ['Waterfall viewing', 'Swimming', 'Photography', 'Trekking'],
        bestTime: 'July to October'
    }
};

// Color scheme for different categories
const categoryColors = {
    eco: '#4CAF50',
    culture: '#FF9800',
    wildlife: '#795548',
    waterfalls: '#2196F3'
};

// Initialize the map
function initializeMap() {
    // Get container dimensions for responsive initialization
    const mapContainer = document.getElementById('interactiveMap');
    if (!mapContainer) {
        console.error('Map container not found');
        return;
    }
    
    // Set minimum height based on screen size
    const screenWidth = window.innerWidth;
    let minHeight;
    if (screenWidth >= 1200) minHeight = 600;
    else if (screenWidth >= 992) minHeight = 550;
    else if (screenWidth >= 768) minHeight = 450;
    else if (screenWidth >= 576) minHeight = 400;
    else minHeight = 350;
    
    mapContainer.style.minHeight = `${minHeight}px`;
    
    // Create map centered on Jharkhand with responsive zoom
    const initialZoom = screenWidth >= 768 ? 8 : 7;
    map = L.map('interactiveMap').setView([23.6100, 85.2799], initialZoom);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
        minZoom: 6
    }).addTo(map);
    
    // Add all location markers
    addAllMarkers();
    
    // Add custom control for legend
    addLegend();
    
    // Handle window resize
    window.addEventListener('resize', handleMapResize);
    
    // Ensure map renders properly
    setTimeout(() => {
        map.invalidateSize();
    }, 250);
}

// Add all markers to the map
function addAllMarkers() {
    Object.keys(locations).forEach(locationId => {
        const location = locations[locationId];
        const marker = createMarker(location);
        markers[locationId] = marker;
        marker.addTo(map);
    });
}

// Create a custom marker for a location
function createMarker(location) {
    const color = categoryColors[location.type];
    
    // Create custom icon
    const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
    });
    
    const marker = L.marker([location.lat, location.lng], {
        icon: customIcon
    });
    
    // Create popup content
    const popupContent = `
        <div class="marker-popup">
            <h3>${location.name}</h3>
            <p>${location.description}</p>
            <div class="popup-activities">
                <strong>Activities:</strong>
                <ul>
                    ${location.activities.map(activity => `<li>${activity}</li>`).join('')}
                </ul>
            </div>
            <div class="popup-timing">
                <strong>Best Time to Visit:</strong> ${location.bestTime}
            </div>
        </div>
    `;
    
    marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: 'custom-popup'
    });
    
    return marker;
}

// Function called when location card is clicked
function showLocationOnMap(locationId, locationName, category) {
    const location = locations[locationId];
    if (!location) {
        console.error('Location not found:', locationId);
        return;
    }
    
    // Zoom to location
    map.setView([location.lat, location.lng], 12, {
        animate: true,
        duration: 1
    });
    
    // Open popup for the marker
    setTimeout(() => {
        if (markers[locationId]) {
            markers[locationId].openPopup();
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

// Add legend to the map
function addLegend() {
    const legend = L.control({position: 'bottomright'});
    
    legend.onAdd = function (map) {
        const div = L.DomUtil.create('div', 'map-legend');
        div.innerHTML = `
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
        `;
        return div;
    };
    
    legend.addTo(map);
}

// Initialize map when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Small delay to ensure all elements are loaded
    setTimeout(initializeMap, 500);
});

// Handle window resize for responsive map
function handleMapResize() {
    if (!map) return;
    
    const mapContainer = document.getElementById('interactiveMap');
    const screenWidth = window.innerWidth;
    
    // Update minimum height based on new screen size
    let minHeight;
    if (screenWidth >= 1200) minHeight = 600;
    else if (screenWidth >= 992) minHeight = 550;
    else if (screenWidth >= 768) minHeight = 450;
    else if (screenWidth >= 576) minHeight = 400;
    else minHeight = 350;
    
    mapContainer.style.minHeight = `${minHeight}px`;
    
    // Invalidate map size to recalculate dimensions
    setTimeout(() => {
        map.invalidateSize();
    }, 100);
}

// Reset map view function
function resetMapView() {
    if (map) {
        const screenWidth = window.innerWidth;
        const zoom = screenWidth >= 768 ? 8 : 7;
        map.setView([23.6100, 85.2799], zoom);
        map.closePopup();
    }
}

// Add custom styles for popups and markers
const customStyles = `
    .custom-popup .leaflet-popup-content-wrapper {
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }
    
    .marker-popup h3 {
        margin: 0 0 10px 0;
        color: #2c3e50;
        font-size: 18px;
    }
    
    .marker-popup p {
        margin: 0 0 10px 0;
        font-size: 14px;
        line-height: 1.4;
    }
    
    .popup-activities ul {
        margin: 5px 0;
        padding-left: 20px;
    }
    
    .popup-activities li {
        margin: 2px 0;
        font-size: 13px;
    }
    
    .popup-timing {
        margin-top: 10px;
        padding: 8px;
        background-color: #f8f9fa;
        border-radius: 5px;
        font-size: 13px;
    }
    
    .map-legend {
        background: white;
        padding: 10px;
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        font-family: Arial, sans-serif;
    }
    
    .map-legend h4 {
        margin: 0 0 8px 0;
        font-size: 14px;
        color: #333;
    }
    
    .legend-item {
        display: flex;
        align-items: center;
        margin: 4px 0;
        font-size: 12px;
    }
    
    .legend-color {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        margin-right: 6px;
        border: 1px solid #ccc;
    }
    
    .location-card.highlighted {
        transform: scale(1.05);
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        border: 2px solid #3498db;
        transition: all 0.3s ease;
    }
`;

// Inject custom styles
const styleSheet = document.createElement('style');
styleSheet.textContent = customStyles;
document.head.appendChild(styleSheet);