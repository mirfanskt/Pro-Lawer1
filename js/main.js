// main.js - Core functionality 

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Populate CMS Data ---
    populateData();

    // --- 2. UI Interactions & Event Listeners ---
    setupNavigation();
    setupScrollAnimations();
    setupContactForm();
});

function populateData() {
    // Nav
    const navList = document.getElementById('nav-list');
    siteData.header.nav.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${item.id}">${item.label}</a>`;
        navList.appendChild(li);
    });

    // Hero
    document.getElementById('hero-title').textContent = siteData.hero.title;
    if (document.getElementById('hero-designation')) {
        document.getElementById('hero-designation').textContent = siteData.hero.designation;
    }
    document.getElementById('hero-subtitle').textContent = siteData.hero.subtitle;
    document.getElementById('hero-desc').textContent = siteData.hero.desc;
    document.getElementById('hero-cta').textContent = siteData.hero.cta;

    // About
    document.getElementById('about-title').textContent = siteData.about.title;
    document.getElementById('about-desc').textContent = siteData.about.desc;
    const statsContainer = document.getElementById('about-stats');
    siteData.about.stats.forEach(stat => {
        const html = `
            <div class="stat-card">
                <div class="stat-number" data-target="${stat.value}">0</div>
                <div class="stat-label">${stat.label}</div>
            </div>
        `;
        statsContainer.insertAdjacentHTML('beforeend', html);
    });

    // Services
    document.getElementById('services-title').textContent = siteData.services.title;
    const servicesGrid = document.getElementById('services-grid');
    siteData.services.items.forEach(service => {
        const html = `
            <div class="service-card">
                <i class="${service.icon} service-icon"></i>
                <h3 class="service-title">${service.title}</h3>
                <p class="service-desc">${service.desc}</p>
            </div>
        `;
        servicesGrid.insertAdjacentHTML('beforeend', html);
    });

    // Contact
    document.getElementById('contact-title').textContent = siteData.contact.title;
    document.getElementById('contact-address').textContent = siteData.contact.address;
    document.getElementById('contact-phone').textContent = siteData.contact.phone;
    document.getElementById('contact-email').textContent = siteData.contact.email;

    const waBtn = document.getElementById('whatsapp-btn');
    waBtn.href = `https://wa.me/${siteData.contact.whatsapp}?text=السلام علیکم مرزا سہیل ایڈووکیٹ صاحب، مجھے قانونی مشاورت درکار ہے۔`;

    // Footer
    document.getElementById('footer-copyright').textContent = siteData.footer.copyright;
    document.getElementById('footer-disclaimer').textContent = siteData.footer.disclaimer;
}

function setupNavigation() {
    const header = document.getElementById('main-header');
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    // Sticky header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mainNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on clicking a link
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

function setupScrollAnimations() {
    // Fade-in effect observer
    const fadeObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // If it's the about section, trigger numbers animation
                if (entry.target.id === 'about') {
                    animateNumbers();
                }

                observer.unobserve(entry.target);
            }
        });
    }, fadeObserverOptions);

    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
}

function animateNumbers() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const stepTime = Math.abs(Math.floor(duration / target));
        let current = 0;

        // Safety for very fast intervals
        const safeStepTime = Math.max(stepTime, 10);
        const increment = Math.ceil(target / (duration / safeStepTime));

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);

                // Keep the + suffix handling
                const textTarget = siteData.about.stats.find(s => s.value === target);
                stat.textContent = target + (textTarget ? textTarget.suffix : '');
            } else {
                stat.textContent = current;
            }
        }, safeStepTime);
    });
}

function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real application, connect to a backend API
            alert('آپ کا پیغام کامیابی کے ساتھ ارسال کر دیا گیا ہے۔ ہم جلد از جلد آپ سے رابطہ کریں گے۔');
            form.reset();
        });
    }
}
