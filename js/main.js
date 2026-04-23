document.addEventListener('DOMContentLoaded', () => {
    // Preloader and Page Reveal
    const preloader = document.getElementById('preloader');
    const content = document.querySelector('body');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                // Trigger content reveal
                document.body.classList.add('page-revealed');
            }, 1000);
        });
    }

    // Mouse Parallax for Hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        document.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
            heroContent.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
        });
    }

    // Initialize AOS
    AOS.init({
        duration: 1000,
        offset: 100,
        once: true,
        easing: 'ease-out-cubic'
    });

    // Custom Cursor
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.cursor-follower');
    if (cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            follower.style.transform = `translate3d(${e.clientX - 15}px, ${e.clientY - 15}px, 0)`;
        });

        document.querySelectorAll('a, button, .faq-question').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform += ' scale(2.5)';
                follower.style.transform += ' scale(1.5)';
                cursor.style.opacity = '0.5';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = cursor.style.transform.replace(' scale(2.5)', '');
                follower.style.transform = follower.style.transform.replace(' scale(1.5)', '');
                cursor.style.opacity = '1';
            });
        });
    }

    // Scroll Progress Indicator
    const scrollIndicator = document.getElementById('scrollIndicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            scrollIndicator.style.width = scrolled + "%";
        });
    }

    // Swipers
    if (document.querySelector('.heroSwiper')) {
        new Swiper('.heroSwiper', {
            loop: true,
            effect: 'fade',
            autoplay: { delay: 6000, disableOnInteraction: false },
            speed: 1500
        });
    }

    if (document.querySelector('.testimonialSwiper')) {
        new Swiper('.testimonialSwiper', {
            loop: true,
            autoplay: { delay: 5000 },
            pagination: { el: '.swiper-pagination', clickable: true },
            grabCursor: true
        });
    }

    // Sticky Navbar
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            if (navbar) navbar.classList.add('sticky');
            if (scrollTopBtn) scrollTopBtn.classList.add('active');
        } else {
            if (navbar) navbar.classList.remove('sticky');
            if (scrollTopBtn) scrollTopBtn.classList.remove('active');
        }
    });

    // Mobile Menu
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('.material-symbols-outlined');
            if (icon) icon.innerText = icon.innerText === 'menu' ? 'close' : 'menu';
        });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                item.classList.toggle('active');
                // Close others
                document.querySelectorAll('.faq-item').forEach(otherItem => {
                    if (otherItem !== item) otherItem.classList.remove('active');
                });
            });
        }
    });

    // Booking Modal
    const modal = document.getElementById('bookingModal');
    const openModalBtns = document.querySelectorAll('.open-booking');
    const closeModalBtn = document.querySelector('.close-modal');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Easter Countdown
    const countdown = () => {
        const countDate = new Date('April 3, 2026 00:00:00').getTime();
        const now = new Date().getTime();
        const gap = countDate - now;

        if (gap > 0) {
            const second = 1000, minute = second * 60, hour = minute * 60, day = hour * 24;
            const textDay = Math.floor(gap / day);
            const textHour = Math.floor((gap % day) / hour);
            const textMinute = Math.floor((gap % hour) / minute);
            const textSecond = Math.floor((gap % minute) / second);

            const updateText = (id, val) => {
                const el = document.getElementById(id);
                if (el) el.innerText = val < 10 ? '0' + val : val;
            };

            updateText('days', textDay);
            updateText('hours', textHour);
            updateText('minutes', textMinute);
            updateText('seconds', textSecond);
        }
    };
    setInterval(countdown, 1000);
    countdown();
});
