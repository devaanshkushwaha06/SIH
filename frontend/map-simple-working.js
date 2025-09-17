// Simple Map Implementation - Guaranteed to Work
console.log('🚀 Simple map script loading...');

function initSimpleMap() {
    console.log('🗺️ Initializing simple map...');
    console.log('DOM ready state:', document.readyState);
    
    const mapContainer = document.getElementById('interactiveMap');
    const loadingEl = document.getElementById('map-loading');
    
    console.log('Map container found:', !!mapContainer);
    console.log('Loading element found:', !!loadingEl);
    
    if (loadingEl) {
        loadingEl.style.display = 'none';
        console.log('✅ Loading hidden');
    }
    
    if (mapContainer) {
        mapContainer.innerHTML = `
            <div style="position: relative; width: 100%; height: 100%;">
                <iframe 
                    width="100%" 
                    height="100%" 
                    frameborder="0" 
                    style="border:0; border-radius: 12px 12px 0 0;" 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1897352.1853098263!2d83.32674631640625!3d23.610200000000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e104aa5db7dd%3A0xdc09d49d6899f43e!2sJharkhand!5e0!3m2!1sen!2sin!4v1694432346015!5m2!1sen!2sin"
                    allowfullscreen="" 
                    loading="lazy">
                </iframe>
                
                <!-- Simple overlay with location info -->
                <div style="position: absolute; top: 10px; right: 10px; background: rgba(255,255,255,0.95); padding: 15px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.2); max-width: 200px; z-index: 10;">
                    <h4 style="margin: 0 0 10px 0; font-size: 0.9rem; color: #333;">📍 Featured Locations</h4>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <button onclick="openLocation('Netarhat Hills')" style="display: flex; align-items: center; gap: 8px; padding: 8px; background: #e8f5e8; border: none; border-radius: 6px; cursor: pointer; transition: all 0.3s ease;">
                            <span>🏔️</span>
                            <span style="font-size: 0.75rem; font-weight: 500;">Netarhat Hills</span>
                        </button>
                        <button onclick="openLocation('Deoghar Temple')" style="display: flex; align-items: center; gap: 8px; padding: 8px; background: #fff3e0; border: none; border-radius: 6px; cursor: pointer; transition: all 0.3s ease;">
                            <span>🛕</span>
                            <span style="font-size: 0.75rem; font-weight: 500;">Deoghar Temple</span>
                        </button>
                        <button onclick="openLocation('Betla National Park')" style="display: flex; align-items: center; gap: 8px; padding: 8px; background: #efebe9; border: none; border-radius: 6px; cursor: pointer; transition: all 0.3s ease;">
                            <span>🐅</span>
                            <span style="font-size: 0.75rem; font-weight: 500;">Betla Park</span>
                        </button>
                        <button onclick="openLocation('Hundru Falls')" style="display: flex; align-items: center; gap: 8px; padding: 8px; background: #e3f2fd; border: none; border-radius: 6px; cursor: pointer; transition: all 0.3s ease;">
                            <span>💧</span>
                            <span style="font-size: 0.75rem; font-weight: 500;">Hundru Falls</span>
                        </button>
                    </div>
                </div>
                
                <!-- Simple instructions -->
                <div style="position: absolute; bottom: 10px; left: 10px; right: 10px; background: rgba(0,0,0,0.8); color: white; padding: 8px 12px; border-radius: 6px; text-align: center; font-size: 0.8rem; z-index: 10;">
                    💡 Use map controls to zoom/pan • Click buttons above for directions
                </div>
            </div>
        `;
        
        console.log('✅ Simple map loaded successfully');
        setupLocationCards();
    } else {
        console.error('❌ Map container not found');
    }
}

function openLocation(locationName) {
    console.log('📍 Opening location:', locationName);
    const query = encodeURIComponent(locationName + ', Jharkhand, India');
    const url = `https://www.google.com/maps/dir/?api=1&destination=${query}`;
    window.open(url, '_blank');
}

function setupLocationCards() {
    console.log('🔧 Setting up location card interactions...');
    
    // Handle location card clicks
    document.querySelectorAll('.location-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('visit-btn')) {
                return;
            }
            
            const locationName = card.querySelector('h4').textContent;
            showLocationAlert(locationName);
        });
    });

    // Handle Visit button clicks
    document.querySelectorAll('.visit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = e.target.closest('.location-card');
            if (card) {
                const locationName = card.querySelector('h4').textContent;
                showLocationAlert(locationName);
                // Scroll to map
                document.getElementById('interactiveMap').scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }
        });
    });
}

function showLocationAlert(locationName) {
    const locationInfo = {
        'Netarhat Hills': '🏔️ Queen of Chotanagpur - Famous for sunrise and sunset views. Best time: October to March.',
        'Deoghar Temple': '🛕 Sacred Baidyanath Jyotirlinga - Major pilgrimage site. Open: 4:00 AM - 9:00 PM.',
        'Betla National Park': '🐅 Wildlife sanctuary with tigers and elephants. Open: 6:00 AM - 6:00 PM.',
        'Hundru Falls': '💧 Spectacular 98-meter waterfall. Best time: July to October.'
    };
    
    const info = locationInfo[locationName] || `📍 ${locationName} - Beautiful destination in Jharkhand`;
    
    if (confirm(`${info}\n\nWould you like to get directions?`)) {
        openLocation(locationName);
    }
}

// Multiple initialization attempts to ensure it works
console.log('🔄 Setting up initialization...');

// Immediate check
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSimpleMap);
} else {
    initSimpleMap();
}

// Backup initialization after 1 second
setTimeout(() => {
    const mapContainer = document.getElementById('interactiveMap');
    if (mapContainer && mapContainer.innerHTML.trim() === '') {
        console.log('🔄 Backup initialization triggered');
        initSimpleMap();
    }
}, 1000);

// Emergency fallback after 3 seconds
setTimeout(() => {
    const mapContainer = document.getElementById('interactiveMap');
    if (mapContainer && !mapContainer.querySelector('iframe')) {
        console.log('🚨 Emergency fallback triggered');
        initSimpleMap();
    }
}, 3000);