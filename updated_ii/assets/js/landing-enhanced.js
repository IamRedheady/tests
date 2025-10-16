/**
 * Enhanced Landing Page JavaScript
 * Additional functionality for improved user experience
 */

// Performance monitoring
const performanceMonitor = {
    startTime: performance.now(),

    mark: function (name) {
        performance.mark(name);
    },

    measure: function (name, startMark, endMark) {
        performance.measure(name, startMark, endMark);
    },

    getMetrics: function () {
        const navigation = performance.getEntriesByType('navigation')[0];
        return {
            loadTime: navigation.loadEventEnd - navigation.loadEventStart,
            domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
            totalTime: performance.now() - this.startTime
        };
    }
};

// Analytics tracking
const analytics = {
    track: function (event, data = {}) {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', event, data);
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', event, data);
        }

        // Yandex Metrica
        if (typeof ym !== 'undefined') {
            ym(COUNTER_ID, 'reachGoal', event, data);
        }

        console.log('Analytics event:', event, data);
    },

    trackPageView: function () {
        this.track('page_view', {
            page_title: document.title,
            page_location: window.location.href
        });
    },

    trackScroll: function (depth) {
        this.track('scroll', {
            scroll_depth: depth
        });
    },

    trackFormSubmit: function (formName) {
        this.track('form_submit', {
            form_name: formName
        });
    },

    trackCTAClick: function (ctaText, ctaLocation) {
        this.track('cta_click', {
            cta_text: ctaText,
            cta_location: ctaLocation
        });
    }
};

// Form validation and enhancement
const formEnhancer = {
    init: function () {
        this.setupPhoneMask();
        this.setupValidation();
        this.setupSubmission();
    },

    setupPhoneMask: function () {
        const phoneInputs = document.querySelectorAll('input[type="tel"]');
        phoneInputs.forEach(input => {
            input.addEventListener('input', this.formatPhone);
            input.addEventListener('keydown', this.handlePhoneKeydown);
        });
    },

    formatPhone: function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 1) {
                value = '+7 (' + value;
            } else if (value.length <= 4) {
                value = '+7 (' + value.slice(1);
            } else if (value.length <= 7) {
                value = '+7 (' + value.slice(1, 4) + ') ' + value.slice(4);
            } else if (value.length <= 9) {
                value = '+7 (' + value.slice(1, 4) + ') ' + value.slice(4, 7) + '-' + value.slice(7);
            } else {
                value = '+7 (' + value.slice(1, 4) + ') ' + value.slice(4, 7) + '-' + value.slice(7, 9) + '-' + value.slice(9, 11);
            }
        }
        e.target.value = value;
    },

    handlePhoneKeydown: function (e) {
        // Allow: backspace, delete, tab, escape, enter
        if ([46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||
            // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
            (e.keyCode === 65 && e.ctrlKey === true) ||
            (e.keyCode === 67 && e.ctrlKey === true) ||
            (e.keyCode === 86 && e.ctrlKey === true) ||
            (e.keyCode === 88 && e.ctrlKey === true)) {
            return;
        }
        // Ensure that it is a number and stop the keypress
        if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
            e.preventDefault();
        }
    },

    setupValidation: function () {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', this.validateForm);
        });
    },

    validateForm: function (e) {
        const form = e.target;
        const formData = new FormData(form);
        let isValid = true;

        // Clear previous errors
        form.querySelectorAll('.error-message').forEach(error => error.remove());
        form.querySelectorAll('.is-invalid').forEach(field => field.classList.remove('is-invalid'));

        // Validate required fields
        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('is-invalid');
                this.showError(field, 'Это поле обязательно для заполнения');
            }
        });

        // Validate email
        const emailField = form.querySelector('input[type="email"]');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                isValid = false;
                emailField.classList.add('is-invalid');
                this.showError(emailField, 'Введите корректный email');
            }
        }

        // Validate phone
        const phoneField = form.querySelector('input[type="tel"]');
        if (phoneField && phoneField.value) {
            const phoneRegex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
            if (!phoneRegex.test(phoneField.value)) {
                isValid = false;
                phoneField.classList.add('is-invalid');
                this.showError(phoneField, 'Введите корректный номер телефона');
            }
        }

        if (!isValid) {
            e.preventDefault();
            this.showToast('Пожалуйста, исправьте ошибки в форме', 'error');
        }

        return isValid;
    },

    showError: function (field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    },

    setupSubmission: function () {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', this.handleSubmission);
        });
    },

    handleSubmission: function (e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="spinner"></span> Отправка...';
        submitBtn.disabled = true;

        // Track form submission
        analytics.trackFormSubmit(form.id || 'main-form');

        // Simulate API call
        setTimeout(() => {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;

            // Show success message
            this.showToast('Спасибо за заявку! Мы свяжемся с вами в течение 5 минут.', 'success');

            // Reset form
            form.reset();

            // Track conversion
            analytics.track('conversion', {
                form_name: form.id || 'main-form',
                village: data.village || 'не указан'
            });

        }, 2000);
    },

    showToast: function (message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        document.body.appendChild(toast);

        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);

        // Hide toast
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 5000);
    }
};

