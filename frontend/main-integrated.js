// main.js - Main JavaScript for Jharkhand Eco-Culture Explorer (Backend Integrated)

// Application state
const AppState = {
    userPoints: 0,
    badgesEarned: [],
    currentLanguage: 'en',
    userLocation: null,
    visitedPlaces: [],
    ecoFootprint: 0,
    isLoading: true,
    sites: [],
    trails: [],
    vendors: [],
    homestays: [],
    trips: [],
    achievements: []
};

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
async function initializeApp() {
    console.log('🌿 Initializing Jharkhand Eco-Culture Explorer...');
    
    // Start loading sequence
    initializeLoadingScreen();
    
    // Initialize components after loading
    setTimeout(async () => {
        await initializeBackendData();
        initializeNavigation();
        initializeScrollAnimations();
        initializeQuickCards();
        initializeRewards();
        initializeInteractiveElements();
        initializeLanguageSupport();
        
        // Complete loading after 2 seconds
        setTimeout(() => {
            completeLoading();
        }, 2000);
    }, 100);
}

// Initialize backend data
async function initializeBackendData() {
    try {
        console.log('🔄 Loading data from backend...');
        
        // Load public data (no authentication required)
        const [sites, trails, vendors, homestays, achievements] = await Promise.allSettled([
            window.API.getSites(),
            window.API.getTrails(),
            window.API.getVendors(),
            window.API.getHomestays(),
            window.API.getAchievements()
        ]);

        // Store data in AppState
        AppState.sites = sites.status === 'fulfilled' ? sites.value : [];
        AppState.trails = trails.status === 'fulfilled' ? trails.value : [];
        AppState.vendors = vendors.status === 'fulfilled' ? vendors.value : [];
        AppState.homestays = homestays.status === 'fulfilled' ? homestays.value : [];
        AppState.achievements = achievements.status === 'fulfilled' ? achievements.value : [];

        // Load user-specific data if authenticated
        if (window.Auth.isUserAuthenticated()) {
            await loadUserData();
        }

        console.log('✅ Backend data loaded successfully');
    } catch (error) {
        console.error('❌ Failed to load backend data:', error);
        // Continue with offline mode
    }
}

// Load user-specific data
async function loadUserData() {
    try {
        const [trips, userStats, myAchievements] = await Promise.allSettled([
            window.API.getTrips(),
            window.API.getUserStats(),
            window.API.getMyAchievements()
        ]);

        AppState.trips = trips.status === 'fulfilled' ? trips.value : [];
        
        if (userStats.status === 'fulfilled') {
            AppState.userPoints = userStats.value.eco_points || 0;
            AppState.ecoFootprint = userStats.value.total_distance_km || 0;
        }

        if (myAchievements.status === 'fulfilled') {
            AppState.badgesEarned = myAchievements.value.map(achievement => achievement.achievement_id);
        }

        updateUserPointsDisplay();
    } catch (error) {
        console.error('Failed to load user data:', error);
    }
}

