// Configuration
const CONFIG = {
    MODAL_ID: 'signupModal',
    FORM_ID: 'signupForm',
    API_ENDPOINT: 'https://globalodootech.com/api/v2/signup',
    ENABLE_VALIDATION: true,
    ENABLE_ANALYTICS: true,
    // ⚠️ تعطيل التحقق مؤقتاً للاختبار
    SKIP_VERIFICATION: true,  // غيّر إلى false لتفعيل التحقق
    STEPS: {
        COMPANY: 1,
        ACCOUNT: 2,
        VERIFICATION: 3
    }
};

// State
let currentStep = 1;
let formData = {};

// ========================================
// Initialize
// ========================================
function init() {
    console.log('📝 Initializing Signup Module...');
    
    // Attach event listeners
    attachCTAListeners();
    attachFormListeners();
    attachStepNavigation();
    
    console.log('✅ Signup Module initialized');
    console.log('⚠️ Verification skip mode:', CONFIG.SKIP_VERIFICATION ? 'ENABLED' : 'DISABLED');
}

// ========================================
// CTA Buttons (ابدأ التجربة المجانية)
// ========================================
function attachCTAListeners() {
    // Find all signup buttons
    const signupButtons = document.querySelectorAll('a[href="#signup"], .btn-signup, [data-action="signup"]');
    
    signupButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openSignupModal();
        });
    });

    // Also add to "ابدأ الآن" buttons in pricing
    const startButtons = document.querySelectorAll('.pricing-card .btn-primary, .btn-start-trial');
    startButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const plan = this.closest('.pricing-card')?.querySelector('h3')?.textContent || 'starter';
            openSignupModal(plan);
        });
    });
}

// ========================================
// Open Signup Modal
// ========================================
function openSignupModal(selectedPlan = null) {
    console.log('🎯 Opening signup modal...', selectedPlan);
    
    const modalElement = document.getElementById(CONFIG.MODAL_ID);
    if (!modalElement) {
        console.error('❌ Signup modal not found');
        createSignupModal();
        return;
    }

    // Reset form
    resetForm();
    
    // Set selected plan if provided
    if (selectedPlan) {
        const planInput = document.getElementById('selectedPlan');
        if (planInput) planInput.value = selectedPlan;
    }

    // Show modal
    const modal = new bootstrap.Modal(modalElement);
    modal.show();

    // Track event
    if (CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
        gtag('event', 'open_signup_modal', {
            'event_category': 'Signup',
            'event_label': selectedPlan || 'default'
        });
    }
}

