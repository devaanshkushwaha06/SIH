// Final Enhanced Map - Production Ready
console.log('🚀 Production map script loading...');

function createProductionMap() {
    console.log('🗺️ Creating production map...');
    
    const mapContainer = document.getElementById('interactiveMap');
    const loadingEl = document.getElementById('map-loading');
    
    if (!mapContainer) {
        console.error('❌ Map container not found!');
        return false;
    }
    
    // Hide loading
    if (loadingEl) {
        loadingEl.style.display = 'none';
    }
    
    // Create enhanced embedded map with custom styling
    mapContainer.innerHTML = `
        <div style="position: relative; width: 100%; height: 100%; border-radius: 12px; overflow: hidden; box-shadow: 0 12px 40px rgba(15, 76, 58, 0.15); border: 2px solid rgba(45, 134, 89, 0.1);">
            <!-- Google Maps Embed -->
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1847158.4589369036!2d83.67708!3d23.80039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e104aa5db7dd%3A0x7a6a2bb4e3ad10c7!2sJharkhand!5e0!3m2!1sen!2sin!4v1699123456789!5m2!1sen!2sin"
                width="100%" 
                height="100%" 
                style="border:0; filter: saturate(1.1) contrast(1.05);" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
            </iframe>
            
            <!-- Custom Header Overlay -->
            <div style="position: absolute; top: 0; left: 0; right: 0; background: linear-gradient(135deg, rgba(15, 76, 58, 0.95) 0%, rgba(45, 134, 89, 0.95) 50%, rgba(76, 175, 80, 0.9) 100%); color: white; padding: 15px 20px; z-index: 1000; backdrop-filter: blur(10px);">
                <div style="display: flex; align-items: center; justify-content: space-between;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span style="font-size: 1.5rem;">🗺️</span>
                        <div>
                            <h3 style="margin: 0; font-size: 1.2rem; font-weight: 600; color: white;">Jharkhand Tourism Map</h3>
                            <p style="margin: 0; font-size: 0.9rem; opacity: 0.9; color: #FFB74D;">Explore magnificent destinations</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <button onmouseover="this.style.background='rgba(255, 183, 77, 0.3)'; this.style.transform='scale(1.05)'" onmouseout="this.style.background='rgba(255, 183, 77, 0.2)'; this.style.transform='scale(1)'" onclick="toggleMapFullscreen()" style="background: rgba(255, 183, 77, 0.2); border: 1px solid rgba(255, 183, 77, 0.3); color: #FFB74D; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 0.85rem; transition: all 0.3s ease;">
                            🔍 Fullscreen
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Location Quick Access Panel -->
            <div style="position: absolute; bottom: 15px; left: 15px; right: 15px; background: rgba(255,255,255,0.95); backdrop-filter: blur(10px); border-radius: 12px; padding: 18px; z-index: 1000; box-shadow: 0 8px 32px rgba(15, 76, 58, 0.15); border: 1px solid rgba(45, 134, 89, 0.1);">
                <h4 style="margin: 0 0 12px 0; font-size: 1rem; color: #0F4C3A; font-weight: 600;">🎯 Quick Access Destinations</h4>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 15px rgba(45, 134, 89, 0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(45, 134, 89, 0.3)'" onclick="openLocation('netarhat')" style="background: linear-gradient(135deg, #2D8659, #4CAF50); color: white; border: none; padding: 8px 14px; border-radius: 20px; cursor: pointer; font-size: 0.85rem; display: flex; align-items: center; gap: 5px; transition: all 0.3s ease; box-shadow: 0 2px 8px rgba(45, 134, 89, 0.3);">
                        🌿 Netarhat Hills
                    </button>
                    <button onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 15px rgba(255, 183, 77, 0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(255, 183, 77, 0.3)'" onclick="openLocation('deoghar')" style="background: linear-gradient(135deg, #FFB74D, #FF7043); color: #1B4332; border: none; padding: 8px 14px; border-radius: 20px; cursor: pointer; font-size: 0.85rem; display: flex; align-items: center; gap: 5px; transition: all 0.3s ease; box-shadow: 0 2px 8px rgba(255, 183, 77, 0.3); font-weight: 500;">
                        🏛️ Deoghar Temple
                    </button>
                    <button onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 15px rgba(76, 175, 80, 0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(76, 175, 80, 0.3)'" onclick="openLocation('hundru-falls')" style="background: linear-gradient(135deg, #4CAF50, #2D8659); color: white; border: none; padding: 8px 14px; border-radius: 20px; cursor: pointer; font-size: 0.85rem; display: flex; align-items: center; gap: 5px; transition: all 0.3s ease; box-shadow: 0 2px 8px rgba(76, 175, 80, 0.3);">
                        💧 Hundru Falls
                    </button>
                    <button onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 15px rgba(141, 110, 99, 0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(141, 110, 99, 0.3)'" onclick="openLocation('betla')" style="background: linear-gradient(135deg, #8D6E63, #5D4037); color: white; border: none; padding: 8px 14px; border-radius: 20px; cursor: pointer; font-size: 0.85rem; display: flex; align-items: center; gap: 5px; transition: all 0.3s ease; box-shadow: 0 2px 8px rgba(141, 110, 99, 0.3);">
                        🐘 Betla Park
                    </button>
                    <button onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 15px rgba(229, 57, 53, 0.4)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(229, 57, 53, 0.3)'" onclick="openLocation('ranchi')" style="background: linear-gradient(135deg, #E53935, #C62828); color: white; border: none; padding: 8px 14px; border-radius: 20px; cursor: pointer; font-size: 0.85rem; display: flex; align-items: center; gap: 5px; transition: all 0.3s ease; box-shadow: 0 2px 8px rgba(229, 57, 53, 0.3);">
                        🏙️ Ranchi
                    </button>
                </div>
            </div>
        </div>
    `;
    
    console.log('✅ Production map created successfully!');
    return true;
}

