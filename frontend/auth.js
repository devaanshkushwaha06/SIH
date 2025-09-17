// Authentication Service for Jharkhand Eco-Culture Explorer
// Handles user authentication, registration, and session management

class AuthService {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.init();
    }

    // Initialize authentication service
    async init() {
        const token = localStorage.getItem('authToken');
        if (token) {
            try {
                // Check if it's an offline token
                if (token.startsWith('offline-token-')) {
                    const storedUser = localStorage.getItem('offlineUser');
                    if (storedUser) {
                        this.currentUser = JSON.parse(storedUser);
                        this.isAuthenticated = true;
                        this.updateUIForAuthenticatedUser();
                        return;
                    }
                }
                
                // Try to verify token with backend
                this.currentUser = await window.API.getCurrentUser();
                this.isAuthenticated = true;
                this.updateUIForAuthenticatedUser();
            } catch (error) {
                console.error('Token verification failed:', error);
                // If backend is unavailable, try offline mode
                if (error.message.includes('fetch')) {
                    const storedUser = localStorage.getItem('offlineUser');
                    if (storedUser) {
                        this.currentUser = JSON.parse(storedUser);
                        this.isAuthenticated = true;
                        this.updateUIForAuthenticatedUser();
                        return;
                    }
                }
                this.logout();
            }
        }
    }

    // Register new user
    async register(userData) {
        try {
            const response = await window.API.register(userData);
            this.currentUser = response;
            this.isAuthenticated = true;
            this.updateUIForAuthenticatedUser();
            return response;
        } catch (error) {
            console.error('Registration failed:', error);
            // Fallback to offline mode
            if (error.message.includes('fetch')) {
                return this.registerOffline(userData);
            }
            throw error;
        }
    }

    // Login user
    async login(email, password) {
        try {
            const response = await window.API.login({ email, password });
            this.currentUser = await window.API.getCurrentUser();
            this.isAuthenticated = true;
            this.updateUIForAuthenticatedUser();
            return response;
        } catch (error) {
            console.error('Login failed:', error);
            // Fallback to offline mode
            if (error.message.includes('fetch')) {
                return this.loginOffline(email, password);
            }
            throw error;
        }
    }

    // Offline registration
    registerOffline(userData) {
        console.log('📱 Registering user offline');
        const user = {
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            eco_points: 0,
            created_at: new Date().toISOString()
        };
        
        // Store in localStorage
        localStorage.setItem('offlineUser', JSON.stringify(user));
        localStorage.setItem('authToken', 'offline-token-' + Date.now());
        
        this.currentUser = user;
        this.isAuthenticated = true;
        this.updateUIForAuthenticatedUser();
        
        return user;
    }

    // Offline login
    loginOffline(email, password) {
        console.log('📱 Logging in offline');
        const storedUser = localStorage.getItem('offlineUser');
        
        if (storedUser) {
            const user = JSON.parse(storedUser);
            if (user.email === email) {
                this.currentUser = user;
                this.isAuthenticated = true;
                this.updateUIForAuthenticatedUser();
                return user;
            }
        }
        
        throw new Error('User not found. Please register first.');
    }

    // Logout user
    logout() {
        window.API.logout();
        this.currentUser = null;
        this.isAuthenticated = false;
        this.updateUIForLoggedOutUser();
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if user is authenticated
    isUserAuthenticated() {
        return this.isAuthenticated;
    }

    // Update UI for authenticated user
    updateUIForAuthenticatedUser() {
        if (this.currentUser) {
            // Update user points display
            const pointsElements = document.querySelectorAll('#userPoints, #ecoPoints');
            pointsElements.forEach(element => {
                element.textContent = this.currentUser.eco_points || 0;
            });

            // Show user-specific features
            this.showAuthenticatedFeatures();
        }
    }

    // Update UI for logged out user
    updateUIForLoggedOutUser() {
        // Reset points display
        const pointsElements = document.querySelectorAll('#userPoints, #ecoPoints');
        pointsElements.forEach(element => {
            element.textContent = '0';
        });

        // Hide user-specific features
        this.hideAuthenticatedFeatures();
    }

    // Show authenticated user features
    showAuthenticatedFeatures() {
        // Add login/logout buttons to navigation if they don't exist
        const navActions = document.querySelector('.nav-actions');
        if (navActions && !document.getElementById('authButtons')) {
            const authButtons = document.createElement('div');
            authButtons.id = 'authButtons';
            authButtons.className = 'auth-buttons';
            authButtons.innerHTML = `
                <button class="btn btn-outline" id="logoutBtn">
                    <i class="fas fa-sign-out-alt"></i>
                    Logout
                </button>
            `;
            navActions.appendChild(authButtons);

            // Add logout event listener
            document.getElementById('logoutBtn').addEventListener('click', () => {
                this.logout();
                showNotification('Logged out successfully', 'info');
            });
        }
    }

    // Hide authenticated user features
    hideAuthenticatedFeatures() {
        const authButtons = document.getElementById('authButtons');
        if (authButtons) {
            authButtons.remove();
        }
    }

    // Show login modal
    showLoginModal() {
        const modal = this.createAuthModal('login');
        document.body.appendChild(modal);
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('show'), 100);
    }

    // Show registration modal
    showRegisterModal() {
        const modal = this.createAuthModal('register');
        document.body.appendChild(modal);
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('show'), 100);
    }

    // Create authentication modal
    createAuthModal(type) {
        const modal = document.createElement('div');
        modal.className = 'modal auth-modal';
        modal.id = `${type}Modal`;

        const isLogin = type === 'login';
        const title = isLogin ? 'Login to Your Account' : 'Create New Account';
        const submitText = isLogin ? 'Login' : 'Register';

        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close" onclick="closeAuthModal('${type}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <form id="${type}Form" class="auth-form">
                        <div class="form-group">
                            <label for="${type}Email">Email</label>
                            <input type="email" id="${type}Email" name="email" required>
                        </div>
                        <div class="form-group">
                            <label for="${type}Password">Password</label>
                            <input type="password" id="${type}Password" name="password" required>
                        </div>
                        ${!isLogin ? `
                        <div class="form-group">
                            <label for="${type}Name">Full Name</label>
                            <input type="text" id="${type}Name" name="name" required>
                        </div>
                        ` : ''}
                        <button type="submit" class="btn btn-primary full-width">
                            <i class="fas fa-${isLogin ? 'sign-in-alt' : 'user-plus'}"></i>
                            ${submitText}
                        </button>
                    </form>
                    <div class="auth-switch">
                        ${isLogin ? 
                            'Don\'t have an account? <a href="#" onclick="switchAuthModal(\'register\')">Register here</a>' :
                            'Already have an account? <a href="#" onclick="switchAuthModal(\'login\')">Login here</a>'
                        }
                    </div>
                </div>
            </div>
        `;

        // Add form submission handler
        const form = modal.querySelector(`#${type}Form`);
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleAuthSubmit(type, form);
        });

        return modal;
    }

    // Handle authentication form submission
    async handleAuthSubmit(type, form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            if (type === 'login') {
                await this.login(data.email, data.password);
                showNotification('Login successful!', 'success');
                // Refresh auth buttons
                setTimeout(() => {
                    addAuthenticationButtons();
                }, 100);
            } else {
                await this.register(data);
                showNotification('Registration successful!', 'success');
                // Refresh auth buttons
                setTimeout(() => {
                    addAuthenticationButtons();
                }, 100);
            }
            closeAuthModal(type);
        } catch (error) {
            console.error('Authentication error:', error);
            const errorMessage = error.message || 'Authentication failed. Please try again.';
            showNotification(errorMessage, 'error');
        }
    }
}

// Global functions for modal management
function closeAuthModal(type) {
    const modal = document.getElementById(`${type}Modal`);
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function switchAuthModal(type) {
    // Close current modal
    document.querySelectorAll('.auth-modal').forEach(modal => {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    });

    // Show new modal
    setTimeout(() => {
        if (type === 'login') {
            window.Auth.showLoginModal();
        } else {
            window.Auth.showRegisterModal();
        }
    }, 300);
}

// Create global auth instance
window.Auth = new AuthService();
