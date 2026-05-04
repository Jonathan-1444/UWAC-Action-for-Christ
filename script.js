// Main Application Script

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Feather Icons
    if (typeof feather !== 'undefined') {
        feather.replace();
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Toast Notification System
    window.showToast = function(message, type = 'success', duration = 5000) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type} flex items-start gap-3`;
        
        const icon = type === 'success' ? 'check-circle' : 'alert-circle';
        const colorClass = type === 'success' ? 'text-green-600' : 'text-red-600';
        
        toast.innerHTML = `
            <i data-feather="${icon}" class="w-5 h-5 ${colorClass} flex-shrink-0 mt-0.5"></i>
            <div class="flex-1">
                <p class="text-sm font-medium text-gray-900">${message}</p>
            </div>
            <button onclick="this.parentElement.remove()" class="text-gray-400 hover:text-gray-600">
                <i data-feather="x" class="w-4 h-4"></i>
            </button>
        `;

        container.appendChild(toast);
        
        // Re-initialize feather icons for the new content
        if (typeof feather !== 'undefined') {
            feather.replace();
        }

        // Auto remove
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    };

    // Email Simulation System
    window.simulateEmailSending = function(donationData) {
        // Simulate API delay
        return new Promise((resolve) => {
            setTimeout(() => {
                // Log emails to console (simulating backend sending)
                console.log('=== EMAIL TO ORGANIZATION ===');
                console.log(`To: donate@wuacuganda.org`);
                console.log(`Subject: New Donation Received - ${donationData.name}`);
                console.log(`Body:
Donor: ${donationData.name}
Email: ${donationData.email}
Amount: ${donationData.amount} UGX
Payment Method: ${donationData.paymentMethod}
Phone: ${donationData.phone || 'N/A'}
Message: ${donationData.message || 'No message'}

This donation was submitted through the online portal.
                `);

                console.log('=== EMAIL TO DONOR ===');
                console.log(`To: ${donationData.email}`);
                console.log(`Subject: Thank You for Your Generous Support - WUAC`);
                console.log(`Body:
Dear ${donationData.name},

Thank you for your generous support. Your gift is restoring hope, dignity, and health to families in Mid-Western Uganda. May God richly bless you.

Donation Details:
Amount: ${donationData.amount} UGX
Payment Method: ${donationData.paymentMethod}
Date: ${new Date().toLocaleDateString()}
Reference: WUAC-${Date.now()}

Your donation is making an impact:
- Providing healthcare to vulnerable families
- Supporting education for children
- Empowering women through vocational training

With gratitude,
WUAC Action for Christ Uganda Limited
"Bringing Hope, Changing Lives"

Follow your impact at www.wuacuganda.org
                `);

                resolve({ success: true, messageId: `WUAC-${Date.now()}` });
            }, 1500);
        });
    };

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));

    // Counter Animation for Stats Section
    const counterSection = document.getElementById('stats-section');
    let countersStarted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                animateCounters();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (counterSection) {
        counterObserver.observe(counterSection);
    }
});

// Counter Animation Function
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const duration = 2000; // 2 seconds
    const startTime = Date.now();

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = counter.getAttribute('data-suffix') || '';
        const startValue = 0;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuad = 1 - Math.pow(1 - progress, 2); // Ease out animation
            const currentValue = Math.floor(startValue + (target - startValue) * easeOutQuad);

            counter.textContent = currentValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                counter.textContent = target + suffix;
            }
        };

        animate();
    });
}

// Utility Functions
window.formatCurrency = function(amount, currency = 'UGX') {
    return new Intl.NumberFormat('en-UG', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
};

window.validateEmail = function(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

window.validatePhone = function(phone) {
    // Basic validation for Ugandan numbers
    const re = /^(\+256|0)[7][0-9]{8}$/;
    return re.test(phone.replace(/\s/g, ''));
};