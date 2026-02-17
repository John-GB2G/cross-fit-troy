/* ============================================
   CROSSFIT TROY — JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ---- Cached DOM ----
  const nav         = document.getElementById('nav');
  const navToggle   = document.getElementById('navToggle');
  const navMenu     = document.getElementById('navMenu');
  const navLinks    = document.querySelectorAll('.nav__link');
  const sections    = document.querySelectorAll('section[id]');
  const reveals     = document.querySelectorAll('.reveal');
  const statNumbers = document.querySelectorAll('.hero__stat-number[data-target]');
  const scheduleTabs= document.querySelectorAll('.schedule__tab');
  const scheduleDays= document.querySelectorAll('.schedule__day');
  const contactForm = document.getElementById('contactForm');
  const particles   = document.getElementById('heroParticles');

  // ============================================
  // 1. STICKY NAV
  // ============================================
  let lastScroll = 0;
  function handleScroll() {
    const scrollY = window.scrollY;
    nav.classList.toggle('scrolled', scrollY > 50);
    lastScroll = scrollY;
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ============================================
  // 2. MOBILE MENU
  // ============================================
  function toggleMenu() {
    const isOpen = navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  navToggle.addEventListener('click', toggleMenu);

  // Close on link click
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) toggleMenu();
    });
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) toggleMenu();
  });

  // ============================================
  // 3. ACTIVE NAV LINK ON SCROLL
  // ============================================
  function setActiveNav() {
    const scrollY = window.scrollY + 120;
    let currentId = '';

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }
  window.addEventListener('scroll', setActiveNav, { passive: true });

  // ============================================
  // 4. SCROLL REVEAL (Intersection Observer)
  // ============================================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));

  // ============================================
  // 5. ANIMATED COUNTERS
  // ============================================
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;

    statNumbers.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      function update() {
        current += step;
        if (current >= target) {
          el.textContent = target;
          return;
        }
        el.textContent = Math.floor(current);
        requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.hero__stats');
  if (statsSection) statsObserver.observe(statsSection);

  // ============================================
  // 6. HERO PARTICLES
  // ============================================
  function createParticles() {
    if (!particles) return;

    const count = window.innerWidth < 768 ? 12 : 25;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.classList.add('hero__particle');

      const size = Math.random() * 4 + 1;
      const left = Math.random() * 100;
      const duration = Math.random() * 15 + 10;
      const delay = Math.random() * 15;
      const hue = Math.random() > 0.5 ? '0' : '20';

      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        background: hsla(${hue}, 80%, 55%, ${Math.random() * 0.5 + 0.2});
        box-shadow: 0 0 ${size * 3}px hsla(${hue}, 80%, 55%, .3);
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;
      particles.appendChild(particle);
    }
  }
  createParticles();

  // ============================================
  // 7. SCHEDULE TABS
  // ============================================
  scheduleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const day = tab.dataset.day;

      // Update tabs
      scheduleTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Update panels
      scheduleDays.forEach(panel => {
        const isActive = panel.dataset.day === day;
        panel.classList.toggle('active', isActive);
        panel.hidden = !isActive;
      });
    });
  });

  // ============================================
  // 8. CONTACT FORM VALIDATION
  // ============================================
  function validateField(input, errorEl, rules) {
    const value = input.value.trim();
    let message = '';

    if (rules.required && !value) {
      message = `${rules.label} is required`;
    } else if (rules.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = 'Please enter a valid email';
    } else if (rules.phone && value && !/^[\d\s()+\-]{7,}$/.test(value)) {
      message = 'Please enter a valid phone number';
    }

    errorEl.textContent = message;
    input.classList.toggle('error', !!message);
    return !message;
  }

  if (contactForm) {
    const fields = {
      name:    { el: document.getElementById('formName'),    err: document.getElementById('nameError'),    rules: { required: true, label: 'Name' } },
      email:   { el: document.getElementById('formEmail'),   err: document.getElementById('emailError'),   rules: { required: true, email: true, label: 'Email' } },
      phone:   { el: document.getElementById('formPhone'),   err: document.getElementById('phoneError'),   rules: { phone: true, label: 'Phone' } },
      message: { el: document.getElementById('formMessage'), err: document.getElementById('messageError'), rules: { required: true, label: 'Message' } },
    };

    // Live validation
    Object.values(fields).forEach(({ el, err, rules }) => {
      el.addEventListener('blur', () => validateField(el, err, rules));
      el.addEventListener('input', () => {
        if (el.classList.contains('error')) validateField(el, err, rules);
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let valid = true;
      Object.values(fields).forEach(({ el, err, rules }) => {
        if (!validateField(el, err, rules)) valid = false;
      });

      if (!valid) return;

      // Show success (no real backend)
      const btnText = contactForm.querySelector('.btn__text');
      const btnLoader = contactForm.querySelector('.btn__loader');
      const success = document.getElementById('formSuccess');

      btnText.hidden = true;
      btnLoader.hidden = false;

      setTimeout(() => {
        btnText.hidden = false;
        btnLoader.hidden = true;
        success.hidden = false;
        contactForm.reset();

        // Clear errors
        Object.values(fields).forEach(({ el, err }) => {
          err.textContent = '';
          el.classList.remove('error');
        });

        // Hide success after 5s
        setTimeout(() => { success.hidden = true; }, 5000);
      }, 1200);
    });
  }

  // ============================================
  // 9. SMOOTH SCROLL (fallback for older browsers)
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ============================================
  // 10. STREAMFIT INTEGRATION
  // ============================================
  // Configuration — fill these in once you have your StreamFit account
  const STREAMFIT_CONFIG = {
    enabled: false,                    // Set to true once StreamFit is connected
    gymId: 'YOUR_GYM_ID',             // Your StreamFit gym ID
    memberPortalUrl: '',               // e.g. https://app.streamfit.com/portal/your-gym
    bookTrialUrl: '',                  // e.g. https://app.streamfit.com/book/your-gym/trial
    signupBaseUrl: '',                 // e.g. https://app.streamfit.com/signup/your-gym
    scheduleWidgetId: '',              // Widget ID for embedded schedule
    leadCaptureEndpoint: '',           // API endpoint for lead capture (Engage)
  };

  function initStreamFit() {
    if (!STREAMFIT_CONFIG.enabled) return;

    // --- Member Login ---
    const loginLink = document.getElementById('streamfitLogin');
    if (loginLink && STREAMFIT_CONFIG.memberPortalUrl) {
      loginLink.href = STREAMFIT_CONFIG.memberPortalUrl;
      loginLink.target = '_blank';
      loginLink.rel = 'noopener noreferrer';
    }

    // --- Book Trial buttons ---
    document.querySelectorAll('[data-streamfit="book-trial"]').forEach(btn => {
      if (STREAMFIT_CONFIG.bookTrialUrl) {
        btn.href = STREAMFIT_CONFIG.bookTrialUrl;
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
      }
    });

    // --- Signup / Plan buttons ---
    document.querySelectorAll('[data-streamfit="signup"]').forEach(btn => {
      if (STREAMFIT_CONFIG.signupBaseUrl) {
        const plan = btn.dataset.plan || '';
        btn.href = `${STREAMFIT_CONFIG.signupBaseUrl}?plan=${plan}`;
        btn.target = '_blank';
        btn.rel = 'noopener noreferrer';
      }
    });

    // --- Live Schedule Widget ---
    const widgetContainer = document.getElementById('streamfitSchedule');
    const staticSchedule  = document.getElementById('staticSchedule');
    if (widgetContainer && STREAMFIT_CONFIG.scheduleWidgetId) {
      // Hide the static fallback, show the live widget
      if (staticSchedule) staticSchedule.hidden = true;
      widgetContainer.hidden = false;

      // StreamFit typically injects via a script or iframe.
      // Option A: iframe embed
      const iframe = document.createElement('iframe');
      iframe.src = `https://app.streamfit.com/widget/schedule/${STREAMFIT_CONFIG.scheduleWidgetId}`;
      iframe.width = '100%';
      iframe.style.minHeight = '500px';
      iframe.style.border = 'none';
      iframe.style.borderRadius = 'var(--radius-lg)';
      iframe.title = 'CrossFit Troy Class Schedule';
      iframe.loading = 'lazy';
      widgetContainer.innerHTML = '';
      widgetContainer.appendChild(iframe);
    }

    // --- Lead Capture: pipe contact form to StreamFit Engage ---
    if (contactForm && STREAMFIT_CONFIG.leadCaptureEndpoint) {
      contactForm.addEventListener('streamfit:submit', (e) => {
        const formData = e.detail;
        fetch(STREAMFIT_CONFIG.leadCaptureEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            preferred_class: formData.preferred_class,
            message: formData.message,
            source: 'website-contact-form',
          }),
        }).catch(() => {
          // Silently fail — form already showed success to user
        });
      });
    }
  }

  // Hook into the existing form submit to also fire StreamFit lead capture
  if (contactForm) {
    const originalSubmitHandler = contactForm.onsubmit;
    contactForm.addEventListener('submit', () => {
      if (!STREAMFIT_CONFIG.enabled || !STREAMFIT_CONFIG.leadCaptureEndpoint) return;

      const formData = Object.fromEntries(new FormData(contactForm));
      contactForm.dispatchEvent(new CustomEvent('streamfit:submit', { detail: formData }));
    });
  }

  initStreamFit();
});