// Navigation functionality
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Handle scroll effects
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for navbar styling
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Auto-hide navbar on scroll down (mobile)
        if (window.innerWidth <= 768) {
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        }
        
        lastScrollTop = scrollTop;
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Mobile menu toggle with enhanced functionality
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.contains('active');
            
            // Toggle menu
            navMenu.classList.toggle('active');
            
            // Toggle hamburger icon
            const icon = navToggle.querySelector('i');
            if (isActive) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                // Enable body scroll
                document.body.style.overflow = '';
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                // Disable body scroll when menu is open
                document.body.style.overflow = 'hidden';
            }
        });
    }
    
    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 991) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 991 && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target) && 
            navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 991) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = '';
            navbar.style.transform = 'translateY(0)';
        }
    });
    
    // Enhanced smooth scrolling for all navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const icon = navToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                    document.body.style.overflow = '';
                }
            }
        });
    });
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && 
            window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Initialize scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.feature-card, .quick-card, .stat-item');
    animateElements.forEach((el, index) => {
        el.classList.add('animate-on-scroll');
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

// Initialize quick access cards with backend data
function initializeQuickCards() {
    const quickCards = document.querySelectorAll('.quick-card');
    
    quickCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            handleCategorySelection(category);
        });
        
        // Add hover sound effect (if audio is enabled)
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Handle category selection with backend data
function handleCategorySelection(category) {
    console.log(`🎯 Selected category: ${category}`);
    
    // Update points for exploration
    updateUserPoints(10);
    
    // Show category-specific content from backend
    showCategoryContent(category);
    
    // Track user interaction
    trackUserInteraction('category_selection', category);
}

// Show category-specific content using backend data
function showCategoryContent(category) {
    let categoryData = {};
    let places = [];

    switch (category) {
        case 'eco':
            // Use backend data if available, otherwise use default
            places = AppState.trails.length > 0 ? 
                AppState.trails.filter(trail => trail.difficulty) : 
                [
                    { name: 'Netarhat Hills' },
                    { name: 'Betla National Park' },
                    { name: 'Palamau Tiger Reserve' },
                    { name: 'Saranda Forest' },
                    { name: 'Hazaribagh Wildlife Sanctuary' }
                ];
            categoryData = {
                title: 'Eco Trails',
                description: 'Discover sustainable forest walks and nature trails',
                places: places.map(trail => trail.name || trail)
            };
            break;
        case 'culture':
            places = AppState.sites.length > 0 ? 
                AppState.sites.filter(site => site.category === 'cultural') : 
                [
                    { name: 'Tribal Museum' },
                    { name: 'Traditional Villages' },
                    { name: 'Cultural Centers' },
                    { name: 'Art Galleries' }
                ];
            categoryData = {
                title: 'Tribal Heritage',
                description: 'Experience rich tribal culture and traditions',
                places: places.map(site => site.name || site)
            };
            break;
        case 'wildlife':
            places = AppState.sites.length > 0 ? 
                AppState.sites.filter(site => site.category === 'wildlife') : 
                [
                    { name: 'Hazaribagh Wildlife Sanctuary' },
                    { name: 'Koderma Wildlife Sanctuary' },
                    { name: 'Palamau Tiger Reserve' }
                ];
            categoryData = {
                title: 'Wildlife Sanctuaries',
                description: 'Explore protected wildlife habitats',
                places: places.map(site => site.name || site)
            };
            break;
        case 'waterfalls':
            places = AppState.sites.length > 0 ? 
                AppState.sites.filter(site => site.category === 'waterfall') : 
                [
                    { name: 'Hundru Falls' },
                    { name: 'Dassam Falls' },
                    { name: 'Jonha Falls' },
                    { name: 'Lodh Falls' }
                ];
            categoryData = {
                title: 'Pristine Waterfalls',
                description: 'Visit breathtaking natural waterfalls',
                places: places.map(site => site.name || site)
            };
            break;
    }
    
    if (categoryData.title) {
        showCategoryModal(categoryData);
    }
}

// Show category modal
function showCategoryModal(categoryData) {
    // Create modal element if it doesn't exist
    let modal = document.getElementById('categoryModal');
    if (!modal) {
        modal = createCategoryModal();
        document.body.appendChild(modal);
    }
    
    // Update modal content
    const modalTitle = modal.querySelector('.modal-title');
    const modalDescription = modal.querySelector('.modal-description');
    const placesList = modal.querySelector('.places-list');
    
    modalTitle.textContent = categoryData.title;
    modalDescription.textContent = categoryData.description;
    
    placesList.innerHTML = '';
    categoryData.places.forEach(place => {
        const placeElement = document.createElement('div');
        placeElement.className = 'place-item';
        placeElement.innerHTML = `
            <i class="fas fa-map-marker-alt"></i>
            <span>${place}</span>
            <button class="btn btn-sm btn-primary" onclick="planTrip('${place}')">Plan Trip</button>
        `;
        placesList.appendChild(placeElement);
    });
    
    // Show modal
    modal.style.display = 'flex';
    modal.classList.add('show');
}

// Create category modal
function createCategoryModal() {
    const modal = document.createElement('div');
    modal.id = 'categoryModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title"></h3>
                <button class="modal-close" onclick="closeCategoryModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p class="modal-description"></p>
                <div class="places-list"></div>
            </div>
        </div>
    `;
    return modal;
}

// Close category modal
function closeCategoryModal() {
    const modal = document.getElementById('categoryModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Plan trip functionality with backend integration
async function planTrip(place) {
    console.log(`🗺️ Planning trip to: ${place}`);
    updateUserPoints(25);
    
    // Show trip planning interface
    showTripPlanner(place);
    
    // Track trip planning
    trackUserInteraction('trip_planning', place);
}

// Show trip planner
function showTripPlanner(destination) {
    // Close category modal first
    closeCategoryModal();
    
    // Create or update trip planner
    let planner = document.getElementById('tripPlanner');
    if (!planner) {
        planner = createTripPlanner();
        document.body.appendChild(planner);
    }
    
    // Update destination
    planner.querySelector('.destination-name').textContent = destination;
    
    // Show planner
    planner.style.display = 'flex';
    planner.classList.add('show');
}

// Create trip planner
function createTripPlanner() {
    const planner = document.createElement('div');
    planner.id = 'tripPlanner';
    planner.className = 'modal trip-planner';
    planner.innerHTML = `
        <div class="modal-content large">
            <div class="modal-header">
                <h3>Plan Your Eco Trip</h3>
                <span class="destination-name"></span>
                <button class="modal-close" onclick="closeTripPlanner()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="trip-options">
                    <div class="option-group">
                        <h4><i class="fas fa-calendar"></i> Travel Date</h4>
                        <input type="date" id="travelDate" class="form-input">
                    </div>
                    <div class="option-group">
                        <h4><i class="fas fa-users"></i> Group Size</h4>
                        <select id="groupSize" class="form-input">
                            <option value="1">Solo Traveler</option>
                            <option value="2">Couple</option>
                            <option value="3-5">Small Group (3-5)</option>
                            <option value="6+">Large Group (6+)</option>
                        </select>
                    </div>
                    <div class="option-group">
                        <h4><i class="fas fa-car"></i> Transport</h4>
                        <div class="transport-options">
                            <label class="transport-option eco">
                                <input type="radio" name="transport" value="bus">
                                <span><i class="fas fa-bus"></i> Eco Bus</span>
                                <small>Low carbon footprint</small>
                            </label>
                            <label class="transport-option">
                                <input type="radio" name="transport" value="train">
                                <span><i class="fas fa-train"></i> Train</span>
                                <small>Eco-friendly option</small>
                            </label>
                            <label class="transport-option">
                                <input type="radio" name="transport" value="car">
                                <span><i class="fas fa-car"></i> Shared Car</span>
                                <small>Moderate impact</small>
                            </label>
                        </div>
                    </div>
                    <div class="option-group">
                        <h4><i class="fas fa-home"></i> Accommodation</h4>
                        <div class="accommodation-options">
                            <label class="accommodation-option recommended">
                                <input type="radio" name="accommodation" value="homestay">
                                <span><i class="fas fa-home-heart"></i> Tribal Homestay</span>
                                <small>Support local community</small>
                            </label>
                            <label class="accommodation-option eco">
                                <input type="radio" name="accommodation" value="eco-lodge">
                                <span><i class="fas fa-tree"></i> Eco Lodge</span>
                                <small>Sustainable accommodation</small>
                            </label>
                        </div>
                    </div>
                </div>
                <div class="trip-summary">
                    <h4>Trip Summary</h4>
                    <div class="summary-content">
                        <div class="carbon-footprint">
                            <i class="fas fa-leaf"></i>
                            <span>Carbon Footprint: <strong id="carbonFootprint">0 kg CO₂</strong></span>
                        </div>
                        <div class="eco-points">
                            <i class="fas fa-coins"></i>
                            <span>Eco Points: <strong id="tripPoints">0</strong></span>
                        </div>
                    </div>
                    <button class="btn btn-primary full-width" onclick="confirmTrip()">
                        <i class="fas fa-check"></i> Confirm Eco Trip
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add event listeners for real-time updates
    setTimeout(() => {
        addTripPlannerListeners();
    }, 100);
    
    return planner;
}

// Add trip planner event listeners
function addTripPlannerListeners() {
    const transportOptions = document.querySelectorAll('input[name="transport"]');
    const accommodationOptions = document.querySelectorAll('input[name="accommodation"]');
    
    [...transportOptions, ...accommodationOptions].forEach(option => {
        option.addEventListener('change', updateTripSummary);
    });
}

// Update trip summary
function updateTripSummary() {
    const transport = document.querySelector('input[name="transport"]:checked')?.value;
    const accommodation = document.querySelector('input[name="accommodation"]:checked')?.value;
    
    let carbonFootprint = 0;
    let ecoPoints = 0;
    
    // Calculate carbon footprint
    const carbonValues = {
        bus: 2.5,
        train: 1.8,
        car: 4.2
    };
    
    if (transport) {
        carbonFootprint = carbonValues[transport] || 0;
    }
    
    // Calculate eco points
    const pointValues = {
        bus: 50,
        train: 60,
        car: 30,
        homestay: 100,
        'eco-lodge': 80
    };
    
    ecoPoints += pointValues[transport] || 0;
    ecoPoints += pointValues[accommodation] || 0;
    
    // Update display
    document.getElementById('carbonFootprint').textContent = `${carbonFootprint} kg CO₂`;
    document.getElementById('tripPoints').textContent = ecoPoints;
    
    // Add visual feedback for eco-friendly choices
    updateEcoFeedback(transport, accommodation);
}

// Update eco feedback
function updateEcoFeedback(transport, accommodation) {
    const ecoChoices = ['bus', 'train', 'homestay', 'eco-lodge'];
    const summary = document.querySelector('.trip-summary');
    
    if (ecoChoices.includes(transport) || ecoChoices.includes(accommodation)) {
        summary.classList.add('eco-friendly');
    } else {
        summary.classList.remove('eco-friendly');
    }
}

// Close trip planner
function closeTripPlanner() {
    const planner = document.getElementById('tripPlanner');
    if (planner) {
        planner.classList.remove('show');
        setTimeout(() => {
            planner.style.display = 'none';
        }, 300);
    }
}

// Confirm trip with backend integration
async function confirmTrip() {
    const transport = document.querySelector('input[name="transport"]:checked')?.value;
    const accommodation = document.querySelector('input[name="accommodation"]:checked')?.value;
    const travelDate = document.getElementById('travelDate').value;
    const groupSize = document.getElementById('groupSize').value;
    const destination = document.querySelector('.destination-name').textContent;
    
    if (!transport || !accommodation || !travelDate) {
        showNotification('Please complete all trip details', 'warning');
        return;
    }
    
    // Calculate final points
    const tripPoints = parseInt(document.getElementById('tripPoints').textContent);
    
    try {
        // Create trip in backend if user is authenticated
        if (window.Auth.isUserAuthenticated()) {
            const tripData = {
                name: `Trip to ${destination}`,
                description: `Eco-friendly trip to ${destination}`,
                start_date: travelDate,
                end_date: travelDate, // Same day trip
                status: 'planned',
                distance: 0, // Will be calculated based on destination
                duration: 480 // 8 hours default
            };
            
            await window.API.createTrip(tripData);
        }
        
        updateUserPoints(tripPoints);
        
        // Award badges if applicable
        checkForBadges();
        
        // Show confirmation
        showNotification(`Trip confirmed! You earned ${tripPoints} eco points!`, 'success');
        
        // Close planner
        closeTripPlanner();
        
        // Track completed trip planning
        trackUserInteraction('trip_confirmed', {
            transport,
            accommodation,
            travelDate,
            groupSize,
            points: tripPoints
        });
    } catch (error) {
        console.error('Failed to save trip:', error);
        showNotification('Trip saved locally. Login to sync with server.', 'info');
    }
}

// Initialize rewards system with backend integration
function initializeRewards() {
    loadUserProgress();
    setupBadges();
    updateRewardsDisplay();
}

// Load user progress (from localStorage or API)
function loadUserProgress() {
    const savedProgress = localStorage.getItem('jharkhandExplorerProgress');
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        AppState.userPoints = progress.userPoints || 0;
        AppState.badgesEarned = progress.badgesEarned || [];
        AppState.visitedPlaces = progress.visitedPlaces || [];
        AppState.ecoFootprint = progress.ecoFootprint || 0;
    }
}

