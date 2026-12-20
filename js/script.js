(() => {
    'use strict';

    const THEME_KEY = 'shaffan-portfolio-theme';

    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        initScrollProgress();
        initNavbar();
        initMobileDrawer();
        initConsoleTabs();
        initProjectFilters();
        initSpotlightCards();
        initCopyButtons();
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
                metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : '#070a0f');
            }
            if (toggleBtn) {
                toggleBtn.setAttribute(
                    'aria-label',
                    theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                );
            }
        };

        const saved = safeStorageGet(THEME_KEY);
        applyTheme(saved === 'light' || saved === 'dark' ? saved : 'dark');

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                safeStorageSet(THEME_KEY, next);
            });
        }
    }

    function initScrollProgress() {
        const bar = document.getElementById('scroll-progress');
        if (!bar) return;

        const update = () => {
            const doc = document.documentElement;
            const scrollable = doc.scrollHeight - doc.clientHeight;
            const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
            bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
        };

        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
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
                { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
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

    function initConsoleTabs() {
        const tabs = Array.from(document.querySelectorAll('.console-tab'));
        const panels = Array.from(document.querySelectorAll('[data-panel]'));
        if (tabs.length === 0 || panels.length === 0) return;

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.tab;
                tabs.forEach((other) => {
                    const active = other === tab;
                    other.classList.toggle('active', active);
                    other.setAttribute('aria-selected', String(active));
                });
                panels.forEach((panel) => {
                    panel.hidden = panel.dataset.panel !== target;
                });
            });
        });
    }

    function initProjectFilters() {
        const buttons = Array.from(document.querySelectorAll('.filter-btn'));
        const rows = Array.from(document.querySelectorAll('.project-row'));
        if (buttons.length === 0 || rows.length === 0) return;

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter || 'all';

                buttons.forEach((other) => {
                    const active = other === btn;
                    other.classList.toggle('active', active);
                    other.setAttribute('aria-selected', String(active));
                });

                rows.forEach((row) => {
                    const categories = (row.dataset.categories || '').split(/\s+/);
                    const matches = filter === 'all' || categories.includes(filter);
                    row.classList.toggle('is-hidden', !matches);
                    if (matches) {
                        row.classList.add('is-visible');
                    }
                });
            });
        });
    }

    function initSpotlightCards() {
        if (!window.matchMedia('(pointer: fine)').matches) return;
        const cards = document.querySelectorAll('.spotlight-card');

        cards.forEach((card) => {
            card.addEventListener('mousemove', (event) => {
                const rect = card.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                card.style.setProperty('--mx', `${x}px`);
                card.style.setProperty('--my', `${y}px`);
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
            { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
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
        }, 2400);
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
