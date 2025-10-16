// Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initScrollAnimations();
    initFilterSystem();
    initQuizSystem();
    initFAQSystem();
    initFormHandling();
    initHeaderScroll();
    initSmoothScrolling();
    initVillageCards();
});

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Add scroll animation class to elements
    document.querySelectorAll('.village-card, .testimonial-card, .faq-item').forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
}

// Filter System
function initFilterSystem() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const villageItems = document.querySelectorAll('.village-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            // Filter villages
            villageItems.forEach(village => {
                const category = village.getAttribute('data-category');
                const price = village.getAttribute('data-price');

                let show = false;

                switch (filter) {
                    case 'all':
                        show = true;
                        break;
                    case 'business':
                        show = category.includes('business');
                        break;
                    case 'eco':
                        show = category.includes('eco');
                        break;
                    case 'forest':
                        show = category.includes('forest');
                        break;
                    case 'river':
                        show = category.includes('river');
                        break;
                    case 'price-low':
                        show = price === 'low';
                        break;
                    case 'price-high':
                        show = price === 'high';
                        break;
                }

                if (show) {
                    village.style.display = 'block';
                    village.classList.add('animate-fade-in');
                } else {
                    village.style.display = 'none';
                }
            });
        });
    });
}

// Quiz System
function initQuizSystem() {
    let currentStep = 1;
    const totalSteps = 5;
    let quizAnswers = {};

    const startButton = document.getElementById('quiz-start');
    const nextButton = document.getElementById('quiz-next');
    const progressBar = document.getElementById('quiz-progress');

    if (!startButton || !nextButton) return;

    // Start quiz
    startButton.addEventListener('click', function () {
        this.style.display = 'none';
        nextButton.style.display = 'inline-block';
        showStep(1);
    });

    // Option selection
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', function () {
            // Remove selected class from all options in current step
            const currentStepElement = document.querySelector('.quiz-step.active');
            if (currentStepElement) {
                currentStepElement.querySelectorAll('.quiz-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                // Add selected class to clicked option
                this.classList.add('selected');

                // Store answer
                const stepId = currentStepElement.id;
                const value = this.getAttribute('data-value');
                quizAnswers[stepId] = value;

                // Show next button
                nextButton.style.display = 'inline-block';
            }
        });
    });

    // Next button
    nextButton.addEventListener('click', function () {
        if (currentStep < totalSteps) {
            hideStep(currentStep);
            currentStep++;
            showStep(currentStep);

            // Update progress bar
            const progress = (currentStep / totalSteps) * 100;
            progressBar.style.width = progress + '%';

            // Hide next button until option is selected
            this.style.display = 'none';
        } else {
            // Show results
            showQuizResults(quizAnswers);
        }
    });

    function showStep(step) {
        const stepElement = document.getElementById(`step-${step}`);
        if (stepElement) {
            stepElement.classList.add('active');
            stepElement.style.display = 'block';
        }
    }

    function hideStep(step) {
        const stepElement = document.getElementById(`step-${step}`);
        if (stepElement) {
            stepElement.classList.remove('active');
            stepElement.style.display = 'none';
        }
    }

    function showQuizResults(answers) {
        document.getElementById(`step-${currentStep}`).classList.remove('active');
        document.getElementById('step-${currentStep}').style.display = 'none';
        document.getElementById('results').style.display = 'block';
        nextButton.style.display = 'none';

        // Generate recommendations based on answers
        const results = generateRecommendations(answers);
        const resultsContainer = document.getElementById('quiz-results');

        if (resultsContainer) {
            resultsContainer.innerHTML = '';

            results.forEach(result => {
                const resultCard = document.createElement('div');
                resultCard.className = 'result-card animate-fade-in';
                resultCard.innerHTML = `
                    <div class="result-title">${result.title}</div>
                    <div class="result-description">${result.description}</div>
                    <ul class="result-features">
                        ${result.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                    <a href="#contact" class="btn btn-primary-custom" data-village="${result.title}">Узнать подробнее</a>
                `;
                resultsContainer.appendChild(resultCard);
            });
        }
    }

    function generateRecommendations(answers) {
        const recommendations = [];

        // Recommendation logic based on answers
        if (answers['step-1'] === 'living' || answers['step-1'] === 'dacha') {
            recommendations.push({
                title: 'Green Forest',
                description: 'Идеально для семей с детьми. Заповедная зона с полной инфраструктурой.',
                features: ['Детские площадки', 'Спорт и фитнес', 'Озеро с пляжем', 'Безопасность']
            });
        }

        if (answers['step-4'] === 'water' || answers['step-5'] === 'nature') {
            recommendations.push({
                title: 'Shelkovo Eco Club',
                description: 'Панорамные виды на реку и озеро. Хвойный лес и природная красота.',
                features: ['Панорамные виды', 'Река и озера', 'Хвойный лес', 'Рассрочка без %']
            });
        }

        if (answers['step-5'] === 'infrastructure') {
            recommendations.push({
                title: 'Beketovo Park',
                description: 'Удобная транспортная доступность и полная инфраструктура.',
                features: ['Удобная доступность', 'Служба безопасности', 'Полная инфраструктура', '45 мин от МКАД']
            });
        }

        // Default recommendations if no specific match
        if (recommendations.length === 0) {
            recommendations.push({
                title: 'River Park',
                description: 'Новый проект всего в 5 минутах от МКАД с рекой и лесом.',
                features: ['5 мин от МКАД', 'Река и лес', 'Единый стиль', 'Ипотека и рассрочка']
            });
        }

        return recommendations;
    }
}