// Save user progress
function saveUserProgress() {
    const progress = {
        userPoints: AppState.userPoints,
        badgesEarned: AppState.badgesEarned,
        visitedPlaces: AppState.visitedPlaces,
        ecoFootprint: AppState.ecoFootprint,
        lastUpdated: Date.now()
    };
    localStorage.setItem('jharkhandExplorerProgress', JSON.stringify(progress));
}

// Update user points
function updateUserPoints(points) {
    AppState.userPoints += points;
    
    // Update display
    updateUserPointsDisplay();
    
    // Save progress
    saveUserProgress();
    
    // Show points animation
    animatePointsIncrease(points);
}

// Update user points display
function updateUserPointsDisplay() {
    const pointsElements = document.querySelectorAll('#userPoints, #ecoPoints');
    pointsElements.forEach(element => {
        element.textContent = AppState.userPoints;
    });
}

// Animate points increase
function animatePointsIncrease(points) {
    const pointsElement = document.getElementById('userPoints');
    if (pointsElement) {
        const notification = document.createElement('div');
        notification.className = 'points-notification';
        notification.textContent = `+${points}`;
        notification.style.cssText = `
            position: absolute;
            top: -30px;
            right: 0;
            background: #4CAF50;
            color: white;
            padding: 5px 10px;
            border-radius: 15px;
            font-size: 12px;
            font-weight: bold;
            animation: pointsFloat 2s ease-out forwards;
            z-index: 1000;
        `;
        
        pointsElement.style.position = 'relative';
        pointsElement.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    }
}

