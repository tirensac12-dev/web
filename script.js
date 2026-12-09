document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Mobile Menu Toggle
       ========================================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.querySelector('header nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('nav-open');
            const isExpanded = nav.classList.contains('nav-open');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });

        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('nav-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ==========================================================================
       2. Smooth Scrolling for Anchor Links
       ========================================================================== */
    const anchorLinks = document.querySelectorAll('header nav a[href^="#"]');
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* ==========================================================================
       3. FAQ Accordion
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.closest('.faq-item');
            const isActive = faqItem.classList.contains('active');

            document.querySelectorAll('.faq-item.active').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });

            faqItem.classList.toggle('active', !isActive);
        });
    });

    /* ==========================================================================
       4. Back-to-Top Button
       ========================================================================== */
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ==========================================================================
       5. Real-Time Store Open/Closed Status Indicator
       ========================================================================== */
    const checkStoreStatus = () => {
        const physicalStoreSection = document.querySelector('.physical-store');
        if (!physicalStoreSection) return;

        const now = new Date();
        const day = now.getDay();
        const hour = now.getHours();
        const minute = now.getMinutes();
        const currentTime = hour + minute / 60;

        let isOpen = false;

        if (day >= 1 && day <= 4) {
            isOpen = currentTime >= 11.0 && currentTime < 21.0;
        } else if (day === 5 || day === 6) {
            isOpen = currentTime >= 11.0 && currentTime < 22.0;
        } else if (day === 0) {
            isOpen = currentTime >= 11.0 && currentTime < 20.0;
        }

        let statusBadge = document.getElementById('storeStatusBadge');
        if (!statusBadge) {
            statusBadge = document.createElement('span');
            statusBadge.id = 'storeStatusBadge';
            statusBadge.className = 'status-badge';
            const storeHeading = physicalStoreSection.querySelector('h3');
            if (storeHeading) {
                storeHeading.appendChild(statusBadge);
            }
        }

        if (isOpen) {
            statusBadge.textContent = ' — Open Now';
            statusBadge.classList.add('open');
            statusBadge.classList.remove('closed');
        } else {
            statusBadge.textContent = ' — Closed Now';
            statusBadge.classList.add('closed');
            statusBadge.classList.remove('open');
        }
    };

    checkStoreStatus();
});
