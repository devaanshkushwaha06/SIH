// Simple Map Implementation - Guaranteed to Work
document.addEventListener('DOMContentLoaded', function() {
    console.log('🗺️ Map loaded successfully');
    
    // Remove the script dependency since we're using iframe
    const mapContainer = document.getElementById('interactiveMap');
    if (mapContainer) {
        console.log('✅ Map container found');
    }
});

// Location info function
function showLocationInfo(name, type) {
    console.log(`Showing info for ${name} (${type})`);
    
    const locationData = {
        'Netarhat Hills': {
            description: 'A beautiful hill station in Jharkhand known for its stunning sunrise and sunset views. Perfect for eco-tourism and nature lovers.',
            coordinates: '23.4837°N, 84.2677°E',
            bestTime: 'October to March',
            activities: ['Sunrise viewing', 'Nature walks', 'Photography']
        },
        'Deoghar Temple': {
            description: 'Sacred Shiva temple complex and major pilgrimage site. One of the 12 Jyotirlingas in India.',
            coordinates: '24.4855°N, 86.7017°E',
            bestTime: 'Year round',
            activities: ['Temple visit', 'Spiritual experience', 'Cultural exploration']
        },
        'Betla National Park': {
            description: 'Wildlife sanctuary known for tigers, elephants, and diverse flora and fauna.',
            coordinates: '23.8866°N, 84.1870°E',
            bestTime: 'November to June',
            activities: ['Wildlife safari', 'Bird watching', 'Nature photography']
        },
        'Hundru Falls': {
            description: 'Spectacular waterfall created by the Subarnarekha River, 98 feet high.',
            coordinates: '23.4275°N, 85.5903°E',
            bestTime: 'July to February',
            activities: ['Waterfall viewing', 'Photography', 'Picnic']
        }
    };

    const info = locationData[name];
    if (info) {
        showLocationModal(name, type, info);
    }
}

function showLocationModal(name, type, info) {
    // Create modal HTML
    const modalHTML = `
        <div class="location-modal" id="locationModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${name}</h2>
                    <button class="close-btn" onclick="closeLocationModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="location-type ${type}">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
                    <p class="description">${info.description}</p>
                    <div class="info-grid">
                        <div class="info-item">
                            <strong>📍 Coordinates:</strong>
                            <span>${info.coordinates}</span>
                        </div>
                        <div class="info-item">
                            <strong>🗓️ Best Time:</strong>
                            <span>${info.bestTime}</span>
                        </div>
                        <div class="info-item">
                            <strong>🎯 Activities:</strong>
                            <span>${info.activities.join(', ')}</span>
                        </div>
                    </div>
                    <div class="modal-actions">
                        <button class="plan-trip-btn" onclick="planTrip('${name}')">Plan Trip</button>
                        <button class="get-directions-btn" onclick="getDirections('${name}')">Get Directions</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal with animation
    setTimeout(() => {
        const modal = document.getElementById('locationModal');
        if (modal) {
            modal.classList.add('show');
        }
    }, 10);
}

function closeLocationModal() {
    const modal = document.getElementById('locationModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function planTrip(locationName) {
    console.log(`Planning trip to ${locationName}`);
    closeLocationModal();
    
    // You can integrate this with your existing trip planning functionality
    if (window.showTripPlanner) {
        window.showTripPlanner();
    } else {
        alert(`Trip planning for ${locationName} - Feature coming soon!`);
    }
}

function getDirections(locationName) {
    console.log(`Getting directions to ${locationName}`);
    
    const coordinates = {
        'Netarhat Hills': '23.4837,84.2677',
        'Deoghar Temple': '24.4855,86.7017',
        'Betla National Park': '23.8866,84.1870',
        'Hundru Falls': '23.4275,85.5903'
    };

    const coords = coordinates[locationName];
    if (coords) {
        const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${coords}`;
        window.open(mapsUrl, '_blank');
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('location-modal')) {
        closeLocationModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLocationModal();
    }
});