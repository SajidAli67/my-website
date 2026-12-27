/**
 * Sajid Ali Portfolio - Frontend Interactive Logic
 * Handles dynamic project rendering, category filtering, GSAP/AOS, Swiper, and contact form
 */

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Initialize AOS animation library
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 40
        });
    }

    // 2. Initialize Hero GSAP Reveals
    if (typeof gsap !== 'undefined') {
        gsap.from('.hero-badge', { opacity: 0, y: -20, duration: 0.6, delay: 0.1 });
        gsap.from('.hero-title', { opacity: 0, y: 30, duration: 0.8, delay: 0.2 });
        gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8, delay: 0.3 });
        gsap.from('.hero-description', { opacity: 0, y: 30, duration: 0.8, delay: 0.4 });
        gsap.from('.hero-cta-group', { opacity: 0, y: 30, duration: 0.8, delay: 0.5 });
        gsap.from('.hero-glass-frame', { opacity: 0, scale: 0.92, duration: 1, delay: 0.3, ease: 'power2.out' });
        gsap.from('.floating-stat-card-top', { opacity: 0, x: 40, duration: 0.8, delay: 0.7 });
        gsap.from('.floating-stat-card-bottom', { opacity: 0, x: 40, duration: 0.8, delay: 0.9 });
    }

    // 3. Render Dynamic Data from localStorage
    loadSettingsData();
    await renderDynamicProjects();
    initTestimonialsSwiper();
    setupMobileNav();
    setupActiveNavScroll();
    setupContactForm();
});

/**
 * Load global settings (name, titles, bio, stats) into page
 */
function loadSettingsData() {
    const raw = localStorage.getItem('portfolio_settings');
    if (!raw) return;

    try {
        const settings = JSON.parse(raw);
        // Replace dynamic text elements if present
        document.querySelectorAll('[data-bind="name"]').forEach(el => el.textContent = settings.name);
        document.querySelectorAll('[data-bind="title"]').forEach(el => el.textContent = settings.title);
        document.querySelectorAll('[data-bind="experienceYears"]').forEach(el => el.textContent = settings.experienceYears);
        document.querySelectorAll('[data-bind="projectsCount"]').forEach(el => el.textContent = settings.projectsCount);
        document.querySelectorAll('[data-bind="clientsCount"]').forEach(el => el.textContent = settings.clientsCount);
        document.querySelectorAll('[data-bind="email"]').forEach(el => {
            el.textContent = settings.email;
            if (el.tagName === 'A') el.href = `mailto:${settings.email}`;
        });
        document.querySelectorAll('[data-bind="phone"]').forEach(el => {
            el.textContent = settings.phone;
            if (el.tagName === 'A') el.href = `tel:${settings.phone.replace(/[^0-9+]/g, '')}`;
        });
        document.querySelectorAll('[data-contact-whatsapp]').forEach(el => {
            const number = String(settings.phone || '').replace(/\D/g, '');
            el.href = number ? `https://wa.me/${number}` : '#contact';
        });
        document.querySelectorAll('[data-setting-link]').forEach(el => {
            const value = settings[el.dataset.settingLink];
            if (value) el.href = value;
        });
        document.querySelectorAll('[data-bind="location"]').forEach(el => el.textContent = settings.location);
    } catch (e) {
        console.error('Error loading settings:', e);
    }
}

/**
 * Render dynamic projects from localStorage and IndexedDB
 */