// Setup badges system with backend data
function setupBadges() {
    // Use backend achievements if available, otherwise use default
    const badges = AppState.achievements.length > 0 ? 
        AppState.achievements.map(achievement => ({
            id: achievement.id,
            name: achievement.name,
            icon: '🏆',
            requirement: 'points',
            value: achievement.points
        })) : [
            { id: 'first-explorer', name: 'First Explorer', icon: '🗺️', requirement: 'points', value: 50 },
            { id: 'eco-warrior', name: 'Eco Warrior', icon: '🌱', requirement: 'points', value: 200 },
            { id: 'culture-enthusiast', name: 'Culture Enthusiast', icon: '🎭', requirement: 'category', value: 'culture' },
            { id: 'nature-lover', name: 'Nature Lover', icon: '🌿', requirement: 'category', value: 'eco' },
            { id: 'wildlife-protector', name: 'Wildlife Protector', icon: '🐅', requirement: 'category', value: 'wildlife' },
            { id: 'waterfall-seeker', name: 'Waterfall Seeker', icon: '💧', requirement: 'category', value: 'waterfalls' },
            { id: 'community-supporter', name: 'Community Supporter', icon: '🤝', requirement: 'homestay', value: 1 },
            { id: 'carbon-saver', name: 'Carbon Saver', icon: '♻️', requirement: 'carbon', value: 50 }
        ];
    
    AppState.availableBadges = badges;
    displayBadges();
}

