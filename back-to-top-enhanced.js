/**
 * Enhanced Footer & Back to Top - WhatsApp Business Platform
 * Version: 1.0
 * Date: November 17, 2025
 * 
 * Features:
 * - Smooth scroll to top
 * - Scroll progress bar
 * - Newsletter subscription
 * - Footer animations
 */

// ========================================
// Configuration
// ========================================
const FOOTER_CONFIG = {
    // Back to Top
    SHOW_BUTTON_AT: 300, // Show button after scrolling 300px
    SCROLL_DURATION: 600, // Smooth scroll duration in ms
    
    // Scroll Progress
    ENABLE_PROGRESS_BAR: true,
    
    // Newsletter
    API_ENDPOINT: 'http://64.227.62.85:8018/api/v1/newsletter/subscribe',
    
    // WhatsApp
    WHATSAPP_NUMBER: '+966123456789',
    WHATSAPP_MESSAGE: 'مرحباً، أريد معرفة المزيد عن WhatsApp Business Platform'
};

// ========================================
// Back to Top Functionality
// ========================================
class BackToTop {
    constructor() {
        this.button = document.getElementById('backToTop');
        this.init();
    }

    init() {
        if (!this.button) return;

        // Listen to scroll events
        window.addEventListener('scroll', () => this.toggleButton());
        
        // Handle click
        this.button.addEventListener('click', () => this.scrollToTop());
        
        // Initial check
        this.toggleButton();
    }

    toggleButton() {
        if (window.pageYOffset > FOOTER_CONFIG.SHOW_BUTTON_AT) {
            this.button.classList.add('visible');
        } else {
            this.button.classList.remove('visible');
        }
    }

    scrollToTop() {
        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Track event
        if (typeof gtag !== 'undefined') {
            gtag('event', 'back_to_top_click');
        }
    }
}

// ========================================
// Scroll Progress Bar
// ========================================
class ScrollProgress {
    constructor() {
        this.progressBar = document.getElementById('scrollProgress');
        this.init();
    }

    init() {
        if (!this.progressBar || !FOOTER_CONFIG.ENABLE_PROGRESS_BAR) return;

        window.addEventListener('scroll', () => this.updateProgress());
        this.updateProgress();
    }

    updateProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
        this.progressBar.style.width = `${scrollPercent}%`;
    }
}

// ========================================
// Newsletter Subscription
// ========================================
class Newsletter {
    static async subscribe(email) {
        try {
            const response = await fetch(FOOTER_CONFIG.API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'فشل الاشتراك في النشرة الإخبارية');
            }

            return data;
        } catch (error) {
            console.error('Newsletter Subscription Error:', error);
            throw error;
        }
    }

    static showMessage(message, type = 'success') {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = `newsletter-toast toast-${type}`;
        toast.innerHTML = `
            <i class="bi bi-${type === 'success' ? 'check-circle-fill' : 'exclamation-circle-fill'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles dynamically
        const style = document.createElement('style');
        style.textContent = `
            .newsletter-toast {
                position: fixed;
                bottom: 30px;
                left: 50%;
                transform: translateX(-50%) translateY(100px);
                background: white;
                padding: 15px 25px;
                border-radius: 50px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                display: flex;
                align-items: center;
                gap: 10px;
                z-index: 10000;
                animation: slideUp 0.3s ease forwards;
                font-weight: 600;
            }
            
            .toast-success {
                color: #25D366;
            }
            
            .toast-error {
                color: #DC3545;
            }
            
            @keyframes slideUp {
                to {
                    transform: translateX(-50%) translateY(0);
                }
            }
            
            @media (max-width: 768px) {
                .newsletter-toast {
                    bottom: 100px;
                    left: 20px;
                    right: 20px;
                    transform: translateY(100px);
                }
                
                @keyframes slideUp {
                    to {
                        transform: translateY(0);
                    }
                }
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(toast);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideDown 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// ========================================
// Footer Animations
// ========================================
class FooterAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.observeFooter();
        this.animateFooterElements();
    }

    observeFooter() {
        const footer = document.querySelector('.enhanced-footer');
        if (!footer) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    footer.classList.add('visible');
                    this.triggerAnimations();
                }
            });
        }, {
            threshold: 0.1
        });

        observer.observe(footer);
    }

    triggerAnimations() {
        const elements = document.querySelectorAll('.footer-brand, .footer-heading, .footer-links li, .newsletter-box');
        
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'all 0.5s ease';
                
                requestAnimationFrame(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                });
            }, index * 50);
        });
    }

    animateFooterElements() {
        // Animate social icons on hover
        const socialIcons = document.querySelectorAll('.social-icon');
        socialIcons.forEach(icon => {
            icon.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px) scale(1.1) rotate(360deg)';
            });
            
            icon.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
            });
        });

        // Animate footer links
        const footerLinks = document.querySelectorAll('.footer-links a');
        footerLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                const icon = this.querySelector('i');
                if (icon) {
                    icon.style.transform = 'translateX(-3px)';
                }
            });
            
            link.addEventListener('mouseleave', function() {
                const icon = this.querySelector('i');
                if (icon) {
                    icon.style.transform = 'translateX(0)';
                }
            });
        });
    }
}

