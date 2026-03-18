document.addEventListener('DOMContentLoaded', () => {

    /* ========== Custom Cursor ========== */
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    /* ========== Mobile Nav ========== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const spans = hamburger.querySelectorAll('span');
        if (navLinks.classList.contains('open')) {
            spans[0].style.transform = 'translateY(7px) rotate(45deg)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
            spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        });
    });

    /* ========== Sticky Header on Scroll ========== */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    });

    /* ========== Active Nav Link on Scroll ========== */
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        sections.forEach(sec => {
            const sTop = sec.offsetTop - 120;
            const sHeight = sec.offsetHeight;
            const id = sec.getAttribute('id');
            const navEl = document.querySelector(`.nav-link[href="#${id}"]`);
            if (navEl) {
                if (scrollY >= sTop && scrollY < sTop + sHeight) {
                    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                    navEl.classList.add('active');
                }
            }
        });
    });

    /* ========== Scroll Animations ========== */
    const animEls = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Trigger skill bars if inside skills section
                const bars = entry.target.querySelectorAll('.bar-fill');
                bars.forEach(bar => {
                    const target = bar.style.getPropertyValue('--target-width');
                    bar.style.width = target;
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    animEls.forEach(el => observer.observe(el));

    /* ========== Skill Bar Trigger via Section Observer ========== */
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const skillObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                document.querySelectorAll('.bar-fill').forEach(bar => {
                    bar.style.width = bar.style.getPropertyValue('--target-width');
                });
                skillObserver.disconnect();
            }
        }, { threshold: 0.2 });
        skillObserver.observe(skillsSection);
    }

    /* ========== Typewriter Effect ========== */
    const texts = [
        'Modern Web Apps.',
        'REST APIs.',
        'Beautiful UIs.',
        'Scalable Systems.',
    ];
    const typeEl = document.getElementById('typewriter');
    if (typeEl) {
        let ti = 0, ci = 0, isDeleting = false;

        function type() {
            const current = texts[ti];
            if (!isDeleting) {
                typeEl.textContent = current.slice(0, ++ci);
                if (ci === current.length) { isDeleting = true; return setTimeout(type, 1800); }
            } else {
                typeEl.textContent = current.slice(0, --ci);
                if (ci === 0) { isDeleting = false; ti = (ti + 1) % texts.length; }
            }
            setTimeout(type, isDeleting ? 60 : 90);
        }
        type();
    }

    /* ========== Smooth offset scroll ========== */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        });
    });

    /* ========== Contact Form ========== */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
            btn.disabled = true;
            setTimeout(() => {
                btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 3000);
        });
    }
});