// Display badges
function displayBadges() {
    const badgesGrid = document.querySelector('.badges-grid');
    if (!badgesGrid) return;
    
    badgesGrid.innerHTML = '';
    AppState.availableBadges.forEach(badge => {
        const isEarned = AppState.badgesEarned.includes(badge.id);
        const badgeElement = document.createElement('div');
        badgeElement.className = `badge-item ${isEarned ? 'earned' : ''}`;
        badgeElement.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-name">${badge.name}</div>
        `;
        
        if (isEarned) {
            badgeElement.addEventListener('click', () => {
                showBadgeDetails(badge);
            });
        }
        
        badgesGrid.appendChild(badgeElement);
    });
}

// Check for new badges
function checkForBadges() {
    AppState.availableBadges.forEach(badge => {
        if (AppState.badgesEarned.includes(badge.id)) return;
        
        let earned = false;
        
        switch (badge.requirement) {
            case 'points':
                earned = AppState.userPoints >= badge.value;
                break;
            case 'category':
                // Check if user explored this category (simplified)
                earned = true; // Would check actual category exploration
                break;
            case 'homestay':
                // Check if user booked homestay
                earned = true; // Would check actual booking
                break;
            case 'carbon':
                earned = AppState.ecoFootprint >= badge.value;
                break;
        }
        
        if (earned) {
            awardBadge(badge);
        }
    });
}

// Award badge
async function awardBadge(badge) {
    AppState.badgesEarned.push(badge.id);
    updateBadgesDisplay();
    showBadgeNotification(badge);
    saveUserProgress();
    
    // Try to claim achievement in backend if user is authenticated
    if (window.Auth.isUserAuthenticated()) {
        try {
            await window.API.claimAchievement(badge.id);
        } catch (error) {
            console.error('Failed to claim achievement:', error);
        }
    }
}

// Show badge notification
function showBadgeNotification(badge) {
    const notification = document.createElement('div');
    notification.className = 'badge-notification';
    notification.innerHTML = `
        <div class="badge-notification-content">
            <div class="badge-notification-icon">${badge.icon}</div>
            <div class="badge-notification-text">
                <h4>Badge Earned!</h4>
                <p>${badge.name}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Update rewards display
function updateRewardsDisplay() {
    document.getElementById('badgesEarned').textContent = AppState.badgesEarned.length;
    document.getElementById('carbonSaved').textContent = AppState.ecoFootprint;
    displayBadges();
}

// Update badges display
function updateBadgesDisplay() {
    document.getElementById('badgesEarned').textContent = AppState.badgesEarned.length;
    displayBadges();
}

// Initialize interactive elements
function initializeInteractiveElements() {
    // Hero buttons
    const startExploringBtn = document.getElementById('startExploring');
    const watchVideoBtn = document.getElementById('watchVideo');
    
    if (startExploringBtn) {
        startExploringBtn.addEventListener('click', () => {
            document.getElementById('explore').scrollIntoView({ behavior: 'smooth' });
            updateUserPoints(5);
        });
    }
    
    if (watchVideoBtn) {
        watchVideoBtn.addEventListener('click', () => {
            showVideoModal();
        });
    }
    
    // Language switcher
    const langSwitcher = document.getElementById('langSwitcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('click', toggleLanguage);
    }
    
    // Map controls
    const mapBtns = document.querySelectorAll('.map-btn');
    mapBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            mapBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterMapContent(btn.dataset.filter);
        });
    });

    // Add authentication buttons
    addAuthenticationButtons();
}