// ========================================
// WhatsApp Float Button
// ========================================
class WhatsAppFloat {
    constructor() {
        this.button = document.querySelector('.whatsapp-float');
        this.init();
    }

    init() {
        if (!this.button) return;

        this.button.addEventListener('click', (e) => {
            // Track event
            if (typeof gtag !== 'undefined') {
                gtag('event', 'whatsapp_float_click');
            }
        });

        // Pulse animation on page load
        setTimeout(() => {
            this.button.style.animation = 'pulse-whatsapp 1s ease 3';
        }, 2000);
    }
}

// ========================================
// Global Event Handlers
// ========================================

/**
 * Handle newsletter form submission
 */
async function handleNewsletterSubmit(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput.value.trim();
    
    // Validate email
    if (!email || !isValidEmail(email)) {
        Newsletter.showMessage('الرجاء إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    // Disable button during submission
    const submitBtn = event.target.querySelector('button');
    const originalContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<div class="spinner-border spinner-border-sm"></div>';
    
    try {
        await Newsletter.subscribe(email);
        
        Newsletter.showMessage('تم الاشتراك بنجاح! شكراً لك', 'success');
        
        // Clear form
        emailInput.value = '';
        
        // Track event
        if (typeof gtag !== 'undefined') {
            gtag('event', 'newsletter_subscribe', {
                'method': 'footer'
            });
        }
        
    } catch (error) {
        Newsletter.showMessage(
            error.message || 'حدث خطأ. يرجى المحاولة مرة أخرى',
            'error'
        );
    } finally {
        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalContent;
    }
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Smooth scroll to section
 */
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
        const offsetTop = element.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

/**
 * Track footer link clicks
 */
function trackFooterClick(linkText, destination) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'footer_link_click', {
            'link_text': linkText,
            'destination': destination
        });
    }
}

// ========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Enhanced Footer Initialized');
    
    // Initialize components
    new BackToTop();
    new ScrollProgress();
    new FooterAnimations();
    new WhatsAppFloat();
    
    // Add smooth scroll to all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = this.getAttribute('href');
            if (target !== '#') {
                e.preventDefault();
                smoothScrollTo(target);
            }
        });
    });
    
    // Track footer link clicks
    document.querySelectorAll('.footer-links a').forEach(link => {
        link.addEventListener('click', function() {
            trackFooterClick(this.textContent.trim(), this.getAttribute('href'));
        });
    });
    
    // Keyboard accessibility for back to top
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }
    
    // Track page view
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            'page_title': document.title,
            'page_path': window.location.pathname
        });
    }
});

// ========================================
// Utility Functions
// ========================================

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ========================================
// Export for testing (optional)
// ========================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        BackToTop,
        ScrollProgress,
        Newsletter,
        FooterAnimations,
        WhatsAppFloat
    };
}
