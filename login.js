/**
 * Login Module - WhatsApp Business Platform
 * Version: 1.1 - Fixed CORS and JSON-RPC format
 * Date: November 18, 2025
 * 
 * الهيكل المعتمد: يتبع نفس structure signup.js
 */

// ========================================
// Configuration
// ========================================
const CONFIG = {
    API_BASE_URL: 'https://globalodootech.com',
    API_ENDPOINTS: {
        LOGIN: '/api/v2/login',
        GOOGLE_LOGIN: '/api/v2/auth',  // Placeholder for future
        FORGOT_PASSWORD: '/api/v2/password/reset'
    },
    REDIRECT_URL: {
        SUCCESS: '/web',  // Odoo dashboard
        SIGNUP: 'signup.html'
    },
    STORAGE_KEYS: {
        TOKEN: 'wsbp_auth_token',
        USER: 'wsbp_user_data',
        REMEMBER: 'wsbp_remember_me'
    }
};


// ========================================
// API Client
// ========================================
class APIClient {
    /**
     * Login user
     */
    static async login(credentials) {
        try {
            // Prepare JSON-RPC format (like signup.js)
            const requestData = {
                jsonrpc: '2.0',
                method: 'call',
                params: {
                    email: credentials.login,
                    password: credentials.password
                },
                id: Date.now()
            };

            console.log('📤 Sending login request:', requestData);

            const response = await fetch(`${CONFIG.API_BASE_URL}${CONFIG.API_ENDPOINTS.LOGIN}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                // ⚠️ إزالة credentials: 'include' لحل مشكلة CORS
                body: JSON.stringify(requestData)
            });

            const data = await response.json();
            console.log('📥 Login response:', data);

            // Handle JSON-RPC response format
            if (data.result && data.result.success) {
                return data.result;
            } else if (data.error) {
                throw new Error(data.error.message || data.error.data?.message || 'فشل تسجيل الدخول');
            } else if (data.result && data.result.error) {
                throw new Error(data.result.error);
            } else {
                throw new Error('فشل تسجيل الدخول - استجابة غير متوقعة');
            }

        } catch (error) {
            console.error('Login Error:', error);
            throw error;
        }
    }

    /**
     * Google OAuth Login
     */
    static async googleLogin(googleToken) {
        try {
            const requestData = {
                jsonrpc: '2.0',
                method: 'call',
                params: {
                    token: googleToken
                },
                id: Date.now()
            };

            const response = await fetch(`${CONFIG.API_BASE_URL}${CONFIG.API_ENDPOINTS.GOOGLE_LOGIN}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                // ⚠️ إزالة credentials: 'include' لحل مشكلة CORS
                body: JSON.stringify(requestData)
            });

            const data = await response.json();

            if (data.result && data.result.success) {
                return data.result;
            } else if (data.error) {
                throw new Error(data.error.message || 'فشل تسجيل الدخول بواسطة Google');
            } else {
                throw new Error('فشل تسجيل الدخول بواسطة Google');
            }

        } catch (error) {
            console.error('Google Login Error:', error);
            throw error;
        }
    }

    /**
     * Forgot Password
     */
    static async forgotPassword(email) {
        try {
            const requestData = {
                jsonrpc: '2.0',
                method: 'call',
                params: {
                    email: email
                },
                id: Date.now()
            };

            const response = await fetch(`${CONFIG.API_BASE_URL}${CONFIG.API_ENDPOINTS.FORGOT_PASSWORD}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(requestData)
            });

            const data = await response.json();

            if (data.result && data.result.success) {
                return data.result;
            } else if (data.error) {
                throw new Error(data.error.message || 'فشل إرسال رابط إعادة تعيين كلمة المرور');
            } else {
                throw new Error('فشل إرسال رابط إعادة تعيين كلمة المرور');
            }

        } catch (error) {
            console.error('Forgot Password Error:', error);
            throw error;
        }
    }
}

// ========================================
// Validation
// ========================================
class Validator {
    static validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    static validatePassword(password) {
        return password.length >= 8;
    }

    static validateLoginForm(formData) {
        const errors = [];

        if (!formData.email) {
            errors.push('البريد الإلكتروني مطلوب');
        } else if (!this.validateEmail(formData.email)) {
            errors.push('البريد الإلكتروني غير صحيح');
        }

        if (!formData.password) {
            errors.push('كلمة المرور مطلوبة');
        } else if (!this.validatePassword(formData.password)) {
            errors.push('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }
}

// ========================================
// Storage Manager
// ========================================
class StorageManager {
    static saveAuthData(data, remember = false) {
        if (remember) {
            localStorage.setItem(CONFIG.STORAGE_KEYS.REMEMBER, 'true');
            localStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(data.user));
            if (data.token) {
                localStorage.setItem(CONFIG.STORAGE_KEYS.TOKEN, data.token);
            }
        } else {
            sessionStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(data.user));
            if (data.token) {
                sessionStorage.setItem(CONFIG.STORAGE_KEYS.TOKEN, data.token);
            }
        }
    }

    static getAuthToken() {
        return localStorage.getItem(CONFIG.STORAGE_KEYS.TOKEN) || 
               sessionStorage.getItem(CONFIG.STORAGE_KEYS.TOKEN);
    }

    static getUserData() {
        const userData = localStorage.getItem(CONFIG.STORAGE_KEYS.USER) || 
                        sessionStorage.getItem(CONFIG.STORAGE_KEYS.USER);
        return userData ? JSON.parse(userData) : null;
    }

    static clearAuthData() {
        localStorage.removeItem(CONFIG.STORAGE_KEYS.TOKEN);
        localStorage.removeItem(CONFIG.STORAGE_KEYS.USER);
        localStorage.removeItem(CONFIG.STORAGE_KEYS.REMEMBER);
        sessionStorage.removeItem(CONFIG.STORAGE_KEYS.TOKEN);
        sessionStorage.removeItem(CONFIG.STORAGE_KEYS.USER);
    }

    static isRemembered() {
        return localStorage.getItem(CONFIG.STORAGE_KEYS.REMEMBER) === 'true';
    }
}

// ========================================
// UI Manager
// ========================================
class UIManager {
    /**
     * Show alert message
     */
    static showAlert(message, type = 'danger') {
        const alertContainer = document.getElementById('alertContainer');
        const alertHTML = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                <i class="bi bi-${this.getAlertIcon(type)} me-2"></i>
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        alertContainer.innerHTML = alertHTML;

        // Auto dismiss after 5 seconds
        setTimeout(() => {
            const alert = alertContainer.querySelector('.alert');
            if (alert) {
                alert.remove();
            }
        }, 5000);
    }

    static getAlertIcon(type) {
        const icons = {
            'success': 'check-circle-fill',
            'danger': 'exclamation-circle-fill',
            'warning': 'exclamation-triangle-fill',
            'info': 'info-circle-fill'
        };
        return icons[type] || 'info-circle-fill';
    }

    /**
     * Show/Hide loading overlay
     */
    static showLoading(show = true) {
        const overlay = document.getElementById('loadingOverlay');
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }

    /**
     * Disable/Enable login button
     */
    static setButtonLoading(loading = true) {
        const btn = document.getElementById('loginBtn');
        if (loading) {
            btn.disabled = true;
            btn.innerHTML = `
                <span class="spinner-border spinner-border-sm me-2"></span>
                جاري تسجيل الدخول...
            `;
        } else {
            btn.disabled = false;
            btn.innerHTML = `
                <i class="bi bi-box-arrow-in-left me-2"></i>
                تسجيل الدخول
            `;
        }
    }

    /**
     * Clear form
     */
    static clearForm() {
        document.getElementById('loginForm').reset();
    }
}

// ========================================
// Login Handler
// ========================================
class LoginHandler {
    /**
     * Handle form submission
     */
    static async handleLogin(event) {
        event.preventDefault();

        // Get form data
        const formData = {
            email: document.getElementById('email').value.trim(),
            password: document.getElementById('password').value,
            rememberMe: document.getElementById('rememberMe').checked
        };

        // Validate
        const validation = Validator.validateLoginForm(formData);
        if (!validation.isValid) {
            UIManager.showAlert(validation.errors.join('<br>'), 'danger');
            return;
        }

        // Show loading
        UIManager.setButtonLoading(true);
        UIManager.showLoading(true);

        try {
            // Prepare credentials
            const credentials = {
                login: formData.email,
                password: formData.password
            };

            // Call login API
            const response = await APIClient.login(credentials);

            // Save auth data
            StorageManager.saveAuthData(response, formData.rememberMe);

            // Show success message
            UIManager.showAlert('تم تسجيل الدخول بنجاح! جاري التحويل...', 'success');

            // Track event (if analytics available)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'login', {
                    'method': 'email'
                });
            }

            // Redirect to dashboard after 1 second
            setTimeout(() => {
                const redirectUrl = response.redirect_url || `${CONFIG.API_BASE_URL}${CONFIG.REDIRECT_URL.SUCCESS}`;
                window.location.href = redirectUrl;
            }, 1000);

        } catch (error) {
            // Show error
            UIManager.showAlert(
                error.message || 'حدث خطأ أثناء تسجيل الدخول. يرجى المحاولة مرة أخرى.',
                'danger'
            );

            // Track error
            console.error('Login failed:', error);

        } finally {
            // Hide loading
            UIManager.setButtonLoading(false);
            UIManager.showLoading(false);
        }
    }

    /**
     * Handle Google Login
     */
    static async handleGoogleLogin(googleToken) {
        UIManager.showLoading(true);

        try {
            const response = await APIClient.googleLogin(googleToken);
            
            // Save auth data
            StorageManager.saveAuthData(response, true);

            // Show success
            UIManager.showAlert('تم تسجيل الدخول بنجاح!', 'success');

            // Track event
            if (typeof gtag !== 'undefined') {
                gtag('event', 'login', {
                    'method': 'google'
                });
            }

            // Redirect
            setTimeout(() => {
                window.location.href = `${CONFIG.API_BASE_URL}${CONFIG.REDIRECT_URL.SUCCESS}`;
            }, 1000);

        } catch (error) {
            UIManager.showAlert(
                error.message || 'فشل تسجيل الدخول بواسطة Google',
                'danger'
            );
        } finally {
            UIManager.showLoading(false);
        }
    }

    /**
     * Handle Forgot Password
     */
    static async handleForgotPassword(email) {
        if (!Validator.validateEmail(email)) {
            UIManager.showAlert('الرجاء إدخال بريد إلكتروني صحيح', 'danger');
            return;
        }

        UIManager.showLoading(true);

        try {
            await APIClient.forgotPassword(email);
            
            UIManager.showAlert(
                'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني',
                'success'
            );

        } catch (error) {
            UIManager.showAlert(
                error.message || 'فشل إرسال رابط إعادة تعيين كلمة المرور',
                'danger'
            );
        } finally {
            UIManager.showLoading(false);
        }
    }
}

// ========================================
// Utility Functions
// ========================================

/**
 * Toggle password visibility
 */
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('bi-eye');
        toggleIcon.classList.add('bi-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('bi-eye-slash');
        toggleIcon.classList.add('bi-eye');
    }
}

/**
 * Show Forgot Password Dialog
 */
function showForgotPassword(event) {
    event.preventDefault();
    
    const email = prompt('الرجاء إدخال بريدك الإلكتروني:');
    if (email) {
        LoginHandler.handleForgotPassword(email);
    }
}

/**
 * Login with Google (placeholder - needs Google SDK)
 */
function loginWithGoogle() {
    UIManager.showAlert(
        'تسجيل الدخول بواسطة Google سيكون متاحاً قريباً',
        'info'
    );
    
    // TODO: Implement Google OAuth
    // This requires Google Sign-In SDK initialization
}

/**
 * Check if user is already logged in
 */
function checkExistingAuth() {
    const token = StorageManager.getAuthToken();
    if (token) {
        // User is already logged in
        UIManager.showAlert('أنت مسجل دخول بالفعل. جاري التحويل...', 'info');
        setTimeout(() => {
            window.location.href = `${CONFIG.API_BASE_URL}${CONFIG.REDIRECT_URL.SUCCESS}`;
        }, 1500);
    }
}

/**
 * Auto-fill email if remembered
 */
function autoFillRememberedEmail() {
    if (StorageManager.isRemembered()) {
        const userData = StorageManager.getUserData();
        if (userData && userData.email) {
            document.getElementById('email').value = userData.email;
            document.getElementById('rememberMe').checked = true;
        }
    }
}

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Login Module Initialized v1.1 - CORS Fixed');

    // Check if already logged in
    checkExistingAuth();

    // Auto-fill remembered email
    autoFillRememberedEmail();

    // Attach form submit handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', LoginHandler.handleLogin);
    }

    // Add Enter key support
    document.getElementById('password').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            LoginHandler.handleLogin(e);
        }
    });

    // Track page view
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            'page_title': 'Login Page',
            'page_path': '/login.html'
        });
    }
});

// ========================================
// Export for testing (optional)
// ========================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CONFIG,
        APIClient,
        Validator,
        StorageManager,
        UIManager,
        LoginHandler
    };
}