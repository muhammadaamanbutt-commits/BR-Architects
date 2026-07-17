// ===== Initialize AOS =====
AOS.init({
    duration: 800,
    once: true,
    offset: 80
});

// ===== Scroll Progress Bar =====
const scrollProgress = document.getElementById('scroll-progress');

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('mainNav');

// ===== Floating Badge =====
const floatingBadge = document.getElementById('floatingBadge');

window.addEventListener('scroll', () => {
    // Scroll progress
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    scrollProgress.style.width = progress + '%';

    // Navbar effect
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Floating badge visibility
    if (progress > 40) {
        floatingBadge.classList.add('visible');
    } else {
        floatingBadge.classList.remove('visible');
    }

    // Active nav link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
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

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offset = 70;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            // Close mobile navbar
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// ===== Active Nav Link Setup =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

// ===== Animated Stat Counters =====
const statNumbers = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            let count = 0;
            const increment = target / 60;
            const updateCount = () => {
                count += increment;
                if (count < target) {
                    entry.target.textContent = Math.ceil(count) + '+';
                    requestAnimationFrame(updateCount);
                } else {
                    entry.target.textContent = target + '+';
                }
            };
            updateCount();
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => statObserver.observe(stat));

// ===== Contact Form Validation =====
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const email = document.getElementById('emailInput');
    const projectType = document.getElementById('projectType');
    const message = document.getElementById('messageInput');

    let isValid = true;

    // Reset previous errors
    contactForm.querySelectorAll('.custom-input').forEach(input => {
        input.classList.remove('is-invalid');
    });

    // Validate first name
    if (!firstName.value.trim()) {
        firstName.classList.add('is-invalid');
        isValid = false;
    }

    // Validate last name
    if (!lastName.value.trim()) {
        lastName.classList.add('is-invalid');
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        email.classList.add('is-invalid');
        isValid = false;
    }

    // Validate project type
    if (!projectType.value) {
        projectType.classList.add('is-invalid');
        isValid = false;
    }

    // Validate message
    if (!message.value.trim()) {
        message.classList.add('is-invalid');
        isValid = false;
    }

    if (isValid) {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            formSuccess.classList.add('show');
            contactForm.reset();
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;

            setTimeout(() => {
                formSuccess.classList.remove('show');
            }, 5000);
        }, 1200);
    }
});

// Clear validation on input
contactForm.querySelectorAll('.custom-input').forEach(input => {
    input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
    });
    input.addEventListener('change', () => {
        input.classList.remove('is-invalid');
    });
});

// ===== Typewriter Effect for Footer Signature =====
const typewriterText = 'M. Aaman Butt';
const typewriterElement = document.getElementById('typewriter');
const cursor = document.getElementById('cursor');
let typewriterStarted = false;

function typeWriter(text, i) {
    if (i === undefined) i = 0;
    if (i < text.length) {
        typewriterElement.textContent += text.charAt(i);
        setTimeout(function () {
            typeWriter(text, i + 1);
        }, 100);
    } else {
        // Blink cursor a few times then hide
        let blinks = 0;
        const blinkInterval = setInterval(function () {
            cursor.style.opacity = cursor
            cursor.style.opacity = cursor.style.opacity === '1' ? '0' : '1';
            blinks++;
            if (blinks >= 6) {
                clearInterval(blinkInterval);
                cursor.style.opacity = '0';
                cursor.classList.add('hidden');
            }
        }, 400);
    }
}

// Start typewriter when footer is scrolled into view
const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !typewriterStarted) {
            typewriterStarted = true;
            typeWriter(typewriterText);
            footerObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const footer = document.querySelector('footer');
if (footer) {
    footerObserver.observe(footer);
}

// ===== Floating Badge Click - Scroll to Top =====
floatingBadge.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Console Credit =====
console.log(
    '%c BR Architects %c Crafted by M. Aaman Butt ',
    'background: #003d37; color: #c5a55d; font-size: 14px; font-weight: bold; padding: 6px 12px; border-radius: 4px 0 0 4px;',
    'background: #c5a55d; color: #003d37; font-size: 14px; font-weight: bold; padding: 6px 12px; border-radius: 0 4px 4px 0;'
);
console.log(
    '%c\nWebsite designed and developed by M. Aaman Butt\n',
    'color: #003d37; font-size: 12px; font-style: italic;'
);