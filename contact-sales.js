/**
 * CONTACT SALES MODULE - WhatsApp Business Platform
 * نظام الاتصال بفريق المبيعات للعملاء المؤسسيين
 * 
 * @version 2.1
 * @author Abdullah
 */

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        MODAL_ID: 'contactSalesModal',
        FORM_ID: 'contactSalesForm',
        API_ENDPOINT: 'https://globalodootech.com/api/v2/contact-sales',
        ENABLE_ANALYTICS: true
    };

    // ========================================
    // Initialize
    // ========================================
    function init() {
        console.log('📞 Initializing Contact Sales Module...');
        
        attachCTAListeners();
        attachFormListener();
        
        console.log('✅ Contact Sales Module initialized');
    }

    // ========================================
    // CTA Buttons
    // ========================================
    function attachCTAListeners() {
        // Find all contact sales buttons
        const contactButtons = document.querySelectorAll(
            'a[href="#contact"], ' +
            '.btn-contact-sales, ' +
            '[data-action="contact-sales"], ' +
            '.pricing-card.enterprise .btn-primary'
        );
        
        contactButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                openContactModal();
            });
        });
    }

    // ========================================
    // Open Contact Modal
    // ========================================
    function openContactModal() {
        console.log('📞 Opening contact sales modal...');
        
        const modalElement = document.getElementById(CONFIG.MODAL_ID);
        if (!modalElement) {
            console.error('❌ Contact modal not found');
            createContactModal();
            return;
        }

        // Reset form
        resetForm();

        // Show modal
        const modal = new bootstrap.Modal(modalElement);
        modal.show();

        // Track event
        if (CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
            gtag('event', 'open_contact_modal', {
                'event_category': 'Lead',
                'event_label': 'Contact Sales'
            });
        }
    }

    // ========================================
    // Create Modal Dynamically
    // ========================================
    function createContactModal() {
        const modalHTML = `
        <div class="modal fade" id="${CONFIG.MODAL_ID}" tabindex="-1" aria-hidden="true" dir="rtl">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content">
                    <div class="modal-header border-0 bg-light">
                        <h5 class="modal-title fw-bold">
                            <i class="bi bi-headset text-success me-2"></i>
                            تواصل مع فريق المبيعات
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-4">
                        <div class="row mb-4">
                            <div class="col-md-4 text-center mb-3 mb-md-0">
                                <div class="feature-icon-box">
                                    <i class="bi bi-shield-check text-success fs-1"></i>
                                    <h6 class="mt-2">حلول مخصصة</h6>
                                </div>
                            </div>
                            <div class="col-md-4 text-center mb-3 mb-md-0">
                                <div class="feature-icon-box">
                                    <i class="bi bi-graph-up-arrow text-success fs-1"></i>
                                    <h6 class="mt-2">أسعار خاصة</h6>
                                </div>
                            </div>
                            <div class="col-md-4 text-center">
                                <div class="feature-icon-box">
                                    <i class="bi bi-people text-success fs-1"></i>
                                    <h6 class="mt-2">دعم مخصص</h6>
                                </div>
                            </div>
                        </div>

                        <form id="${CONFIG.FORM_ID}">
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="form-label">الاسم الكامل *</label>
                                    <input type="text" class="form-control" id="contactName" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">اسم الشركة *</label>
                                    <input type="text" class="form-control" id="companyName" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">البريد الإلكتروني *</label>
                                    <input type="email" class="form-control" id="email" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label">رقم الجوال *</label>
                                    <input type="tel" class="form-control" id="phone" 
                                           placeholder="05xxxxxxxx" required>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">الحجم المتوقع للرسائل شهرياً *</label>
                                    <select class="form-select" id="expectedVolume" required>
                                        <option value="">اختر...</option>
                                        <option value="1000-5000">1,000 - 5,000 رسالة</option>
                                        <option value="5000-10000">5,000 - 10,000 رسالة</option>
                                        <option value="10000-50000">10,000 - 50,000 رسالة</option>
                                        <option value="50000-100000">50,000 - 100,000 رسالة</option>
                                        <option value="100000+">أكثر من 100,000 رسالة</option>
                                    </select>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">ما هي احتياجاتك؟</label>
                                    <textarea class="form-control" id="requirements" rows="3" 
                                              placeholder="أخبرنا عن متطلبات عملك..."></textarea>
                                </div>
                                <div class="col-12">
                                    <label class="form-label">متى تريد البدء؟</label>
                                    <select class="form-select" id="timeline">
                                        <option value="immediate">فوراً</option>
                                        <option value="1-month">خلال شهر</option>
                                        <option value="1-3-months">1-3 أشهر</option>
                                        <option value="3-6-months">3-6 أشهر</option>
                                        <option value="exploring">أستكشف الخيارات</option>
                                    </select>
                                </div>
                            </div>

                            <!-- Messages -->
                            <div id="contactMessages" class="mt-3"></div>

                            <!-- Submit Button -->
                            <div class="d-grid mt-4">
                                <button type="submit" class="btn btn-success btn-lg" id="submitContact">
                                    <i class="bi bi-send me-2"></i>
                                    إرسال الطلب
                                </button>
                            </div>
                        </form>

                        <div class="text-center mt-3">
                            <small class="text-muted">
                                سيتواصل معك فريقنا خلال 24 ساعة
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        init();
        openContactModal();
    }

    // ========================================
    // Form Submission
    // ========================================
    function attachFormListener() {
        const form = document.getElementById(CONFIG.FORM_ID);
        if (!form) return;

        form.addEventListener('submit', handleSubmit);

        // Phone formatting
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', formatPhoneNumber);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        
        console.log('📤 Submitting contact form...');

        if (!validateForm()) return;

        const submitBtn = document.getElementById('submitContact');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>جاري الإرسال...';

        try {
            // Prepare data
            const formData = {
                contact_name: document.getElementById('contactName').value,
                company_name: document.getElementById('companyName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                expected_volume: document.getElementById('expectedVolume').value,
                requirements: document.getElementById('requirements').value,
                timeline: document.getElementById('timeline').value
            };

            // Call API
            const response = await fetch(CONFIG.API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                showMessage('success', '✅ تم إرسال طلبك بنجاح! سنتواصل معك قريباً.');
                
                // Track conversion
                if (CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
                    gtag('event', 'contact_sales_submit', {
                        'event_category': 'Lead',
                        'event_label': formData.expected_volume
                    });

                    // Facebook Pixel
                    if (typeof fbq !== 'undefined') {
                        fbq('track', 'Lead');
                    }
                }

                // Reset form after success
                setTimeout(() => {
                    const modal = bootstrap.Modal.getInstance(document.getElementById(CONFIG.MODAL_ID));
                    if (modal) modal.hide();
                    resetForm();
                }, 2000);

            } else {
                throw new Error(result.error || 'حدث خطأ غير متوقع');
            }

        } catch (error) {
            console.error('❌ Contact form error:', error);
            showMessage('error', 'حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }

    // ========================================
    // Validation
    // ========================================
    function validateForm() {
        const form = document.getElementById(CONFIG.FORM_ID);
        if (!form) return false;

        const requiredInputs = form.querySelectorAll('input[required], select[required]');
        let isValid = true;

        requiredInputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('is-invalid');
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
            }
        });

        // Validate email
        const emailInput = document.getElementById('email');
        if (emailInput && emailInput.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                emailInput.classList.add('is-invalid');
                isValid = false;
            }
        }

        // Validate Saudi phone
        const phoneInput = document.getElementById('phone');
        if (phoneInput && phoneInput.value) {
            const phoneRegex = /^05\d{8}$/;
            const cleanPhone = phoneInput.value.replace(/\s/g, '');
            if (!phoneRegex.test(cleanPhone)) {
                phoneInput.classList.add('is-invalid');
                isValid = false;
            }
        }

        if (!isValid) {
            showMessage('error', 'الرجاء ملء جميع الحقول المطلوبة بشكل صحيح');
        }

        return isValid;
    }

    // ========================================
    // Helpers
    // ========================================
    function formatPhoneNumber(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 3 && value.length <= 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        } else if (value.length > 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 10);
        }

        e.target.value = value;
    }

    function resetForm() {
        const form = document.getElementById(CONFIG.FORM_ID);
        if (form) {
            form.reset();
            form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        }
        clearMessages();
    }

    function showMessage(type, message) {
        const container = document.getElementById('contactMessages');
        if (!container) return;

        const alertClass = {
            'success': 'alert-success',
            'error': 'alert-danger',
            'info': 'alert-info'
        }[type] || 'alert-info';

        container.innerHTML = `
            <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
    }

    function clearMessages() {
        const container = document.getElementById('contactMessages');
        if (container) container.innerHTML = '';
    }

    // ========================================
    // Initialize on DOM Ready
    // ========================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Export
    window.ContactSalesModule = {
        open: openContactModal,
        reset: resetForm
    };

})();
