// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const animateElements = document.querySelectorAll('.service-card, .dashboard-card, .workflow-step, .team-member');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Initialize dashboard with real-time updates
    initializeDashboard();
});

// Dashboard functionality
function initializeDashboard() {
    // Simulate real-time data updates
    setInterval(updateDashboardData, 5000);
    
    // Initial update
    updateDashboardData();
}

function updateDashboardData() {
    // Simulate dynamic data changes
    const wasteLevel = document.getElementById('waste-level');
    const trafficLevel = document.getElementById('traffic-level');
    const airQuality = document.getElementById('air-quality');
    const emergencyStatus = document.getElementById('emergency-status');
    
    if (wasteLevel) {
        const currentWaste = parseInt(wasteLevel.textContent);
        const newWaste = Math.max(20, Math.min(95, currentWaste + (Math.random() - 0.5) * 10));
        wasteLevel.textContent = Math.round(newWaste) + '%';
        
        // Update progress bar
        const wasteProgress = wasteLevel.parentElement.parentElement.querySelector('.progress-fill');
        if (wasteProgress) {
            wasteProgress.style.width = Math.round(newWaste) + '%';
        }
        
        // Update status
        const wasteStatus = wasteLevel.parentElement.parentElement.querySelector('.status');
        if (wasteStatus) {
            if (newWaste > 80) {
                wasteStatus.textContent = 'حاويات تحتاج جمع عاجل';
                wasteStatus.style.color = '#dc3545';
            } else if (newWaste > 60) {
                wasteStatus.textContent = 'حاويات تحتاج جمع';
                wasteStatus.style.color = '#ffc107';
            } else {
                wasteStatus.textContent = 'مستوى طبيعي';
                wasteStatus.style.color = '#28a745';
            }
        }
    }
    
    if (trafficLevel) {
        const currentTraffic = parseInt(trafficLevel.textContent);
        const newTraffic = Math.max(30, Math.min(90, currentTraffic + (Math.random() - 0.5) * 8));
        trafficLevel.textContent = Math.round(newTraffic) + '%';
        
        const trafficProgress = trafficLevel.parentElement.parentElement.querySelector('.progress-fill');
        if (trafficProgress) {
            trafficProgress.style.width = Math.round(newTraffic) + '%';
        }
        
        const trafficStatus = trafficLevel.parentElement.parentElement.querySelector('.status');
        if (trafficStatus) {
            if (newTraffic > 80) {
                trafficStatus.textContent = 'ازدحام مروري';
                trafficStatus.style.color = '#dc3545';
            } else if (newTraffic > 60) {
                trafficStatus.textContent = 'تدفق متوسط';
                trafficStatus.style.color = '#ffc107';
            } else {
                trafficStatus.textContent = 'تدفق طبيعي';
                trafficStatus.style.color = '#28a745';
            }
        }
    }
    
    if (airQuality) {
        const currentAir = parseInt(airQuality.textContent);
        const newAir = Math.max(70, Math.min(98, currentAir + (Math.random() - 0.5) * 6));
        airQuality.textContent = Math.round(newAir) + '%';
        
        const airProgress = airQuality.parentElement.parentElement.querySelector('.progress-fill');
        if (airProgress) {
            airProgress.style.width = Math.round(newAir) + '%';
        }
        
        const airStatus = airQuality.parentElement.parentElement.querySelector('.status');
        if (airStatus) {
            if (newAir > 90) {
                airStatus.textContent = 'ممتازة';
                airStatus.style.color = '#28a745';
            } else if (newAir > 80) {
                airStatus.textContent = 'جيدة';
                airStatus.style.color = '#17a2b8';
            } else {
                airStatus.textContent = 'تحتاج مراقبة';
                airStatus.style.color = '#ffc107';
            }
        }
    }
    
    if (emergencyStatus) {
        // Simulate emergency events (rare)
        const emergencyChance = Math.random();
        if (emergencyChance < 0.05) { // 5% chance of emergency
            const emergencyCount = Math.floor(Math.random() * 3) + 1;
            emergencyStatus.textContent = emergencyCount;
            
            const emergencyIndicator = emergencyStatus.parentElement.parentElement.querySelector('.indicator-dot');
            if (emergencyIndicator) {
                emergencyIndicator.className = 'indicator-dot danger';
            }
            
            const emergencyStatusText = emergencyStatus.parentElement.parentElement.querySelector('.status');
            if (emergencyStatusText) {
                emergencyStatusText.textContent = 'حالات طارئة - يتطلب تدخل';
                emergencyStatusText.style.color = '#dc3545';
            }
        } else {
            emergencyStatus.textContent = '0';
            
            const emergencyIndicator = emergencyStatus.parentElement.parentElement.querySelector('.indicator-dot');
            if (emergencyIndicator) {
                emergencyIndicator.className = 'indicator-dot safe';
            }
            
            const emergencyStatusText = emergencyStatus.parentElement.parentElement.querySelector('.status');
            if (emergencyStatusText) {
                emergencyStatusText.textContent = 'جميع الأنظمة آمنة';
                emergencyStatusText.style.color = '#28a745';
            }
        }
    }
}

// Contact form handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // Simple validation
            if (!name || !email || !message) {
                showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');
            contactForm.reset();
        });
    }
});

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#28a745';
            break;
        case 'error':
            notification.style.background = '#dc3545';
            break;
        case 'warning':
            notification.style.background = '#ffc107';
            notification.style.color = '#333';
            break;
        default:
            notification.style.background = '#667eea';
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Add CSS for mobile menu
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            left: -100%;
            top: 70px;
            flex-direction: column;
            background-color: white;
            width: 100%;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
            padding: 2rem 0;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .nav-menu li {
            margin: 1rem 0;
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
        }
        
        .hamburger.active span:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
        }
    }
`;
document.head.appendChild(style);

// Add loading animation for dashboard cards
function addLoadingAnimation() {
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    dashboardCards.forEach(card => {
        const metricValue = card.querySelector('.metric-value');
        if (metricValue) {
            metricValue.style.opacity = '0.5';
            setTimeout(() => {
                metricValue.style.opacity = '1';
                metricValue.style.transition = 'opacity 0.3s ease';
            }, 1000);
        }
    });
}

// Initialize loading animation
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addLoadingAnimation, 1000);
});

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add hover effects for service cards
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add click effects for buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle); 