// ========================================
// Create Modal Dynamically (if not exists)
// ========================================
function createSignupModal() {
    const modalHTML = `
    <div class="modal fade" id="${CONFIG.MODAL_ID}" tabindex="-1" aria-hidden="true" dir="rtl">
        <div class="modal-dialog modal-dialog-centered modal-lg">
            <div class="modal-content">
                <div class="modal-header border-0">
                    <h5 class="modal-title fw-bold">
                        <i class="bi bi-rocket-takeoff text-success me-2"></i>
                        ابدأ تجربتك المجانية
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body p-4">
                    <!-- Progress Steps -->
                    <div class="signup-steps mb-4">
                        <div class="step active" data-step="1">
                            <span class="step-number">1</span>
                            <span class="step-label">بيانات الشركة</span>
                        </div>
                        <div class="step" data-step="2">
                            <span class="step-number">2</span>
                            <span class="step-label">الحساب</span>
                        </div>
                        <div class="step" data-step="3">
                            <span class="step-number">3</span>
                            <span class="step-label">التفعيل</span>
                        </div>
                    </div>

                    <!-- Form -->
                    <form id="${CONFIG.FORM_ID}">
                        <!-- Step 1: Company Info -->
                        <div class="step-content" data-step="1">
                            <div class="mb-3">
                                <label class="form-label">اسم الشركة *</label>
                                <input type="text" class="form-control" id="companyName" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">نوع النشاط *</label>
                                <select class="form-select" id="industry" required>
                                    <option value="">اختر...</option>
                                    <option value="retail">تجارة تجزئة</option>
                                    <option value="wholesale">تجارة جملة</option>
                                    <option value="services">خدمات</option>
                                    <option value="manufacturing">تصنيع</option>
                                    <option value="other">أخرى</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">حجم الشركة</label>
                                <select class="form-select" id="companySize">
                                    <option value="1-10">1-10 موظفين</option>
                                    <option value="11-50">11-50 موظف</option>
                                    <option value="51-200">51-200 موظف</option>
                                    <option value="200+">أكثر من 200 موظف</option>
                                </select>
                            </div>
                        </div>

                        <!-- Step 2: Account Info -->
                        <div class="step-content d-none" data-step="2">
                            <div class="mb-3">
                                <label class="form-label">الاسم الكامل *</label>
                                <input type="text" class="form-control" id="fullName" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">البريد الإلكتروني *</label>
                                <input type="email" class="form-control" id="email" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">رقم الجوال *</label>
                                <input type="tel" class="form-control" id="phone" placeholder="05xxxxxxxx" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">كلمة المرور *</label>
                                <input type="password" class="form-control" id="password" required>
                                <small class="text-muted">8 أحرف على الأقل</small>
                            </div>
                        </div>

                        <!-- Step 3: Verification -->
                        <div class="step-content d-none" data-step="3">
                            <div class="text-center mb-4">
                                <i class="bi bi-envelope-check text-success" style="font-size: 3rem;"></i>
                                <h5 class="mt-3">تأكيد البريد الإلكتروني</h5>
                                <p class="text-muted">أرسلنا رمز التحقق إلى بريدك</p>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">رمز التحقق *</label>
                                <input type="text" class="form-control text-center" id="verificationCode" 
                                       maxlength="6" placeholder="000000" required>
                            </div>
                            <div class="text-center">
                                <button type="button" class="btn btn-link" id="resendCode">
                                    إعادة إرسال الرمز
                                </button>
                            </div>
                        </div>

                        <!-- Hidden field for selected plan -->
                        <input type="hidden" id="selectedPlan" value="starter">

                        <!-- Messages -->
                        <div id="signupMessages" class="mt-3"></div>

                        <!-- Progress Bar -->
                        <div id="signup-progress" class="mt-3" style="display: none;">
                            <div class="progress" style="height: 30px; border-radius: 8px;">
                                <div class="progress-bar progress-bar-striped progress-bar-animated bg-success" 
                                     role="progressbar" 
                                     style="width: 0%;" 
                                     id="signup-progress-bar">
                                    <span id="signup-progress-text" class="fw-bold">جاري إنشاء الحساب...</span>
                                </div>
                            </div>
                        </div>

                        <!-- Navigation Buttons -->
                        <div class="d-flex justify-content-between mt-4">
                            <button type="button" class="btn btn-outline-secondary" id="prevStep" style="display: none;">
                                <i class="bi bi-arrow-right me-2"></i>
                                السابق
                            </button>
                            <div class="ms-auto">
                                <button type="button" class="btn btn-success" id="nextStep">
                                    التالي
                                    <i class="bi bi-arrow-left ms-2"></i>
                                </button>
                                <button type="submit" class="btn btn-success d-none" id="submitSignup">
                                    <i class="bi bi-check-circle me-2"></i>
                                    إنشاء الحساب
                                </button>
                            </div>
                        </div>
                    </form>

                    <!-- Terms -->
                    <div class="text-center mt-3">
                        <small class="text-muted">
                            بالتسجيل، أنت توافق على 
                            <a href="/terms">شروط الاستخدام</a>
                            و
                            <a href="/privacy">سياسة الخصوصية</a>
                        </small>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
    init(); // Re-initialize after creating modal
    openSignupModal(); // Try opening again
}

// ========================================
// Progress Bar Helper Functions
// ========================================
function showProgress(message, percent) {
    const progressDiv = document.getElementById('signup-progress');
    const progressBar = document.getElementById('signup-progress-bar');
    const progressText = document.getElementById('signup-progress-text');
    
    if (!progressDiv || !progressBar || !progressText) {
        console.warn('⚠️ Progress elements not found');
        return;
    }
    
    // Show progress div
    progressDiv.style.display = 'block';
    
    // Update progress with animation
    progressBar.style.width = percent + '%';
    progressBar.setAttribute('aria-valuenow', percent);
    progressText.textContent = message;
    
    // Log progress
    console.log(`📊 Progress: ${percent}% - ${message}`);
    
    // Hide messages while showing progress
    if (percent < 100) {
        clearMessages();
    }
    
    // Auto-hide after completion
    if (percent >= 100) {
        setTimeout(() => {
            progressDiv.style.display = 'none';
        }, 3000);
    }
}

function hideProgress() {
    const progressDiv = document.getElementById('signup-progress');
    if (progressDiv) {
        progressDiv.style.display = 'none';
    }
}

// ========================================
// Step Navigation
// ========================================
function attachStepNavigation() {
    const nextBtn = document.getElementById('nextStep');
    const prevBtn = document.getElementById('prevStep');

    if (nextBtn) {
        nextBtn.addEventListener('click', goToNextStep);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', goToPrevStep);
    }
}

function goToNextStep() {
    if (validateCurrentStep()) {
        saveStepData();
        
        // ⚠️ إذا كان التحقق معطل وفي الخطوة 2، اذهب للإرسال مباشرة
        if (CONFIG.SKIP_VERIFICATION && currentStep === 2) {
            console.log('⚠️ Skipping verification step...');
            currentStep = 3;
            updateStepDisplay();
            // إرسال النموذج تلقائياً
            setTimeout(() => {
                submitFormDirectly();
            }, 500);
            return;
        }
        
        currentStep++;
        updateStepDisplay();
    }
}

function goToPrevStep() {
    currentStep--;
    updateStepDisplay();
}

function updateStepDisplay() {
    // Update step indicators
    document.querySelectorAll('.signup-steps .step').forEach(step => {
        const stepNum = parseInt(step.dataset.step);
        step.classList.toggle('active', stepNum === currentStep);
        step.classList.toggle('completed', stepNum < currentStep);
    });

    // Update step content
    document.querySelectorAll('.step-content').forEach(content => {
        const stepNum = parseInt(content.dataset.step);
        content.classList.toggle('d-none', stepNum !== currentStep);
    });

    // Update buttons
    const nextBtn = document.getElementById('nextStep');
    const prevBtn = document.getElementById('prevStep');
    const submitBtn = document.getElementById('submitSignup');

    if (prevBtn) prevBtn.style.display = currentStep > 1 ? 'block' : 'none';
    
    if (currentStep === 3) {
        if (nextBtn) nextBtn.classList.add('d-none');
        if (submitBtn) submitBtn.classList.remove('d-none');
    } else {
        if (nextBtn) nextBtn.classList.remove('d-none');
        if (submitBtn) submitBtn.classList.add('d-none');
    }
}

function validateCurrentStep() {
    const currentContent = document.querySelector(`.step-content[data-step="${currentStep}"]`);
    if (!currentContent) return false;

    const inputs = currentContent.querySelectorAll('input[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });

    if (!isValid) {
        showMessage('error', 'الرجاء ملء جميع الحقول المطلوبة');
    }

    return isValid;
}

function saveStepData() {
    const currentContent = document.querySelector(`.step-content[data-step="${currentStep}"]`);
    if (!currentContent) return;

    const inputs = currentContent.querySelectorAll('input, select');
    inputs.forEach(input => {
        if (input.id) {
            formData[input.id] = input.value;
        }
    });
}

// ========================================
// Form Submission
// ========================================
function attachFormListeners() {
    const form = document.getElementById(CONFIG.FORM_ID);
    if (!form) return;

    form.addEventListener('submit', handleSubmit);

    // Resend code button
    const resendBtn = document.getElementById('resendCode');
    if (resendBtn) {
        resendBtn.addEventListener('click', resendVerificationCode);
    }
}

// ⚠️ إرسال مباشر بدون التحقق - مع Progress Bar
async function submitFormDirectly() {
    console.log('📤 Submitting form directly (skip verification)...');
    
    // Hide any previous messages
    clearMessages();
    
    // Show initial progress
    showProgress('⏳ جاري التحضير...', 10);

    try {
        // Update progress - formatting data
        await sleep(300); // Small delay for visual feedback
        showProgress('📝 جاري تجهيز البيانات...', 25);
        
        // Format phone number with country code
        let phoneNumber = formData.phone || '';
        if (phoneNumber) {
            phoneNumber = phoneNumber.replace(/[\s-]/g, '');
            if (phoneNumber.startsWith('05')) {
                phoneNumber = '+966' + phoneNumber.substring(1);
            } else if (phoneNumber.startsWith('5')) {
                phoneNumber = '+966' + phoneNumber;
            } else if (!phoneNumber.startsWith('+')) {
                phoneNumber = '+966' + phoneNumber;
            }
        }
        
        // Update progress - preparing request
        await sleep(300);
        showProgress('📦 جاري إعداد الطلب...', 40);
        
        // Prepare data for API (JSON-RPC format)
        const signupData = {
            jsonrpc: '2.0',
            method: 'call',
            params: {
                company: formData.companyName,
                name: formData.fullName,
                email: formData.email,
                phone: phoneNumber,
                password: formData.password
            },
            id: Date.now()
        };

        console.log('📦 Sending data:', signupData);

        // Update progress - sending request
        showProgress('🚀 جاري إرسال البيانات...', 50);

        // Call API
        const response = await fetch(CONFIG.API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(signupData)
        });

        // Update progress - waiting for response
        showProgress('⏳ جاري معالجة الطلب...', 70);

        const result = await response.json();
        console.log('📥 API Response:', result);

        // Update progress - processing response
        showProgress('✅ جاري إنشاء حسابك...', 85);
        await sleep(500);

        // Check for JSON-RPC response format
        if (result.result && result.result.success) {
            // Success!
            showProgress('🎉 تم إنشاء حسابك بنجاح!', 100);
            showMessage('success', '✅ تم إنشاء حسابك بنجاح! جاري التوجيه...');
            
            // Track conversion
            if (CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
                gtag('event', 'signup_complete', {
                    'event_category': 'Conversion',
                    'event_label': formData.selectedPlan || 'starter',
                    'value': 1
                });
            }

            // Redirect after 2 seconds
            setTimeout(() => {
                const redirectUrl = result.result.redirect_url || 
                                  result.result.data?.redirect_url ||
                                  result.result.data?.dashboard_url ||
                                  result.result.login_url || 
                                  'https://globalodootech.com/web';
                console.log('🔄 Redirecting to:', redirectUrl);
                window.location.href = redirectUrl;
            }, 2000);

        } else if (result.error) {
            hideProgress();
            throw new Error(result.error.message || result.error.data?.message || 'حدث خطأ في الخادم');
        } else if (result.result && result.result.error) {
            hideProgress();
            throw new Error(result.result.error);
        } else {
            hideProgress();
            throw new Error('حدث خطأ غير متوقع');
        }

    } catch (error) {
        console.error('❌ Signup error:', error);
        hideProgress();
        showMessage('error', '❌ ' + (error.message || 'حدث خطأ في إنشاء الحساب. يرجى المحاولة مرة أخرى.'));
        
        // Track error
        if (CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
            gtag('event', 'signup_error', {
                'event_category': 'Error',
                'event_label': error.message,
                'value': 0
            });
        }
    }
}

async function handleSubmit(e) {
    e.preventDefault();
    
    console.log('📤 Submitting signup form...');
    
    // ⚠️ إذا كان التحقق معطل، استخدم الإرسال المباشر
    if (CONFIG.SKIP_VERIFICATION) {
        saveStepData();
        await submitFormDirectly();
        return;
    }
    
    if (!validateCurrentStep()) return;
    
    saveStepData();

    // Show loading
    const submitBtn = document.getElementById('submitSignup');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>جاري الإنشاء...';

    // Show progress
    showProgress('⏳ جاري إنشاء الحساب...', 30);

    try {
        await sleep(300);
        showProgress('📦 جاري إرسال البيانات...', 50);
        
        // Prepare data (JSON-RPC format)
        const signupData = {
            jsonrpc: '2.0',
            method: 'call',
            params: {
                company: formData.companyName,
                name: formData.fullName,
                email: formData.email,
                phone: formData.phone || '',
                password: formData.password
            },
            id: Date.now()
        };

        showProgress('🚀 جاري المعالجة...', 70);

        // Call API
        const response = await fetch(CONFIG.API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(signupData)
        });

        const result = await response.json();

        showProgress('✅ تم بنجاح...', 90);

        if (result.result && result.result.success) {
            showProgress('🎉 تم الإنشاء!', 100);
            showMessage('success', '🎉 تم إنشاء حسابك بنجاح! جاري التوجيه...');
            
            // Track conversion
            if (CONFIG.ENABLE_ANALYTICS && typeof gtag !== 'undefined') {
                gtag('event', 'signup_complete', {
                    'event_category': 'Conversion',
                    'event_label': signupData.params.plan
                });
            }

            // Redirect after 2 seconds
            setTimeout(() => {
                window.location.href = result.result.redirect_url || '/dashboard';
            }, 2000);

        } else {
            hideProgress();
            throw new Error(result.error?.message || result.result?.error || 'حدث خطأ غير متوقع');
        }

    } catch (error) {
        console.error('❌ Signup error:', error);
        hideProgress();
        showMessage('error', error.message || 'حدث خطأ في إنشاء الحساب. يرجى المحاولة مرة أخرى.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

async function resendVerificationCode() {
    console.log('📧 Resending verification code...');
    showMessage('info', 'جاري إعادة إرسال الرمز...');
    
    // TODO: Implement resend API call
    setTimeout(() => {
        showMessage('success', 'تم إعادة إرسال الرمز بنجاح');
    }, 1000);
}

// ========================================
// Helpers
// ========================================
function resetForm() {
    currentStep = 1;
    formData = {};
    
    const form = document.getElementById(CONFIG.FORM_ID);
    if (form) form.reset();
    
    updateStepDisplay();
    clearMessages();
    hideProgress();
}

function showMessage(type, message) {
    const container = document.getElementById('signupMessages');
    if (!container) return;

    const alertClass = {
        'success': 'alert-success',
        'error': 'alert-danger',
        'info': 'alert-info'
    }[type] || 'alert-info';

    const icon = {
        'success': '✅',
        'error': '❌',
        'info': 'ℹ️'
    }[type] || 'ℹ️';

    container.innerHTML = `
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
            ${icon} ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
}

function clearMessages() {
    const container = document.getElementById('signupMessages');
    if (container) container.innerHTML = '';
}

// Sleep helper for visual feedback
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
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
window.SignupModule = {
    open: openSignupModal,
    reset: resetForm,
    showProgress: showProgress,
    hideProgress: hideProgress
};