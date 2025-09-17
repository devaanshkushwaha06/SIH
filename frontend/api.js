// API Service for Jharkhand Eco-Culture Explorer
// Handles all communication with the backend API

class APIService {
    constructor() {
        // Try different localhost configurations
        this.baseURL = this.detectBackendURL();
        this.token = localStorage.getItem('authToken');
    }

    // Detect the correct backend URL
    detectBackendURL() {
        const possibleURLs = [
            'http://localhost:8000',
            'http://127.0.0.1:8000',
            'http://0.0.0.0:8000'
        ];
        
        // For now, return the first one, but this could be enhanced to test connectivity
        return possibleURLs[0];
    }

    // Set authentication token
    setToken(token) {
        this.token = token;
        localStorage.setItem('authToken', token);
    }

    // Clear authentication token
    clearToken() {
        this.token = null;
        localStorage.removeItem('authToken');
    }

    // Get headers for API requests
    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
        };
        
        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }
        
        return headers;
    }

    // Generic API request method
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: this.getHeaders(),
            ...options
        };

        try {
            console.log(`🌐 Making API request to: ${url}`);
            const response = await fetch(url, config);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.detail || `HTTP ${response.status}: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Request failed:', error);
            
            // If it's a network error, try offline mode
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                console.warn('🔄 Backend unavailable, switching to offline mode');
                return this.getOfflineData(endpoint);
            }
            
            throw error;
        }
    }

    // Get offline data when backend is unavailable
    getOfflineData(endpoint) {
        console.log(`📱 Serving offline data for: ${endpoint}`);
        
        // Return mock data for different endpoints
        switch (endpoint) {
            case '/sites/':
                return Promise.resolve([
                    { id: 1, name: 'Tribal Museum', category: 'cultural', description: 'Rich tribal heritage' },
                    { id: 2, name: 'Hundru Falls', category: 'waterfall', description: 'Beautiful waterfall' },
                    { id: 3, name: 'Betla National Park', category: 'wildlife', description: 'Wildlife sanctuary' }
                ]);
            case '/trails/':
                return Promise.resolve([
                    { id: 1, name: 'Netarhat Hills Trail', difficulty: 'easy', description: 'Scenic hill station' },
                    { id: 2, name: 'Saranda Forest Walk', difficulty: 'medium', description: 'Forest exploration' }
                ]);
            case '/homestays/':
                return Promise.resolve([
                    { id: 1, name: 'Tribal Homestay', location: 'Ranchi', description: 'Authentic experience' }
                ]);
            case '/vendors/':
                return Promise.resolve([
                    { id: 1, name: 'Eco Tours', service: 'Guided tours', description: 'Sustainable tourism' }
                ]);
            case '/trips/':
                return Promise.resolve([]);
            case '/gamification/achievements':
                return Promise.resolve([
                    { id: 'first-explorer', name: 'First Explorer', points: 50 },
                    { id: 'eco-warrior', name: 'Eco Warrior', points: 200 }
                ]);
            case '/analytics/dashboard':
                return Promise.resolve({ total_sites: 10, total_trails: 5 });
            case '/analytics/user-stats':
                return Promise.resolve({ eco_points: 0, total_distance_km: 0 });
            case '/gamification/my-achievements':
                return Promise.resolve([]);
            default:
                return Promise.resolve({ message: 'Offline mode - data not available' });
        }
    }

    // Show connection error to user
    showConnectionError() {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'connection-error';
        errorDiv.innerHTML = `
            <div class="error-content">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Connection Error</h3>
                <p>Unable to connect to the backend server.</p>
                <p>Please ensure the backend is running on <code>http://localhost:8000</code></p>
                <button onclick="this.parentElement.parentElement.remove()">Close</button>
            </div>
        `;
        errorDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #ff4444;
            color: white;
            padding: 20px;
            border-radius: 10px;
            z-index: 10000;
            text-align: center;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        `;
        document.body.appendChild(errorDiv);
    }

    // Authentication endpoints
    async register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    async login(credentials) {
        const response = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
        
        if (response.access_token) {
            this.setToken(response.access_token);
        }
        
        return response;
    }

    async getCurrentUser() {
        return this.request('/auth/me');
    }

    async logout() {
        this.clearToken();
    }

    // Sites endpoints
    async getSites() {
        return this.request('/sites/');
    }

    async getSite(siteId) {
        return this.request(`/sites/${siteId}`);
    }

    async createSite(siteData) {
        return this.request('/sites/', {
            method: 'POST',
            body: JSON.stringify(siteData)
        });
    }

    async updateSite(siteId, siteData) {
        return this.request(`/sites/${siteId}`, {
            method: 'PUT',
            body: JSON.stringify(siteData)
        });
    }

    async deleteSite(siteId) {
        return this.request(`/sites/${siteId}`, {
            method: 'DELETE'
        });
    }

    // Trails endpoints
    async getTrails() {
        return this.request('/trails/');
    }

    async getTrail(trailId) {
        return this.request(`/trails/${trailId}`);
    }

    async createTrail(trailData) {
        return this.request('/trails/', {
            method: 'POST',
            body: JSON.stringify(trailData)
        });
    }

    async updateTrail(trailId, trailData) {
        return this.request(`/trails/${trailId}`, {
            method: 'PUT',
            body: JSON.stringify(trailData)
        });
    }

    async deleteTrail(trailId) {
        return this.request(`/trails/${trailId}`, {
            method: 'DELETE'
        });
    }

    // Vendors endpoints
    async getVendors() {
        return this.request('/vendors/');
    }

    async getVendor(vendorId) {
        return this.request(`/vendors/${vendorId}`);
    }

    async createVendor(vendorData) {
        return this.request('/vendors/', {
            method: 'POST',
            body: JSON.stringify(vendorData)
        });
    }

    async updateVendor(vendorId, vendorData) {
        return this.request(`/vendors/${vendorId}`, {
            method: 'PUT',
            body: JSON.stringify(vendorData)
        });
    }

    async deleteVendor(vendorId) {
        return this.request(`/vendors/${vendorId}`, {
            method: 'DELETE'
        });
    }

    // Homestays endpoints
    async getHomestays() {
        return this.request('/homestays/');
    }

    async getHomestay(homestayId) {
        return this.request(`/homestays/${homestayId}`);
    }

    async createHomestay(homestayData) {
        return this.request('/homestays/', {
            method: 'POST',
            body: JSON.stringify(homestayData)
        });
    }

    async updateHomestay(homestayId, homestayData) {
        return this.request(`/homestays/${homestayId}`, {
            method: 'PUT',
            body: JSON.stringify(homestayData)
        });
    }

    async deleteHomestay(homestayId) {
        return this.request(`/homestays/${homestayId}`, {
            method: 'DELETE'
        });
    }

    // Trips endpoints
    async getTrips() {
        return this.request('/trips/');
    }

    async getTrip(tripId) {
        return this.request(`/trips/${tripId}`);
    }

    async createTrip(tripData) {
        return this.request('/trips/', {
            method: 'POST',
            body: JSON.stringify(tripData)
        });
    }

    async updateTrip(tripId, tripData) {
        return this.request(`/trips/${tripId}`, {
            method: 'PUT',
            body: JSON.stringify(tripData)
        });
    }

    async deleteTrip(tripId) {
        return this.request(`/trips/${tripId}`, {
            method: 'DELETE'
        });
    }

    // Gamification endpoints
    async getAchievements() {
        return this.request('/gamification/achievements');
    }

    async getMyAchievements() {
        return this.request('/gamification/my-achievements');
    }

    async claimAchievement(achievementId) {
        return this.request(`/gamification/achievements/${achievementId}/claim`, {
            method: 'POST'
        });
    }

    async getLeaderboard() {
        return this.request('/gamification/leaderboard');
    }

    // Analytics endpoints
    async getDashboardAnalytics() {
        return this.request('/analytics/dashboard');
    }

    async getSitePopularity() {
        return this.request('/analytics/site-popularity');
    }

    async getUserStats() {
        return this.request('/analytics/user-stats');
    }

    // Maps endpoints
    async getSitesNearLocation(lat, lng, radius = 10) {
        return this.request(`/maps/sites?lat=${lat}&lng=${lng}&radius=${radius}`);
    }

    async getTrailsNearLocation(lat, lng, radius = 10) {
        return this.request(`/maps/trails?lat=${lng}&lng=${lng}&radius=${radius}`);
    }

    async getDirections(originLat, originLng, destLat, destLng, mode = 'driving') {
        return this.request(`/maps/directions?origin_lat=${originLat}&origin_lng=${originLng}&destination_lat=${destLat}&destination_lng=${destLng}&mode=${mode}`);
    }

    async geocodeAddress(address) {
        return this.request(`/maps/geocode?address=${encodeURIComponent(address)}`);
    }

    async reverseGeocode(lat, lng) {
        return this.request(`/maps/reverse-geocode?lat=${lat}&lng=${lng}`);
    }

    // Offline endpoints
    async downloadOfflineContent(siteIds = [], trailIds = []) {
        const params = new URLSearchParams();
        siteIds.forEach(id => params.append('site_ids', id));
        trailIds.forEach(id => params.append('trail_ids', id));
        
        return this.request(`/offline/download-content?${params.toString()}`);
    }

    async getSyncStatus() {
        return this.request('/offline/sync-status');
    }

    async syncOfflineData(syncData) {
        return this.request('/offline/sync', {
            method: 'POST',
            body: JSON.stringify(syncData)
        });
    }

    async getAvailableOfflineContent() {
        return this.request('/offline/available-content');
    }
}

// Create global API instance
window.API = new APIService();
