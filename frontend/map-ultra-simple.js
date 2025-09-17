// Ultra-Simple Map Implementation - Bulletproof Version
console.log('🚀 Ultra-simple map script loading...');

function createBasicMap() {
    console.log('🗺️ Creating basic embedded map...');
    
    const mapContainer = document.getElementById('interactiveMap');
    const loadingEl = document.getElementById('map-loading');
    
    console.log('Map container found:', !!mapContainer);
    console.log('Loading element found:', !!loadingEl);
    
    if (!mapContainer) {
        console.error('❌ Map container not found!');
        return;
    }
    
    // Hide loading
    if (loadingEl) {
        loadingEl.style.display = 'none';
        console.log('✅ Loading hidden');
    }
    
    // Create simple embedded map of Jharkhand
    mapContainer.innerHTML = `
        <div style="position: relative; width: 100%; height: 100%; border-radius: 8px; overflow: hidden;">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1847158.4589369036!2d83.67708!3d23.80039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e104aa5db7dd%3A0x7a6a2bb4e3ad10c7!2sJharkhand!5e0!3m2!1sen!2sin!4v1699123456789!5m2!1sen!2sin"
                width="100%" 
                height="100%" 
                style="border:0;" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade">
            </iframe>
            <div style="position: absolute; top: 10px; left: 10px; background: rgba(255,255,255,0.9); padding: 8px 12px; border-radius: 20px; font-size: 14px; font-weight: bold; color: #333; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                🗺️ Jharkhand Tourism Map
            </div>
        </div>
    `;
    
    console.log('✅ Basic map embedded successfully!');
    return true;
}

function setupLocationButtons() {
    console.log('🔘 Setting up location buttons...');
    
    // Location data with coordinates
    const locations = {
        'netarhat': {
            name: 'Netarhat Hills',
            coords: '23.4678,84.2570',
            query: 'Netarhat+Hills+Jharkhand'
        },
        'deoghar': {
            name: 'Deoghar Temple',
            coords: '24.4844,86.6997',
            query: 'Baba+Baidyanath+Temple+Deoghar'
        },
        'hundru-falls': {
            name: 'Hundru Falls',
            coords: '23.2599,85.5980',
            query: 'Hundru+Falls+Jharkhand'
        },
        'betla': {
            name: 'Betla National Park',
            coords: '23.8167,84.1833',
            query: 'Betla+National+Park+Jharkhand'
        },
        'ranchi': {
            name: 'Ranchi',
            coords: '23.3441,85.3096',
            query: 'Ranchi+Jharkhand'
        }
    };
    
    // Add click handlers to location cards
    const locationCards = document.querySelectorAll('.location-card');
    console.log(`Found ${locationCards.length} location cards`);
    
    locationCards.forEach(card => {
        const locationKey = card.getAttribute('data-location');
        const location = locations[locationKey];
        
        if (location) {
            const button = card.querySelector('.visit-btn') || card;
            
            button.addEventListener('click', (e) => {
                e.preventDefault();
                console.log(`🎯 Opening ${location.name}...`);
                
                // Open Google Maps with location
                const mapsUrl = `https://www.google.com/maps/search/${location.query}/@${location.coords},12z`;
                window.open(mapsUrl, '_blank');
            });
            
            console.log(`✅ Button handler added for ${location.name}`);
        }
    });
}

// Multiple initialization strategies
function initializeMap() {
    console.log('🎬 Starting map initialization...');
    
    try {
        const success = createBasicMap();
        if (success) {
            setupLocationButtons();
            console.log('🎉 Map initialization completed successfully!');
        }
    } catch (error) {
        console.error('❌ Map initialization failed:', error);
    }
}

// Strategy 1: Immediate execution if DOM is ready
if (document.readyState === 'loading') {
    console.log('📄 DOM still loading, waiting for DOMContentLoaded...');
    document.addEventListener('DOMContentLoaded', initializeMap);
} else {
    console.log('📄 DOM already ready, initializing immediately...');
    initializeMap();
}

// Strategy 2: Backup initialization after a delay
setTimeout(() => {
    const mapContainer = document.getElementById('interactiveMap');
    if (mapContainer && !mapContainer.innerHTML.includes('iframe')) {
        console.log('⏰ Backup initialization triggered...');
        initializeMap();
    } else {
        console.log('⏰ Backup check passed - map already loaded');
    }
}, 1000);

// Strategy 3: Emergency fallback
setTimeout(() => {
    const mapContainer = document.getElementById('interactiveMap');
    if (mapContainer && !mapContainer.innerHTML.includes('iframe')) {
        console.log('🚨 Emergency fallback triggered!');
        mapContainer.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-align: center; flex-direction: column; gap: 1rem;">
                <div style="font-size: 3rem;">🗺️</div>
                <div style="font-size: 1.5rem; font-weight: bold;">Jharkhand Tourism Map</div>
                <div style="font-size: 1rem; opacity: 0.9;">Explore the beautiful state of Jharkhand</div>
                <button onclick="window.open('https://www.google.com/maps/place/Jharkhand/', '_blank')" style="padding: 12px 24px; background: rgba(255,255,255,0.2); border: 2px solid white; color: white; border-radius: 25px; cursor: pointer; font-size: 1rem; margin-top: 1rem;">
                    Open in Google Maps
                </button>
            </div>
        `;
        console.log('🆘 Emergency fallback map displayed');
    }
}, 3000);

console.log('📜 Ultra-simple map script loaded and ready!');