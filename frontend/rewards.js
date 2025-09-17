// SIMPLE AND ROBUST BADGE SYSTEM - GUARANTEED TO WORK!
console.log('🎮 Starting Simple Badge System...');

// Badge Data - Simple and Direct
const ALL_BADGES = [
    { id: 'first-explorer', name: 'First Explorer', icon: '🗺️', category: 'adventure', progress: 71 },
    { id: 'eco-warrior', name: 'Eco Warrior', icon: '🌱', category: 'eco', progress: 23 },
    { id: 'culture-enthusiast', name: 'Culture Enthusiast', icon: '🎭', category: 'heritage', progress: 62 },
    { id: 'tribal-historian', name: 'Tribal Historian', icon: '📜', category: 'heritage', progress: 28 },
    { id: 'artisan-supporter', name: 'Artisan Supporter', icon: '🎨', category: 'community', progress: 45 },
    { id: 'festival-enthusiast', name: 'Festival Enthusiast', icon: '🎪', category: 'heritage', progress: 89 },
    { id: 'nature-lover', name: 'Nature Lover', icon: '🌿', category: 'eco', progress: 34 },
    { id: 'wildlife-protector', name: 'Wildlife Protector', icon: '🐅', category: 'eco', progress: 56 },
    { id: 'waterfall-seeker', name: 'Waterfall Seeker', icon: '💧', category: 'adventure', progress: 78 },
    { id: 'mountain-climber', name: 'Mountain Climber', icon: '⛰️', category: 'adventure', progress: 12 },
    { id: 'sunrise-hunter', name: 'Sunrise Hunter', icon: '🌅', category: 'adventure', progress: 91 },
    { id: 'carbon-saver', name: 'Carbon Saver', icon: '♻️', category: 'eco', progress: 67 },
    { id: 'zero-waste-warrior', name: 'Zero Waste Warrior', icon: '🚮', category: 'eco', progress: 30 },
    { id: 'green-transport', name: 'Green Transport', icon: '🚲', category: 'eco', progress: 56 },
    { id: 'community-supporter', name: 'Community Supporter', icon: '🤝', category: 'community', progress: 42 },
    { id: 'local-guide-friend', name: 'Local Guide Friend', icon: '👥', category: 'community', progress: 38 },
    { id: 'story-collector', name: 'Story Collector', icon: '📖', category: 'heritage', progress: 24 },
    { id: 'photo-master', name: 'Photo Master', icon: '📸', category: 'adventure', progress: 28 },
    { id: 'jharkhand-expert', name: 'Jharkhand Expert', icon: '🏆', category: 'special', progress: 9 },
    { id: 'night-owl', name: 'Night Owl', icon: '🦉', category: 'adventure', progress: 22 },
    { id: 'food-explorer', name: 'Food Explorer', icon: '🍽️', category: 'heritage', progress: 55 }
];

// Current filter
let activeFilter = 'all';

// Main function to display badges
function renderBadges() {
    console.log('🎯 Rendering badges...');
    
    const grid = document.querySelector('.badges-grid');
    if (!grid) {
        console.error('❌ Cannot find .badges-grid element');
        return;
    }
    
    // Clear existing content
    grid.innerHTML = '';
    
    // Filter badges
    const badges = activeFilter === 'all' ? ALL_BADGES : ALL_BADGES.filter(b => b.category === activeFilter);
    console.log(`📊 Showing ${badges.length} badges for filter: ${activeFilter}`);
    
    // Create badge elements
    badges.forEach(badge => {
        const badgeElement = document.createElement('div');
        badgeElement.className = `badge-item ${badge.category}`;
        badgeElement.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${badge.progress}%"></div>
                </div>
                <span class="progress-text">${badge.progress}%</span>
            </div>
        `;
        grid.appendChild(badgeElement);
    });
    
    console.log('✅ Badges rendered successfully!');
}

// Setup filter buttons
function setupFilters() {
    console.log('🔧 Setting up filter buttons...');
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active to clicked button
            this.classList.add('active');
            
            // Update filter
            activeFilter = this.dataset.category;
            console.log('🔍 Filter changed to:', activeFilter);
            
            // Re-render badges
            renderBadges();
        });
    });
    
    console.log('✅ Filters setup complete!');
}

// Initialize everything
function initBadgeSystem() {
    console.log('🚀 Initializing Simple Badge System...');
    
    // Wait for DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            console.log('📄 DOM loaded, starting badges...');
            renderBadges();
            setupFilters();
        });
    } else {
        console.log('📄 DOM already ready, starting badges...');
        renderBadges();
        setupFilters();
    }
}

// Start the system
initBadgeSystem();

// Backup initialization
window.addEventListener('load', function() {
    console.log('🔄 Window loaded - backup check...');
    if (!document.querySelector('.badge-item')) {
        console.log('🆘 No badges found, running backup initialization...');
        renderBadges();
        setupFilters();
    }
});

// Force reload function for testing
window.forceRenderBadges = function() {
    console.log('🔥 Force rendering badges...');
    renderBadges();
    setupFilters();
};

console.log('✅ Badge system script loaded!');