// Add authentication buttons
function addAuthenticationButtons() {
    const navActions = document.querySelector('.nav-actions');
    if (navActions && !document.getElementById('authButtons')) {
        const authButtons = document.createElement('div');
        authButtons.id = 'authButtons';
        authButtons.className = 'auth-buttons';
        
        if (window.Auth.isUserAuthenticated()) {
            authButtons.innerHTML = `
                <button class="btn btn-outline" id="logoutBtn">
                    <i class="fas fa-sign-out-alt"></i>
                    Logout
                </button>
            `;
        } else {
            authButtons.innerHTML = `
                <button class="btn btn-outline" id="loginBtn">
                    <i class="fas fa-sign-in-alt"></i>
                    Login
                </button>
                <button class="btn btn-primary" id="registerBtn">
                    <i class="fas fa-user-plus"></i>
                    Register
                </button>
            `;
        }
        
        navActions.appendChild(authButtons);
        
        // Add event listeners
        const loginBtn = document.getElementById('loginBtn');
        const registerBtn = document.getElementById('registerBtn');
        const logoutBtn = document.getElementById('logoutBtn');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', () => window.Auth.showLoginModal());
        }
        if (registerBtn) {
            registerBtn.addEventListener('click', () => window.Auth.showRegisterModal());
        }
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                window.Auth.logout();
                showNotification('Logged out successfully', 'info');
                // Refresh auth buttons
                addAuthenticationButtons();
            });
        }
    }
}