async function renderDynamicProjects(filterCategory = 'All') {
    const container = document.getElementById('projectsGrid');
    if (!container) return;

    const raw = localStorage.getItem('portfolio_projects');
    if (!raw) {
        container.innerHTML = '<div class="col-12"><p class="text-muted text-center">Project details are not available yet.</p></div>';
        return;
    }

    try {
        const projects = JSON.parse(raw);
        let filtered = Array.isArray(projects) ? projects : [];

        if (filterCategory !== 'All') {
            filtered = filtered.filter(p => (p.category || '').toLowerCase() === filterCategory.toLowerCase());
        }

        container.innerHTML = '';

        if (!filtered.length) {
            container.innerHTML = '<div class="col-12"><div class="projects-empty-state"><i class="bi bi-folder2-open"></i><p>No projects in this category yet.</p></div></div>';
            return;
        }

        for (const proj of filtered) {
            // Resolve cover image from IndexedDB
            let imgSrc = '';
            if (proj.coverImageKey && window.portfolioDB) {
                imgSrc = await window.portfolioDB.getImageURL(proj.coverImageKey);
            }

            // Fallback SVG if not in IndexedDB
            if (!imgSrc) {
                imgSrc = createProjectSVG(proj.name, proj.shortDescription || proj.category);
            }

            const col = document.createElement('div');
            col.className = 'col-lg-4 col-md-6';
            col.setAttribute('data-aos', 'fade-up');
            const link = document.createElement('a');
            link.href = `project-details.html?id=${encodeURIComponent(proj.id || proj.slug || '')}`;
            link.className = 'project-card';
            const imageWrap = document.createElement('div');
            imageWrap.className = 'project-img-wrapper';
            const image = document.createElement('img');
            image.src = imgSrc;
            image.alt = `${proj.name || 'Project'} preview`;
            image.className = 'project-img';
            image.loading = 'lazy';
            imageWrap.appendChild(image);
            if (proj.featured) {
                const featured = document.createElement('span');
                featured.className = 'project-featured-badge';
                featured.innerHTML = '<i class="bi bi-stars"></i> Featured';
                imageWrap.appendChild(featured);
            }

            const info = document.createElement('div');
            info.className = 'project-card-content';
            const meta = document.createElement('div');
            meta.className = 'project-meta-info';
            const title = document.createElement('h4');
            title.textContent = proj.name || 'Untitled project';
            const category = document.createElement('span');
            category.textContent = [proj.category || 'Project', proj.year || ''].filter(Boolean).join(' · ');
            meta.append(title, category);
            info.appendChild(meta);

            if (proj.shortDescription) {
                const summary = document.createElement('p');
                summary.className = 'project-card-summary';
                summary.textContent = proj.shortDescription;
                info.appendChild(summary);
            }

            if (Array.isArray(proj.technologies) && proj.technologies.length) {
                const techList = document.createElement('div');
                techList.className = 'project-tech-list';
                proj.technologies.slice(0, 4).forEach(tech => {
                    const chip = document.createElement('span');
                    chip.textContent = tech;
                    techList.appendChild(chip);
                });
                if (proj.technologies.length > 4) {
                    const more = document.createElement('span');
                    more.textContent = `+${proj.technologies.length - 4}`;
                    techList.appendChild(more);
                }
                info.appendChild(techList);
            }

            const cardFooter = document.createElement('div');
            cardFooter.className = 'project-card-footer';
            const role = document.createElement('span');
            role.textContent = proj.role || 'View project details';
            const arrow = document.createElement('span');
            arrow.className = 'project-arrow-btn';
            arrow.innerHTML = '<i class="bi bi-arrow-up-right"></i>';
            cardFooter.append(role, arrow);
            info.appendChild(cardFooter);
            link.append(imageWrap, info);
            col.appendChild(link);
            container.appendChild(col);
        }

        // Re-attach filter handlers
        setupProjectFilters();
    } catch (e) {
        console.error('Error rendering projects:', e);
        container.innerHTML = '<div class="col-12"><p class="text-muted text-center">Projects could not be loaded.</p></div>';
    }
}

/**
 * Setup Category Filter Tabs
 */
function setupProjectFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.onclick = async (e) => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.getAttribute('data-filter');
            await renderDynamicProjects(cat);
        };
    });
}

/**
 * Initialize Testimonials Swiper Slider
 */
function initTestimonialsSwiper() {
    if (typeof Swiper === 'undefined') return;

    const swiper = new Swiper('.testimonials-swiper', {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: {
            delay: 4500,
            disableOnInteraction: false
        },
        navigation: {
            nextEl: '.testimonial-next',
            prevEl: '.testimonial-prev'
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 24
            },
            1200: {
                slidesPerView: 3,
                spaceBetween: 24
            }
        }
    });
}

/**
 * Mobile Navigation Toggle
 */
function setupMobileNav() {
    const toggle = document.querySelector('.mobile-toggle');
    const menu = document.querySelector('.nav-menu-wrapper');

    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
            const icon = toggle.querySelector('i');
            if (icon) {
                if (menu.classList.contains('active')) {
                    icon.classList.remove('bi-list');
                    icon.classList.add('bi-x-lg');
                } else {
                    icon.classList.remove('bi-x-lg');
                    icon.classList.add('bi-list');
                }
            }
        });

        // Close on link click
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                const icon = toggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('bi-x-lg');
                    icon.classList.add('bi-list');
                }
            });
        });
    }
}

/**
 * Highlight active navbar link on scroll
 */
function setupActiveNavScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Handle Contact Form submission
 */
function setupContactForm() {
    const form = document.getElementById('contactForm');
    const phone = getWhatsAppNumber();
    if (form) form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const text = [`Hello Sajid, I’m ${data.get('name')}.`, data.get('email') ? `Email: ${data.get('email')}` : '', `I’m interested in: ${data.get('project')}.`, '', data.get('message')].filter(Boolean).join('\n');
        openWhatsApp(phone, text);
    });

    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) reviewForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(reviewForm);
        const text = [`Client review from ${data.get('name')}`, data.get('role') ? `Company/role: ${data.get('role')}` : '', `Rating: ${data.get('rating')}`, '', data.get('message')].filter(Boolean).join('\n');
        openWhatsApp(phone, text);
    });
}

function getWhatsAppNumber() {
    let phone = '';
    try { phone = JSON.parse(localStorage.getItem('portfolio_settings') || '{}').phone || ''; } catch (_) {}
    if (!phone) phone = document.querySelector('[data-bind="phone"]')?.textContent || '';
    return phone.replace(/\D/g, '');
}

function openWhatsApp(phone, message) {
    if (!phone || phone.length < 8) {
        alert('WhatsApp is not configured yet. Add your full international phone number in the private admin settings.');
        return;
    }
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
}

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}