// Location data
const locations = {
    'netarhat': {
        name: 'Netarhat Hills',
        coords: '23.4678,84.2570',
        query: 'Netarhat+Hills+Jharkhand',
        description: 'Queen of Chotanagpur - Famous hill station'
    },
    'deoghar': {
        name: 'Deoghar Temple',
        coords: '24.4844,86.6997',
        query: 'Baba+Baidyanath+Temple+Deoghar',
        description: 'Sacred Jyotirlinga temple complex'
    },
    'hundru-falls': {
        name: 'Hundru Falls',
        coords: '23.2599,85.5980',
        query: 'Hundru+Falls+Jharkhand',
        description: '320ft spectacular waterfall'
    },
    'betla': {
        name: 'Betla National Park',
        coords: '23.8167,84.1833',
        query: 'Betla+National+Park+Jharkhand',
        description: 'Wildlife sanctuary with tigers and elephants'
    },
    'ranchi': {
        name: 'Ranchi',
        coords: '23.3441,85.3096',
        query: 'Ranchi+Jharkhand',
        description: 'Capital city and cultural hub'
    }
};

// Global functions for map interaction
window.openLocation = function(locationKey) {
    const location = locations[locationKey];
    if (location) {
        console.log(`🎯 Opening ${location.name}...`);
        const mapsUrl = `https://www.google.com/maps/search/${location.query}/@${location.coords},14z`;
        window.open(mapsUrl, '_blank');
        
        // Show notification
        showNotification(`Opening ${location.name} in Google Maps`);
    }
};

window.toggleMapFullscreen = function() {
    console.log('🔍 Toggling fullscreen mode...');
    const mapContainer = document.getElementById('interactiveMap');
    if (mapContainer) {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            mapContainer.requestFullscreen().catch(err => {
                console.log('Fullscreen not supported, opening in new tab instead');
                window.open('https://www.google.com/maps/place/Jharkhand/', '_blank');
            });
        }
    }
};

function showNotification(message) {
    // Create notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #2D8659, #4CAF50);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 6px 20px rgba(45, 134, 89, 0.3);
        z-index: 10000;
        font-size: 0.9rem;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        border: 1px solid rgba(76, 175, 80, 0.2);
        backdrop-filter: blur(10px);
    `;
    notification.textContent = `✅ ${message}`;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function setupLocationCards() {
    console.log('🔘 Setting up location cards...');
    
    const locationCards = document.querySelectorAll('.location-card');
    console.log(`Found ${locationCards.length} location cards`);
    
    locationCards.forEach(card => {
        const locationKey = card.getAttribute('data-location');
        const location = locations[locationKey];
        
        if (location) {
            const button = card.querySelector('.visit-btn') || card;
            
            button.addEventListener('click', (e) => {
                e.preventDefault();
                openLocation(locationKey);
            });
            
            // Add hover effects
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-3px)';
                card.style.boxShadow = '0 10px 30px rgba(45, 134, 89, 0.2)';
                card.style.borderColor = '#4CAF50';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                card.style.borderColor = 'transparent';
            });
            
            console.log(`✅ Enhanced handler added for ${location.name}`);
        }
    });
}

// Initialize everything
function initializeProductionMap() {
    console.log('🎬 Starting production map initialization...');
    
    try {
        const success = createProductionMap();
        if (success) {
            setupLocationCards();
            console.log('🎉 Production map initialization completed!');
            
            // Show welcome notification
            setTimeout(() => {
                showNotification('Interactive map loaded successfully!');
            }, 1000);
        }
    } catch (error) {
        console.error('❌ Production map initialization failed:', error);
    }
}

// Multiple initialization strategies
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeProductionMap);
} else {
    initializeProductionMap();
}

// Backup initialization
setTimeout(() => {
    const mapContainer = document.getElementById('interactiveMap');
    if (mapContainer && !mapContainer.innerHTML.includes('iframe')) {
        console.log('⏰ Backup initialization triggered...');
        initializeProductionMap();
    }
}, 1500);

console.log('📜 Production map script loaded and ready!');