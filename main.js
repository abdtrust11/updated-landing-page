/**
 * MAIN - WhatsApp Business Platform
 * نقطة الدخول الرئيسية للتطبيق
 * 
 * @version 2.1
 * @author Abdullah
 * @date November 2025
 */

(function() {
    'use strict';

    console.log('═══════════════════════════════════════');
    console.log('🚀 WhatsApp Business Platform v2.1');
    console.log('═══════════════════════════════════════');

    // ========================================
    // App Configuration
    // ========================================
    const APP_CONFIG = {
        VERSION: '2.1',
        API_BASE_URL: 'http://64.227.62.85:8018',
        ENABLE_ANALYTICS: true,
        ENABLE_DEBUG: true
    };

    // ========================================
    // Initialize Application
    // ========================================
    function initApp() {
        console.log('⚙️ Initializing application...');

        // Check dependencies
        checkDependencies();

        // Initialize core features
        initNavbar();
        initSmoothScroll();
        initBackToTop();
        initAnimations();

        // Track page load
        trackPageLoad();

        console.log('✅ Application initialized successfully!');
        console.log('═══════════════════════════════════════');
    }

    // ========================================
    // Check Dependencies
    // ========================================
    function checkDependencies() {
        const dependencies = {
            'Bootstrap': typeof bootstrap !== 'undefined',
            'SignupModule': typeof SignupModule !== 'undefined',
            'ContactSalesModule': typeof ContactSalesModule !== 'undefined'
        };

        console.log('📦 Dependencies check:');
        Object.keys(dependencies).forEach(dep => {
            const status = dependencies[dep] ? '✅' : '❌';
            console.log(`  ${status} ${dep}`);
        });

        const allLoaded = Object.values(dependencies).every(v => v);
        if (!allLoaded) {
            console.warn('⚠️ Some dependencies are missing');
        }
    }

    // ========================================
    // Navbar Functionality
    // ========================================
    function initNavbar() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;

        // Scroll effect
        let lastScroll = 0;
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;

            // Add shadow on scroll
            if (currentScroll > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }

            lastScroll = currentScroll;
        });

        // Active section highlighting
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

        window.addEventListener('scroll', function() {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (window.pageYOffset >= sectionTop - navbar.offsetHeight - 100) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });

        // Mobile menu close on link click
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        if (navbarToggler && navbarCollapse) {
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    if (navbarCollapse.classList.contains('show')) {
                        navbarToggler.click();
                    }
                });
            });
        }

        console.log('✅ Navbar initialized');
    }

    // ========================================
    // Smooth Scroll
    // ========================================
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Skip if it's just "#" or modal triggers
                if (href === '#' || href.includes('Modal')) return;
                
                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();

                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.offsetTop - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            });
        });

        console.log('✅ Smooth scroll initialized');
    }

    // ========================================
    // Back to Top Button
    // ========================================
    function initBackToTop() {
        // Create button if doesn't exist
        let backToTopBtn = document.getElementById('backToTop');
        
        if (!backToTopBtn) {
            backToTopBtn = document.createElement('button');
            backToTopBtn.id = 'backToTop';
            backToTopBtn.className = 'btn btn-success back-to-top';
            backToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
            backToTopBtn.style.display = 'none';
            document.body.appendChild(backToTopBtn);
        }

        // Show/hide on scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        // Scroll to top
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        console.log('✅ Back to top initialized');
    }

    // ========================================
    // Scroll Animations
    // ========================================
    function initAnimations() {
        // Add intersection observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements
        const animatedElements = document.querySelectorAll(
            '.feature-card, .pricing-card, .stat-card, .integration-logo'
        );
        
        animatedElements.forEach(el => {
            el.classList.add('animate-fade-in');
            observer.observe(el);
        });

        console.log('✅ Animations initialized');
    }

    // ========================================
    // Analytics & Tracking
    // ========================================
    function trackPageLoad() {
        if (!APP_CONFIG.ENABLE_ANALYTICS) return;

        const pageName = getPageName();
        
        // Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_view', {
                'page_title': document.title,
                'page_location': window.location.href,
                'page_path': window.location.pathname
            });
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'PageView');
        }

        console.log('📊 Page view tracked:', pageName);
    }

    function getPageName() {
        const path = window.location.pathname;
        if (path === '/' || path === '/index.html') return 'home';
        return path.replace(/^\/|\.html$/g, '');
    }

    // ========================================
    // Global Event Handlers
    // ========================================
    function initGlobalEventHandlers() {
        // Handle external links
        document.querySelectorAll('a[target="_blank"]').forEach(link => {
            link.addEventListener('click', function() {
                if (APP_CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
                    gtag('event', 'click', {
                        'event_category': 'External Link',
                        'event_label': this.href
                    });
                }
            });
        });

        // Handle form inputs
        document.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('invalid', function() {
                this.classList.add('is-invalid');
            });

            input.addEventListener('input', function() {
                if (this.validity.valid) {
                    this.classList.remove('is-invalid');
                }
            });
        });

        console.log('✅ Global event handlers initialized');
    }

    // ========================================
    // Performance Monitoring
    // ========================================
    function monitorPerformance() {
        if (!APP_CONFIG.ENABLE_DEBUG) return;

        window.addEventListener('load', function() {
            const perfData = window.performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            const domReadyTime = perfData.domContentLoadedEventEnd - perfData.navigationStart;

            console.log('⚡ Performance metrics:');
            console.log(`  • Page load time: ${loadTime}ms`);
            console.log(`  • DOM ready time: ${domReadyTime}ms`);

            // Track slow loads
            if (loadTime > 3000 && APP_CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
                gtag('event', 'slow_page_load', {
                    'event_category': 'Performance',
                    'event_label': 'Load time > 3s',
                    'value': loadTime
                });
            }
        });
    }

    // ========================================
    // Console Branding
    // ========================================
    function showConsoleBranding() {
        if (!APP_CONFIG.ENABLE_DEBUG) return;

        console.log('%c🚀 WhatsApp Business Platform', 
                   'color: #25D366; font-size: 20px; font-weight: bold;');
        console.log('%cBuilt with ❤️ by Global Odoo Tech', 
                   'color: #667781; font-size: 12px;');
        console.log('%cVersion: ' + APP_CONFIG.VERSION, 
                   'color: #667781; font-size: 12px;');
    }

    // ========================================
    // Error Handling
    // ========================================
    function initErrorHandling() {
        window.addEventListener('error', function(e) {
            console.error('❌ Global error:', e.message);
            
            if (APP_CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
                gtag('event', 'exception', {
                    'description': e.message,
                    'fatal': false
                });
            }
        });

        console.log('✅ Error handling initialized');
    }

    // ========================================
    // Utility Functions
    // ========================================
    const Utils = {
        // Format currency
        formatCurrency: function(amount, currency = 'SAR') {
            return new Intl.NumberFormat('ar-SA', {
                style: 'currency',
                currency: currency
            }).format(amount);
        },

        // Format phone number
        formatPhone: function(phone) {
            const cleaned = phone.replace(/\D/g, '');
            if (cleaned.length === 10 && cleaned.startsWith('05')) {
                return cleaned.slice(0, 3) + ' ' + cleaned.slice(3, 6) + ' ' + cleaned.slice(6);
            }
            return phone;
        },

        // Validate email
        isValidEmail: function(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        },

        // Show toast notification
        showToast: function(message, type = 'info') {
            // Simple toast implementation
            const toast = document.createElement('div');
            toast.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
            toast.style.zIndex = '9999';
            toast.textContent = message;
            document.body.appendChild(toast);

            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }
    };

    // ========================================
    // Initialize Everything
    // ========================================
    function init() {
        initApp();
        initGlobalEventHandlers();
        initErrorHandling();
        monitorPerformance();
        showConsoleBranding();
    }

    // ========================================
    // Start when DOM is ready
    // ========================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ========================================
    // Export to window
    // ========================================
    window.WhatsAppPlatform = {
        version: APP_CONFIG.VERSION,
        utils: Utils,
        config: APP_CONFIG
    };

})();
