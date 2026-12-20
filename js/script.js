(() => {
    'use strict';

    const THEME_KEY = 'shaffan-portfolio-theme';
    const CONTACT_EMAIL = 'mohdshaffan63@gmail.com';

    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        initNavbar();
        initMobileDrawer();
        initProjectFilters();
        initCopyButtons();
        initContactForm();
        initScrollReveal();
        setCurrentYear();
    });

    function initTheme() {
        const html = document.documentElement;
        const toggleBtn = document.getElementById('theme-toggle');
        const metaTheme = document.querySelector('meta[name="theme-color"]');

        const applyTheme = (theme) => {
            html.setAttribute('data-theme', theme);
            if (metaTheme) {
                metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : '#0b0f14');
            }
            if (toggleBtn) {
                toggleBtn.setAttribute(
                    'aria-label',
                    theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                );
            }
        };

        const saved = safeStorageGet(THEME_KEY);
        const preferred = saved === 'light' || saved === 'dark' ? saved : 'dark';
        applyTheme(preferred);

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                safeStorageSet(THEME_KEY, next);
            });
        }
    }

    function initNavbar() {
        const navbar = document.getElementById('navbar');
        const navLinks = Array.from(document.querySelectorAll('.nav-link'));
        const sections = navLinks
            .map((link) => {
                const id = link.getAttribute('href');
                return id && id.startsWith('#') ? document.querySelector(id) : null;
            })
            .filter(Boolean);

        const updateNavbar = () => {
            if (navbar) {
                navbar.classList.toggle('scrolled', window.scrollY > 12);
            }
        };

        window.addEventListener('scroll', updateNavbar, { passive: true });
        updateNavbar();

        if ('IntersectionObserver' in window && sections.length > 0) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const activeId = `#${entry.target.id}`;
                        navLinks.forEach((link) => {
                            link.classList.toggle('active', link.getAttribute('href') === activeId);
                        });
                    });
                },
                { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
            );
            sections.forEach((section) => observer.observe(section));
        }
    }

    function initMobileDrawer() {
        const openBtn = document.getElementById('mobile-menu-btn');
        const closeBtn = document.getElementById('mobile-close-btn');
        const drawer = document.getElementById('mobile-drawer');
        const backdrop = document.getElementById('mobile-backdrop');
        const links = drawer ? drawer.querySelectorAll('.mobile-nav-link') : [];

        if (!openBtn || !drawer || !backdrop) return;

        const open = () => {
            drawer.hidden = false;
            backdrop.hidden = false;
            openBtn.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        };

        const close = () => {
            drawer.hidden = true;
            backdrop.hidden = true;
            openBtn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        };

        openBtn.addEventListener('click', open);
        if (closeBtn) closeBtn.addEventListener('click', close);
        backdrop.addEventListener('click', close);
        links.forEach((link) => link.addEventListener('click', close));

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !drawer.hidden) {
                close();
                openBtn.focus();
            }
        });
    }

    function initProjectFilters() {
        const buttons = Array.from(document.querySelectorAll('.filter-btn'));
        const cards = Array.from(document.querySelectorAll('.project-card'));
        if (buttons.length === 0 || cards.length === 0) return;

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter || 'all';

                buttons.forEach((other) => {
                    const active = other === btn;
                    other.classList.toggle('active', active);
                    other.setAttribute('aria-selected', String(active));
                });

                cards.forEach((card) => {
                    const categories = (card.dataset.categories || '').split(/\s+/);
                    const matches = filter === 'all' || categories.includes(filter);
                    card.classList.toggle('is-hidden', !matches);
                    if (matches) {
                        card.classList.add('is-visible');
                    }
                });
            });
        });
    }

    function initCopyButtons() {
        const buttons = document.querySelectorAll('[data-copy]');
        buttons.forEach((btn) => {
            btn.addEventListener('click', async () => {
                const value = btn.getAttribute('data-copy');
                if (!value) return;

                try {
                    if (navigator.clipboard && window.isSecureContext) {
                        await navigator.clipboard.writeText(value);
                    } else {
                        const textarea = document.createElement('textarea');
                        textarea.value = value;
                        textarea.style.position = 'fixed';
                        textarea.style.opacity = '0';
                        document.body.appendChild(textarea);
                        textarea.select();
                        document.execCommand('copy');
                        textarea.remove();
                    }
                    showToast(`Copied: ${value}`);
                } catch {
                    showToast('Could not copy automatically.');
                }
            });
        });
    }

    function initContactForm() {
        const form = document.getElementById('contact-form');
        const note = document.getElementById('form-note');
        if (!form) return;

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const data = new FormData(form);
            const name = String(data.get('name') || '').trim();
            const email = String(data.get('email') || '').trim();
            const subject = String(data.get('subject') || '').trim();
            const message = String(data.get('message') || '').trim();

            const body = `Hi Shaffan,\n\n${message}\n\n—\n${name}\n${email}`;
            const mailtoUrl =
                `mailto:${CONTACT_EMAIL}` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(body)}`;

            window.location.href = mailtoUrl;

            if (note) {
                note.textContent = 'Email draft opened in your mail client. Thanks for reaching out!';
            }
            showToast('Opening your email client...');
        });
    }

    function initScrollReveal() {
        const items = document.querySelectorAll('.reveal');
        if (items.length === 0) return;

        if (!('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
        );

        items.forEach((el) => observer.observe(el));
    }

    function setCurrentYear() {
        const yearEl = document.getElementById('current-year');
        if (yearEl) {
            yearEl.textContent = String(new Date().getFullYear());
        }
    }

    let toastTimer = null;
    function showToast(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.hidden = true;
        }, 2600);
    }

    function safeStorageGet(key) {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    }

    function safeStorageSet(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch {
            /* ignore storage restrictions */
        }
    }
})();