// FAQ System
function initFAQSystem() {
    // FAQ functionality is handled by inline onclick in HTML
    // This is for additional enhancements
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function () {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');

            if (answer.classList.contains('show')) {
                answer.classList.remove('show');
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            } else {
                // Close all other FAQs
                document.querySelectorAll('.faq-answer.show').forEach(openAnswer => {
                    if (openAnswer !== answer) {
                        openAnswer.classList.remove('show');
                        openAnswer.previousElementSibling.querySelector('i').classList.remove('fa-chevron-up');
                        openAnswer.previousElementSibling.querySelector('i').classList.add('fa-chevron-down');
                    }
                });

                answer.classList.add('show');
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            }
        });
    });
}

// Form Handling
function initFormHandling() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            // Simple validation
            if (!data.name || !data.phone) {
                showNotification('Пожалуйста, заполните обязательные поля', 'error');
                return;
            }

            if (!data.village) {
                showNotification('Пожалуйста, выберите интересующий поселок', 'error');
                return;
            }

            // Simulate form submission
            showLoadingState(this);

            setTimeout(() => {
                hideLoadingState(this);
                showNotification('Спасибо! Мы свяжемся с вами в течение 5 минут.', 'success');
                this.reset();
            }, 2000);
        });
    }
}

// Header Scroll Effect
function initHeaderScroll() {
    const header = document.querySelector('.fixed-header');

    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.fixed-header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Village Cards
function initVillageCards() {
    // Village card click tracking
    document.querySelectorAll('[data-village]').forEach(btn => {
        btn.addEventListener('click', function () {
            const village = this.getAttribute('data-village');
            // Pre-fill form with selected village
            const villageSelect = document.querySelector('select[name="village"]');
            if (villageSelect) {
                villageSelect.value = village;
            }

            // Scroll to contact form
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const headerHeight = document.querySelector('.fixed-header').offsetHeight;
                const targetPosition = contactSection.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

function showLoadingState(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Отправка...';
    submitBtn.classList.add('loading');
}

function hideLoadingState(form) {
    const submitBtn = form.querySelector('button[type="submit"]');

    submitBtn.disabled = false;
    submitBtn.textContent = 'Получить презентацию';
    submitBtn.classList.remove('loading');
}

// Global FAQ function (for inline onclick)
function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('i');

    if (answer.classList.contains('show')) {
        answer.classList.remove('show');
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
    } else {
        // Close all other FAQs
        document.querySelectorAll('.faq-answer.show').forEach(openAnswer => {
            if (openAnswer !== answer) {
                openAnswer.classList.remove('show');
                openAnswer.previousElementSibling.querySelector('i').classList.remove('fa-chevron-up');
                openAnswer.previousElementSibling.querySelector('i').classList.add('fa-chevron-down');
            }
        });

        answer.classList.add('show');
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
    }
}

// Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Performance Optimization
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Optimized scroll handler
const optimizedScrollHandler = throttle(function () {
    // Handle scroll events here
    const scrolled = window.pageYOffset;
    const parallax = document.querySelectorAll('.parallax');

    parallax.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Initialize lazy loading
initLazyLoading();
