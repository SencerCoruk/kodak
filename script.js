// Kodak Tekstil - Professional JavaScript
// Developer: Sencer Coruk - https://sencercoruk.github.io/Sencer/

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    initLoader();
    initNavigation();
    initContactForm();
    initSmoothScrolling();
    initAccessibility();
    initPerformanceOptimizations();
    initFounderSlideshow();
}

// Loading Animation
function initLoader() {
    const loader = document.getElementById('loader');
    
    if (loader) {
        // Hide loader after page load
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    loader.remove();
                }, 500);
            }, 1000);
        });
        
        // Fallback: Hide loader after max 3 seconds
        setTimeout(() => {
            if (loader && !loader.classList.contains('fade-out')) {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    loader.remove();
                }, 500);
            }
        }, 3000);
    }
}

// Navigation Functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = !isExpanded ? 'hidden' : '';
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });

    // Navbar scroll effect
    let lastScrollTop = 0;
    const scrollThreshold = 100;

    window.addEventListener('scroll', throttle(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (navbar) {
            if (scrollTop > scrollThreshold) {
                navbar.style.background = 'rgba(243, 241, 238, 0.95)';
                navbar.style.backdropFilter = 'blur(20px)';
                navbar.style.boxShadow = '0 2px 20px rgba(26, 25, 24, 0.1)';
            } else {
                navbar.style.background = 'rgba(243, 241, 238, 0.9)';
                navbar.style.backdropFilter = 'blur(12px)';
                navbar.style.boxShadow = 'none';
            }
        }
        
        lastScrollTop = scrollTop;
    }, 16)); // ~60fps
}

// Contact Form Functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    // Check for success parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === '1') {
        showSuccessMessage();
        // Clean URL without reloading
        window.history.replaceState({}, '', window.location.pathname);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);

        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    }
}

// Handle Form Submit
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Validate all fields before submission
    const isValid = validateForm(form);
    if (!isValid) return;

    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Gönderiliyor...';
    submitBtn.disabled = true;

    try {
        // Try to submit to Netlify Forms or other service
        const formData = new FormData(form);
        
        // If Netlify is available, submit naturally
        if (form.hasAttribute('netlify')) {
            form.submit();
            return;
        }
        
        // Create WhatsApp message
        const name = formData.get('name');
        const email = formData.get('email') || 'Belirtilmemiş';
        const phone = formData.get('phone') || 'Belirtilmemiş';
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        const whatsappMessage = `
🔸 *Kodak Tekstil İletişim Formu*

👤 *Ad Soyad:* ${name}
📧 *E-posta:* ${email}
📞 *Telefon:* ${phone}
🏷️ *Konu:* ${subject}

💬 *Mesaj:*
${message}

---
Bu mesaj web sitesi iletişim formundan gönderilmiştir.
        `.trim();
        
        const whatsappLink = `https://wa.me/905078681969?text=${encodeURIComponent(whatsappMessage)}`;
        
        window.open(whatsappLink, '_blank');
        
        // Show success message
        setTimeout(() => {
            showSuccessMessage();
            form.reset();
        }, 1000);
        
    } catch (error) {
        console.error('Form submission error:', error);
        showNotification('Form gönderiminde hata oluştu. Lütfen doğrudan WhatsApp üzerinden mesaj gönderin.', 'error');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Validate Form
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    return isValid;
}

// Validate Individual Field
function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Clear previous error
    clearFieldError(field);

    // Required field validation
    if (field.required && !value) {
        isValid = false;
        errorMessage = 'Bu alan zorunludur.';
    }
    // Email validation
    else if (fieldType === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Geçerli bir e-posta adresi girin.';
        }
    }
    // Phone validation
    else if (fieldType === 'tel' && value) {
        const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Geçerli bir telefon numarası girin.';
        }
    }
    // Text field length validation
    else if (fieldType === 'text' && field.required && value.length < 2) {
        isValid = false;
        errorMessage = 'Bu alan en az 2 karakter olmalıdır.';
    }
    // Textarea validation
    else if (field.tagName === 'TEXTAREA' && field.required && value.length < 10) {
        isValid = false;
        errorMessage = 'Mesaj en az 10 karakter olmalıdır.';
    }

    if (!isValid) {
        showFieldError(field, errorMessage);
    }

    return isValid;
}

// Show Field Error
function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    formGroup.classList.add('error');
    errorElement.textContent = message;
    errorElement.setAttribute('aria-live', 'polite');
}

// Clear Field Error
function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    formGroup.classList.remove('error');
    errorElement.textContent = '';
    errorElement.removeAttribute('aria-live');
}

// Send Email Function
async function sendEmail(formData) {
    // Initialize EmailJS (replace with your credentials)
    const serviceID = 'YOUR_SERVICE_ID';
    const templateID = 'YOUR_TEMPLATE_ID';
    const userID = 'YOUR_USER_ID';

    const emailData = {
        to_email: 'kodaktekstil@gmail.com',
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone || 'Belirtilmemiş',
        subject: formData.subject,
        message: formData.message,
        timestamp: new Date().toLocaleString('tr-TR')
    };

    // Send via EmailJS
    if (typeof emailjs !== 'undefined') {
        try {
            const response = await emailjs.send(serviceID, templateID, emailData, userID);
            return response;
        } catch (error) {
            console.error('EmailJS error:', error);
            throw error;
        }
    } else {
        // Fallback simulation
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Email simulation:', emailData);
        return { status: 'success' };
    }
}