// Scroll tracking
const scrollTracker = {
    init: function () {
        this.trackScrollDepth();
        this.trackSectionViews();
    },

    trackScrollDepth: function () {
        let maxScroll = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = Math.round((scrollTop / docHeight) * 100);

            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;

                // Track milestones
                if (maxScroll >= 25 && maxScroll < 50) {
                    analytics.trackScroll(25);
                } else if (maxScroll >= 50 && maxScroll < 75) {
                    analytics.trackScroll(50);
                } else if (maxScroll >= 75 && maxScroll < 90) {
                    analytics.trackScroll(75);
                } else if (maxScroll >= 90) {
                    analytics.trackScroll(90);
                }
            }
        });
    },

    trackSectionViews: function () {
        const sections = document.querySelectorAll('section[id]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    analytics.track('section_view', {
                        section_id: entry.target.id,
                        section_name: entry.target.querySelector('h1, h2')?.textContent || entry.target.id
                    });
                }
            });
        }, { threshold: 0.5 });

        sections.forEach(section => observer.observe(section));
    }
};

// CTA tracking
const ctaTracker = {
    init: function () {
        this.trackCTAClicks();
    },

    trackCTAClicks: function () {
        const ctaButtons = document.querySelectorAll('.btn, .village-cta, .btn-hero, .btn-hero-outline');

        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const ctaText = e.target.textContent.trim();
                const ctaLocation = e.target.closest('section')?.id || 'unknown';

                analytics.trackCTAClick(ctaText, ctaLocation);
            });
        });
    }
};

// Lazy loading for images
const lazyLoader = {
    init: function () {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('skeleton');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }
};

// Performance optimization
const performanceOptimizer = {
    init: function () {
        this.debounceScroll();
        this.throttleResize();
        this.optimizeImages();
    },

    debounceScroll: function () {
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                // Scroll-based optimizations
                this.updateHeaderOnScroll();
            }, 10);
        });
    },

    throttleResize: function () {
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                // Resize-based optimizations
                this.updateLayoutOnResize();
            }, 250);
        });
    },

    updateHeaderOnScroll: function () {
        const header = document.getElementById('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    },

    updateLayoutOnResize: function () {
        // Update any layout-dependent elements
        const villageGrid = document.getElementById('village-grid');
        if (villageGrid) {
            // Recalculate grid layout if needed
        }
    },

    optimizeImages: function () {
        // Add loading="lazy" to images
        document.querySelectorAll('img').forEach(img => {
            if (!img.hasAttribute('loading')) {
                img.setAttribute('loading', 'lazy');
            }
        });
    }
};

// Error handling
const errorHandler = {
    init: function () {
        window.addEventListener('error', this.handleError);
        window.addEventListener('unhandledrejection', this.handlePromiseRejection);
    },

    handleError: function (e) {
        console.error('JavaScript error:', e.error);
        analytics.track('javascript_error', {
            error_message: e.error.message,
            error_stack: e.error.stack,
            error_filename: e.filename,
            error_lineno: e.lineno
        });
    },

    handlePromiseRejection: function (e) {
        console.error('Unhandled promise rejection:', e.reason);
        analytics.track('promise_rejection', {
            reason: e.reason
        });
    }
};

// Initialize all modules when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    // Mark performance milestone
    performanceMonitor.mark('dom-content-loaded');

    // Initialize all modules
    formEnhancer.init();
    scrollTracker.init();
    ctaTracker.init();
    lazyLoader.init();
    performanceOptimizer.init();
    errorHandler.init();

    // Track page view
    analytics.trackPageView();

    // Mark performance milestone
    performanceMonitor.mark('initialization-complete');
    performanceMonitor.measure('initialization-time', 'dom-content-loaded', 'initialization-complete');

    console.log('Landing page enhanced functionality loaded');
    console.log('Performance metrics:', performanceMonitor.getMetrics());
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        analytics,
        formEnhancer,
        scrollTracker,
        ctaTracker,
        performanceMonitor
    };
}
