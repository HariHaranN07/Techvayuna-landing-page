
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});


document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));


function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}


window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)';
        navbar.style.boxShadow = '0 8px 40px rgba(0, 0, 0, 0.4)';
        navbar.style.borderBottom = '1px solid rgba(255, 107, 53, 0.3)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        navbar.style.borderBottom = '1px solid rgba(255, 107, 53, 0.2)';
    }
});


function handleRegistration() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const interest = document.getElementById('interest').value;
    const query = (document.getElementById('query')?.value || '').trim();

    if (!name || !email) {
        showNotification('Please fill in all required fields!', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }


    const message = query
        ? `Thanks, ${name}! We received your registration and your query: "${query}"`
        : `Thanks, ${name}! We received your registration.`;
    showNotification(message, 'success');
    

    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('interest').value = '';
    const queryEl = document.getElementById('query');
    if (queryEl) queryEl.value = '';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


function showNotification(message, type = 'info') {

    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
ment
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;


    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;

    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;

    notification.querySelector('button').style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        margin-left: auto;
        padding: 0;
    `;

  
    document.body.appendChild(notification);

   
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

  
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}


const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);


document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .about-content, .cta-content');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    initImageSlider();
});


function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + '+';
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
}
const aboutSection = document.querySelector('.about');
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            aboutObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (aboutSection) {
    aboutObserver.observe(aboutSection);
}


window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    floatingIcons.forEach((icon, index) => {
        const speed = 0.5 + (index * 0.1);
        icon.style.transform = `translateY(${scrolled * speed}px)`;
    });
});


window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.addEventListener('DOMContentLoaded', () => {

    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    

    const style = document.createElement('style');
    style.textContent = `
        .notification {
            font-family: 'Inter', sans-serif;
            font-weight: 500;
        }
        
        .notification i {
            font-size: 1.2rem;
        }
        
        .notification button i {
            font-size: 1rem;
        }
    `;
    document.head.appendChild(style);
});


document.getElementById('name')?.addEventListener('input', function() {
    if (this.value.length > 0) {
        this.style.borderColor = '#10b981';
    } else {
        this.style.borderColor = '';
    }
});

document.getElementById('email')?.addEventListener('input', function() {
    if (isValidEmail(this.value)) {
        this.style.borderColor = '#10b981';
    } else if (this.value.length > 0) {
        this.style.borderColor = '#ef4444';
    } else {
        this.style.borderColor = '';
    }
});

document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});


const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1 });

revealSections.forEach(section => {
    revealObserver.observe(section);
});


const revealStyle = document.createElement('style');
revealStyle.textContent = `
    section {
        opacity: 0;
        transform: translateY(50px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    section.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hero {
        opacity: 1 !important;
        transform: none !important;
    }
`;
document.head.appendChild(revealStyle);


function initImageSlider() {
    const slider = document.querySelector('.image-slider');
    if (!slider) return;

    const slidesContainer = slider.querySelector('.slides');
    const slides = Array.from(slidesContainer.querySelectorAll('img'));
    const prevBtn = slider.querySelector('.prev');
    const nextBtn = slider.querySelector('.next');
    const dotsContainer = slider.querySelector('.slider-dots');
    const progressBar = slider.querySelector('.slider-progress .bar');

    let currentIndex = 0;
    let autoplayTimer = null;
    const AUTOPLAY_MS = 3000;
    let progressTimer = null;


    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    function updateUI() {
        slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        dotsContainer.querySelectorAll('button').forEach((btn, i) => {
            btn.classList.toggle('active', i === currentIndex);
        });
        resetProgress();
    }

    function goToSlide(index) {
        currentIndex = (index + slides.length) % slides.length;
        updateUI();
        restartAutoplay();
    }

    function next() { goToSlide(currentIndex + 1); }
    function prev() { goToSlide(currentIndex - 1); }

    function startAutoplay() {
        stopAutoplay();
        autoplayTimer = setInterval(next, AUTOPLAY_MS);
        startProgress();
    }

    function stopAutoplay() {
        if (autoplayTimer) clearInterval(autoplayTimer);
        autoplayTimer = null;
        stopProgress();
    }

    function restartAutoplay() { startAutoplay(); }

    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);


    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);


    let startX = 0;
    let isDragging = false;
    slider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        stopAutoplay();
    });
    slider.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const dx = e.touches[0].clientX - startX;
        const dxPercent = (dx / slider.clientWidth) * 100;
        slidesContainer.style.transition = 'none';
        slidesContainer.style.transform = `translateX(calc(-${currentIndex * 100}% + ${dxPercent}%))`;
    });
    slider.addEventListener('touchend', (e) => {
        slidesContainer.style.transition = '';
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > Math.min(50, slider.clientWidth * 0.1)) {
            if (dx < 0) next(); else prev();
        } else {
            updateUI();
        }
        isDragging = false;
        startAutoplay();
    });

    slider.setAttribute('tabindex', '0');
    slider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
    });

    updateUI();
    startAutoplay();

 
    function startProgress() {
        if (!progressBar) return;
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';

        void progressBar.offsetWidth;
        progressBar.style.transition = `width ${AUTOPLAY_MS}ms linear`;
        progressBar.style.width = '100%';
    }

    function resetProgress() {
        if (!progressBar) return;
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
        clearTimeout(progressTimer);
        progressTimer = setTimeout(() => {
            startProgress();
        }, 50);
    }

    function stopProgress() {
        if (!progressBar) return;
        const computed = getComputedStyle(progressBar);
        const matrix = new WebKitCSSMatrix(computed.transform);
        progressBar.style.transition = 'none';
    }
}