// Show video modal (Local MP4)
function showVideoModal() {
    // Remove any existing video modal
    document.querySelectorAll('.modal.video-modal').forEach(modal => modal.remove());

    // Create fullscreen overlay modal
    const modal = document.createElement('div');
    modal.className = 'modal video-modal';
    modal.style.display = 'flex';
    modal.style.position = 'fixed';
    modal.style.top = 0;
    modal.style.left = 0;
    modal.style.width = '100vw';
    modal.style.height = '100vh';
    modal.style.justifyContent = 'center';
    modal.style.alignItems = 'center';
    modal.style.background = 'rgba(0,0,0,0.95)';
    modal.style.zIndex = 9999;

    modal.innerHTML = `
        <div class="modal-content" style="background:none; box-shadow:none; width:100vw; height:100vh; display:flex; justify-content:center; align-items:center; position:relative;">
            <button class="modal-close" style="position:absolute; top:30px; right:40px; background:rgba(0,0,0,0.6); color:white; font-size:2rem; border:none; border-radius:50%; z-index:100;" onclick="document.body.removeChild(this.closest('.modal'))">
                <i class="fas fa-times"></i>
            </button>
            <video
                src="jk.mp4"
                controls
                autoplay
                style="border-radius:16px; box-shadow:0 8px 32px rgba(0,0,0,0.35); width:80vw; height:80vh; background:#000;"
            >
                Your browser does not support the video tag.
            </video>
        </div>
    `;
    document.body.appendChild(modal);

    setTimeout(() => modal.classList.add('show'), 100);
}

// Filter map content
function filterMapContent(filter) {
    console.log(`🗺️ Filtering map by: ${filter}`);
    // This would integrate with actual map API
    updateUserPoints(5);
}

function toggleLanguage() {
    const langs = ['en', 'hi', 'bho']; // All lowercase!
    const currentIndex = langs.indexOf(AppState.currentLanguage);
    const nextIndex = (currentIndex + 1) % langs.length;
    const nextLang = langs[nextIndex];

    AppState.currentLanguage = nextLang;
    window.LanguageSupport.setLanguage(nextLang); // This updates the UI!
    console.log(`🌐 Language switched to: ${nextLang}`);
}

// Track user interactions
function trackUserInteraction(action, data) {
    const interaction = {
        timestamp: Date.now(),
        action: action,
        data: data,
        userAgent: navigator.userAgent
    };
    
    console.log('📊 User Interaction:', interaction);
    
    // Here you would send to analytics service
    // Analytics.track(interaction);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Complete loading
function completeLoading() {
    AppState.isLoading = false;
    const loadingScreen = document.getElementById('loadingScreen');
    const mainApp = document.getElementById('mainApp');
    
    if (loadingScreen && mainApp) {
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            mainApp.style.display = 'block';
        }, 500);
    }
    
    console.log('✅ Jharkhand Eco-Culture Explorer loaded successfully!');
}