// Show Success Message
function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    const contactForm = document.getElementById('contactForm');
    
    if (successMessage && contactForm) {
        contactForm.style.display = 'none';
        successMessage.classList.add('show');
        successMessage.focus(); // Focus for screen readers
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
            contactForm.style.display = 'block';
        }, 5000);
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Handle # links
            if (href === '#' || href === '#home') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - 90; // Account for navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Accessibility Enhancements
function initAccessibility() {
    // Add skip link
    addSkipLink();
    
    // Enhance keyboard navigation
    enhanceKeyboardNavigation();
    
    // Add ARIA live regions for notifications
    addAriaLiveRegions();
}

// Add Skip Link
function addSkipLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Ana içeriğe geç';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--accent);
        color: var(--ink);
        padding: 8px;
        border-radius: 4px;
        text-decoration: none;
        font-weight: 600;
        z-index: 9999;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

// Enhance Keyboard Navigation
function enhanceKeyboardNavigation() {
    // Escape key to close mobile menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const navMenu = document.querySelector('.nav-menu');
            const navToggle = document.querySelector('.nav-toggle');
            
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
                navToggle.focus();
            }
        }
    });
}

// Add ARIA Live Regions
function addAriaLiveRegions() {
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'aria-live-region';
    liveRegion.style.cssText = `
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    `;
    
    document.body.appendChild(liveRegion);
}

// Show Notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'assertive');
    
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 10000;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        font-family: var(--font-body);
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: none; border: none; color: white; font-size: 1.2rem; cursor: pointer; margin-left: auto;"
                    aria-label="Bildirimi kapat">
                ×
            </button>
        </div>
    `;

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    // Announce to screen readers
    const liveRegion = document.getElementById('aria-live-region');
    if (liveRegion) {
        liveRegion.textContent = message;
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    }
}

// Performance Optimizations
function initPerformanceOptimizations() {
    // Lazy load images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // Prefetch important pages
    prefetchImportantPages();
}

// Prefetch Important Pages
function prefetchImportantPages() {
    const importantPages = ['contact.html', 'privacy-policy.html'];
    
    importantPages.forEach(page => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = page;
        document.head.appendChild(link);
    });
}

// Utility Functions

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Debounce function for input events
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

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    
    // Show user-friendly error for critical functions
    if (e.error && e.error.stack && e.error.stack.includes('contactForm')) {
        showNotification('Form gönderiminde bir hata oluştu. Sayfayı yenileyin ve tekrar deneyin.', 'error');
    }
});

// Founder Slideshow
function initFounderSlideshow() {
    const slides = document.querySelectorAll('.founder-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return; // Exit if no slideshow on this page
    
    let currentSlide = 0;
    let isPlaying = true;
    let slideshowInterval;
    
    // Function to show specific slide
    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }
    
    // Function to go to next slide
    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }
    
    // Function to start slideshow
    function startSlideshow() {
        if (isPlaying) return;
        isPlaying = true;
        slideshowInterval = setInterval(nextSlide, 3500); // 3.5 seconds
    }
    
    // Function to pause slideshow
    function pauseSlideshow() {
        isPlaying = false;
        clearInterval(slideshowInterval);
    }
    
    // Add click event to indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            pauseSlideshow();
            // Resume after 5 seconds
            setTimeout(startSlideshow, 5000);
        });
    });
    
    // Pause on hover, resume on mouse leave
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', pauseSlideshow);
        slideshowContainer.addEventListener('mouseleave', startSlideshow);
    }
    
    // Pause when tab is not visible (performance optimization)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            pauseSlideshow();
        } else {
            startSlideshow();
        }
    });
    
    // Start the slideshow
    startSlideshow();
    
    // Accessibility: Keyboard navigation
    const slideshowElement = document.querySelector('.founder-slideshow');
    if (slideshowElement) {
        slideshowElement.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    const prev = (currentSlide - 1 + slides.length) % slides.length;
                    showSlide(prev);
                    pauseSlideshow();
                    setTimeout(startSlideshow, 5000);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    nextSlide();
                    pauseSlideshow();
                    setTimeout(startSlideshow, 5000);
                    break;
                case ' ': // Spacebar
                    e.preventDefault();
                    if (isPlaying) {
                        pauseSlideshow();
                    } else {
                        startSlideshow();
                    }
                    break;
            }
        });
        
        // Make slideshow focusable for keyboard navigation
        slideshowElement.setAttribute('tabindex', '0');
        slideshowElement.setAttribute('role', 'region');
        slideshowElement.setAttribute('aria-label', 'Founder photos slideshow. Use arrow keys to navigate, space to pause/play.');
    }
}

// Console info for developers
console.log('%cKodak Tekstil', 'color: #C4A772; font-size: 24px; font-weight: bold;');
console.log('%cProfessional web development by modern standards', 'color: #1A1918; font-size: 14px;');
console.log('%cContact: kodaktekstil@gmail.com', 'color: #B7B7B7; font-size: 12px;');