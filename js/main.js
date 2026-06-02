/* ==========================================================================
   SAFEE'S CATERING — MAIN.JS
   Nav, scroll reveal, counters, menu tabs, back-to-top, contact form.
   ========================================================================== */

/* ─── 1. NAV MODULE ──────────────────────────────────────────────────────── */

function initNav() {
  const header     = document.getElementById('site-header');
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  const closeBtn   = document.getElementById('mobile-nav-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav a');

  /* Highlight active page link */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* Hamburger toggle */
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  /* Close button inside mobile nav */
  if (closeBtn) {
    closeBtn.addEventListener('click', closeMobileNav);
  }

  /* Close on link click */
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  /* ESC key */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileNav();
  });

  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /* Header scroll state */
  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ─── 2. SCROLL REVEAL ───────────────────────────────────────────────────── */

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if (!revealEls.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

/* ─── 3. COUNTER MODULE ──────────────────────────────────────────────────── */

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el     = entry.target;
      const target = parseInt(el.dataset.counter, 10);
      const suffix = el.dataset.suffix || '';

      if (reducedMotion) {
        el.textContent = target + suffix;
        return;
      }

      animateCounter(el, target, suffix, 1800);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el, target, suffix, duration) {
  const start    = performance.now();
  const startVal = 0;

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = easeOutQuart(progress);
    const value    = Math.round(startVal + (target - startVal) * eased);

    el.textContent = value + suffix;

    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

/* ─── 4. MENU TABS (services.html) ──────────────────────────────────────── */

function initMenuTabs() {
  const tabsNav  = document.querySelector('.menu-tabs-nav');
  const panels   = document.querySelectorAll('.menu-tab-panel');
  if (!tabsNav) return;

  const buttons = tabsNav.querySelectorAll('.menu-tab-btn');

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => switchTab(idx, buttons, panels));

    /* Keyboard: arrow keys */
    btn.addEventListener('keydown', e => {
      let newIdx = idx;
      if (e.key === 'ArrowRight') newIdx = (idx + 1) % buttons.length;
      if (e.key === 'ArrowLeft')  newIdx = (idx - 1 + buttons.length) % buttons.length;
      if (newIdx !== idx) {
        buttons[newIdx].focus();
        switchTab(newIdx, buttons, panels);
      }
    });
  });
}

function switchTab(idx, buttons, panels) {
  buttons.forEach((b, i) => {
    b.classList.toggle('active', i === idx);
    b.setAttribute('aria-selected', i === idx);
  });
  panels.forEach((p, i) => {
    p.classList.toggle('active', i === idx);
  });
}

/* ─── 5. BACK TO TOP ─────────────────────────────────────────────────────── */

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── 6. CONTACT FORM ────────────────────────────────────────────────────── */

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const msgEl  = document.getElementById('message');
  const charEl = document.querySelector('.char-count');

  /* Char counter */
  if (msgEl && charEl) {
    msgEl.addEventListener('input', () => {
      charEl.textContent = msgEl.value.length + ' / 500';
    });
  }

  /* Set date to today by default */
  const dateInput = document.getElementById('event-date');
  if (dateInput) {
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    dateInput.min = todayStr;
    dateInput.value = todayStr;
  }

  /* Real-time validation on blur */
  const fields = form.querySelectorAll('input, select, textarea');
  fields.forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.closest('.form-group').classList.contains('has-error')) {
        validateField(field);
      }
    });
  });

  /* CAPTCHA */
  initCaptcha();

  form.addEventListener('submit', submitForm);
}

/* ─── 6b. ROBOT CHECKBOX CAPTCHA ────────────────────────────────────────── */

function initCaptcha() {
  const cb  = document.getElementById('captcha-checkbox');
  const box = document.getElementById('captcha-box');
  if (!cb || !box) return;

  /* Clicking anywhere on the box toggles the checkbox */
  box.addEventListener('click', e => {
    if (e.target !== cb) cb.click();
  });

  cb.addEventListener('change', () => {
    const errEl = document.getElementById('captcha-error');
    const group = cb.closest('.form-group');
    if (cb.checked) {
      if (errEl) errEl.textContent = '';
      if (group) group.classList.remove('has-error');
    }
  });
}

function validateCaptcha() {
  const cb    = document.getElementById('captcha-checkbox');
  const errEl = document.getElementById('captcha-error');
  const group = cb ? cb.closest('.form-group') : null;
  const error = cb && cb.checked ? '' : 'Please confirm you are not a robot.';

  if (group) group.classList.toggle('has-error', !!error);
  if (errEl) errEl.textContent = error;

  return !error;
}

function validateField(field) {
  const group = field.closest('.form-group');
  const errorEl = group ? group.querySelector('.form-error') : null;
  let error = '';

  const val = field.value.trim();

  if (field.id === 'name') {
    if (!val)          error = 'Full name is required.';
    else if (val.length < 2) error = 'Name must be at least 2 characters.';
  }

  if (field.id === 'phone') {
    if (!val)                     error = 'Phone number is required.';
    else if (!/^\+?[\d\s\-]{10,}$/.test(val)) error = 'Enter a valid 10-digit mobile number.';
  }

  if (field.id === 'email') {
    if (!val)                  error = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) error = 'Enter a valid email address.';
  }


  if (field.id === 'event-date') {
    if (!val) error = 'Event date is required.';
  }

  if (field.id === 'guests' && val) {
    const n = parseInt(val, 10);
    if (isNaN(n) || n < 1) error = 'Please enter a valid guest count.';
  }

  if (group) group.classList.toggle('has-error', !!error);
  if (errorEl) errorEl.textContent = error;

  return !error;
}

function validateForm() {
  const form   = document.getElementById('contact-form');
  const fields = form.querySelectorAll('input[required], select[required]');
  let valid    = true;

  fields.forEach(field => {
    if (field.id === 'captcha-input') return; // handled separately
    if (!validateField(field)) valid = false;
  });

  if (!validateCaptcha()) valid = false;

  return valid;
}

async function submitForm(e) {
  e.preventDefault();

  if (!validateForm()) return;

  const btn    = document.getElementById('submit-btn');
  const errMsg = document.getElementById('form-error-msg');

  if (btn) btn.classList.add('loading');
  if (errMsg) errMsg.style.display = 'none';

  const name      = (document.getElementById('name')?.value || '').trim();
  const phone     = (document.getElementById('phone')?.value || '').trim();
  const email     = (document.getElementById('email')?.value || '').trim();
  const eventType = (document.getElementById('event-type')?.value || '').trim();
  const eventDate = (document.getElementById('event-date')?.value || '').trim();
  const guests    = (document.getElementById('guests')?.value || '').trim();
  const message   = (document.getElementById('message')?.value || '').trim();

  try {
    const res = await fetch('https://formspree.io/f/xnjrykjg', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name, phone, email,
        event_type: eventType,
        event_date: eventDate,
        guests,
        message: message || '(none)',
        _subject: 'New Catering Inquiry — ' + eventType + ' from ' + name
      })
    });

    if (res.ok) {
      showSuccessModal(name);
      document.getElementById('contact-form')?.reset();
      const charEl = document.querySelector('.char-count');
      if (charEl) charEl.textContent = '0 / 500';
    } else {
      throw new Error('Server error');
    }
  } catch {
    if (errMsg) errMsg.style.display = 'block';
  } finally {
    if (btn) btn.classList.remove('loading');
  }
}

function showSuccessModal(name) {
  const modal = document.getElementById('success-modal');
  const nameEl = document.getElementById('modal-name');
  if (!modal) return;
  if (nameEl) nameEl.textContent = name ? name.split(' ')[0] : 'there';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSuccessModal() {
  const modal = document.getElementById('success-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── 7. THEME TOGGLE ────────────────────────────────────────────────────── */

function initThemeToggle() {
  /* Apply saved theme immediately (also applied inline in <head> to avoid flash) */
  const saved = localStorage.getItem('safee-theme') || 'dark';
  applyTheme(saved, false);

  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark', true);
  });
}

function applyTheme(theme, animate) {
  const root = document.documentElement;

  if (animate) {
    root.style.transition = 'background-color 0.4s ease, color 0.4s ease';
    setTimeout(() => { root.style.transition = ''; }, 500);
  }

  root.setAttribute('data-theme', theme);
  localStorage.setItem('safee-theme', theme);

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }
}

/* ─── 8. INIT ALL ────────────────────────────────────────────────────────── */

/* Apply theme before DOM ready to prevent flash of wrong theme */
(function() {
  const saved = localStorage.getItem('safee-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNav();
  initScrollReveal();
  initCounters();
  initMenuTabs();
  initBackToTop();
  initContactForm();
  initLightbox();
  initGalleryFilter();
  initWhySwiper();
});

/* ─── WHY SWIPER ──────────────────────────────────────────────────────────── */

function initWhySwiper() {
  if (!document.querySelector('.why-swiper')) return;
  new Swiper('.why-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.why-pagination',
      clickable: true,
    },
    navigation: {
      prevEl: '.why-prev',
      nextEl: '.why-next',
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
      1280: {
        slidesPerView: 4,
        spaceBetween: 24,
      },
    },
  });
}

/* ─── LIGHTBOX ────────────────────────────────────────────────────────────── */

function initLightbox() {
  const backdrop = document.getElementById('lightbox');
  if (!backdrop) return;

  const img     = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn  = document.getElementById('lightbox-prev');
  const nextBtn  = document.getElementById('lightbox-next');

  let items = [];
  let current = 0;

  function open(index) {
    current = index;
    const item = items[current];
    img.src = item.src;
    img.alt = item.alt || '';
    caption.textContent = item.caption || '';
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    prevBtn.style.display = items.length > 1 ? '' : 'none';
    nextBtn.style.display = items.length > 1 ? '' : 'none';
  }

  function close() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { img.src = ''; }, 400);
  }

  function show(offset) {
    current = (current + offset + items.length) % items.length;
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = items[current].src;
      img.alt = items[current].alt || '';
      caption.textContent = items[current].caption || '';
      img.style.opacity = '1';
    }, 160);
  }

  function buildItems() {
    items = Array.from(document.querySelectorAll('[data-lightbox]')).map(el => ({
      src:     el.dataset.src || el.querySelector('img')?.src || '',
      alt:     el.querySelector('img')?.alt || '',
      caption: el.dataset.caption || '',
    }));
  }

  buildItems();

  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-lightbox]');
    if (trigger) {
      buildItems();
      const idx = Array.from(document.querySelectorAll('[data-lightbox]')).indexOf(trigger);
      open(idx >= 0 ? idx : 0);
    }
  });

  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  prevBtn.addEventListener('click', e => { e.stopPropagation(); show(-1); });
  nextBtn.addEventListener('click', e => { e.stopPropagation(); show(1); });

  document.addEventListener('keydown', e => {
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape')      close();
    if (e.key === 'ArrowLeft')   show(-1);
    if (e.key === 'ArrowRight')  show(1);
  });

  img.style.transition = 'opacity 0.16s ease';
}

/* ─── GALLERY PAGE FILTER ─────────────────────────────────────────────────── */

function initGalleryFilter() {
  const btns  = document.querySelectorAll('.gallery-filter-btn');
  const cards = document.querySelectorAll('.gallery-event-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

/* ─── 9. MENU PDF GENERATOR ──────────────────────────────────────────────── */

function generateMenuPDF() {
  const btn = document.getElementById('download-menu-btn');
  if (btn) { btn.textContent = 'Opening…'; btn.disabled = true; }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>Safee's Catering — Full Menu</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=Inter:wght@400;500;600;700&display=swap');
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:'Inter',Arial,sans-serif;background:#fff;color:#1a1208;-webkit-print-color-adjust:exact;print-color-adjust:exact;}

  /* ── Header (gold band) ── */
  .header{background:linear-gradient(135deg,#b87a20 0%,#e8a83a 45%,#c88a2d 100%);padding:28px 48px 22px;text-align:center;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  .header-logo{font-family:'Playfair Display',Georgia,serif;font-size:32px;font-weight:700;color:#fff;letter-spacing:3px;text-transform:uppercase;text-shadow:0 2px 6px rgba(0,0,0,0.25);}
  .header-tagline{font-size:11px;color:rgba(255,255,255,0.9);letter-spacing:4px;text-transform:uppercase;margin-top:4px;}
  .header-contact{margin-top:10px;font-size:11px;color:#fff;font-weight:600;}

  /* ── Title bar (dark band) ── */
  .title-bar{background:#1a1208;text-align:center;padding:14px 48px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  .title-bar-main{font-family:'Playfair Display',Georgia,serif;font-size:20px;color:#e8a83a;letter-spacing:5px;text-transform:uppercase;}
  .title-bar-sub{font-size:9px;color:rgba(255,255,255,0.65);letter-spacing:2.5px;text-transform:uppercase;margin-top:4px;}

  /* ── Services strip ── */
  .intro{display:flex;justify-content:center;background:#f9f4ec;border-bottom:2px solid #e8c56a;flex-wrap:wrap;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  .intro-item{flex:1;min-width:120px;text-align:center;padding:12px 8px;border-right:1px solid #e8c56a;font-size:9px;color:#7a5c1e;letter-spacing:1.5px;text-transform:uppercase;}
  .intro-item:last-child{border-right:none;}
  .intro-item strong{display:block;font-size:12px;color:#1a1208;font-weight:700;letter-spacing:0;margin-bottom:2px;font-family:'Playfair Display',Georgia,serif;}

  /* ── Two-column grid ── */
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:20px 24px;padding:24px 36px 20px;background:#fff;}

  /* ── Category block ── */
  .cat{break-inside:avoid;}
  .cat-head{display:flex;align-items:center;gap:8px;background:#1a1208;padding:8px 12px;border-radius:4px;margin-bottom:10px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  .cat-emoji{font-size:13px;line-height:1;}
  .cat-title{font-family:'Playfair Display',Georgia,serif;font-size:11.5px;font-weight:700;color:#e8c56a;text-transform:uppercase;letter-spacing:2px;}

  /* ── Sub-heading inside category ── */
  .sub-head{font-size:9px;color:#8a5e10;letter-spacing:2px;text-transform:uppercase;font-weight:700;margin:10px 0 5px;padding-bottom:3px;border-bottom:1.5px solid #e8c56a;}

  /* ── Item list ── */
  .items{list-style:none;padding:0;}
  .items li{font-size:10.5px;color:#2a1e0a;font-weight:500;padding:4px 0 4px 15px;border-bottom:1px solid #f0e8d8;position:relative;line-height:1.45;}
  .items li:last-child{border-bottom:none;}
  .items li::before{content:"◆";position:absolute;left:0;font-size:5px;color:#c88a2d;top:8px;}

  /* ── Signature badge ── */
  .signature{background:#fffbf0;border:1px solid #e8c56a;border-radius:4px;padding:5px 10px;margin-top:6px;font-size:8.5px;color:#8a5e10;text-align:center;letter-spacing:0.5px;font-style:italic;font-weight:600;}

  /* ── Full-width block ── */
  .full{grid-column:1/-1;}

  /* ── Pill tags (ice cream) ── */
  .pills{display:flex;flex-wrap:wrap;gap:5px;padding-top:6px;}
  .pill{background:#fffbf0;border:1px solid #e8c56a;border-radius:20px;padding:3px 10px;font-size:9.5px;color:#2a1e0a;font-weight:500;}

  /* ── Our Promise strip ── */
  .promise{grid-column:1/-1;display:flex;background:#1a1208;border-radius:6px;overflow:hidden;margin-top:4px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  .promise-item{flex:1;text-align:center;padding:11px 8px;border-right:1px solid rgba(232,197,106,0.2);font-size:8.5px;color:rgba(255,255,255,0.6);letter-spacing:1px;text-transform:uppercase;}
  .promise-item:last-child{border-right:none;}
  .promise-item strong{display:block;color:#e8a83a;font-size:11px;font-weight:700;margin-bottom:2px;letter-spacing:0;}

  /* ── Footer ── */
  .footer{background:#1a1208;padding:12px 48px;display:flex;justify-content:space-between;align-items:center;margin-top:2px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}
  .footer-l{font-size:8.5px;color:rgba(255,255,255,0.55);letter-spacing:0.5px;}
  .footer-r{font-size:8.5px;color:#e8a83a;font-weight:700;letter-spacing:0.5px;}

  @media print{
    body{margin:0;}
    .cat{page-break-inside:avoid;}
    @page{margin:0;size:A4;}
  }
</style>
</head>
<body>

<div class="header">
  <div class="header-logo">Safee's Catering</div>
  <div class="header-tagline">Celebrations Made Affordable</div>
  <div class="header-contact">+91 9994389113 &nbsp;|&nbsp; +91 8072150338 &nbsp;|&nbsp; Podhanur, Coimbatore, Tamil Nadu</div>
</div>

<div class="title-bar">
  <div class="title-bar-main">Our Catering Menu</div>
  <div class="title-bar-sub">With 8+ Years of Experience &nbsp;&#9670;&nbsp; 4000+ Happy Orders &nbsp;&#9670;&nbsp; FSSAI Lic. No. 22425566000021</div>
</div>

<div class="intro">
  <div class="intro-item"><strong>Wedding Catering</strong>Our Speciality</div>
  <div class="intro-item"><strong>Corporate Events</strong>Served Fresh</div>
  <div class="intro-item"><strong>Birthday &amp; Family</strong>Functions</div>
  <div class="intro-item"><strong>Photography &amp;</strong>Decorations</div>
</div>

<div class="grid">

  <!-- Welcome Drinks -->
  <div class="cat">
    <div class="cat-head"><span class="cat-emoji">🥤</span><span class="cat-title">Welcome Drinks</span></div>
    <ul class="items">
      <li>Muskmelon</li>
      <li>Watermelon</li>
      <li>Lemon Mint</li>
      <li>Italian Grape</li>
      <li>Rose Milk</li>
      <li>Elaneer Sarbath</li>
      <li>Nongu Paal</li>
      <li>Milkshakes</li>
    </ul>
  </div>

  <!-- Veg Starters -->
  <div class="cat">
    <div class="cat-head"><span class="cat-emoji">🥗</span><span class="cat-title">Veg Starters</span></div>
    <ul class="items">
      <li>Chilli Glazed Paneer</li>
      <li>Chilli Glazed Tofu</li>
      <li>Chilli Mushroom</li>
      <li>Cauliflower Chilli</li>
      <li>Steamed Cauliflower (Seasoned)</li>
      <li>Cauliflower Manchurian</li>
      <li>Mushroom Pepper Fry</li>
    </ul>
  </div>

  <!-- Veg Rice Varieties -->
  <div class="cat">
    <div class="cat-head"><span class="cat-emoji">🍚</span><span class="cat-title">Veg Rice Varieties</span></div>
    <ul class="items">
      <li>Vegetable Biryani</li>
      <li>Mushroom Biryani</li>
      <li>Veg Fried Rice</li>
      <li>Ghee Rice</li>
      <li>Vegetable Pulao</li>
      <li>Jeera Rice</li>
      <li>Paneer Biryani</li>
      <li>White Rice (Sambar + Rasam + Buttermilk) &amp; Curry Varieties</li>
    </ul>
  </div>

  <!-- Veg Gravy -->
  <div class="cat">
    <div class="cat-head"><span class="cat-emoji">🥘</span><span class="cat-title">Veg Gravy</span></div>
    <ul class="items">
      <li>Mixed Vegetable Gravy</li>
      <li>Mushroom Gravy</li>
      <li>Paneer Butter Masala</li>
      <li>Paneer Tikka Masala</li>
      <li>Kadai Paneer</li>
      <li>Shahi Paneer</li>
      <li>Aloo Gobi Masala</li>
      <li>Malai Kofta</li>
      <li>Cauliflower Manchurian (Semi Gravy)</li>
    </ul>
  </div>

  <!-- Non-Veg Starters -->
  <div class="cat">
    <div class="cat-head"><span class="cat-emoji">🍗</span><span class="cat-title">Non-Veg Starters</span></div>
    <ul class="items">
      <li>Chicken 65</li>
      <li>Chicken Tikka</li>
      <li>Tandoori Chicken</li>
      <li>Malai Chicken Tikka</li>
      <li>Hariyali Chicken Tikka</li>
      <li>Chicken Franky</li>
    </ul>
    <div class="sub-head">Fish Varieties</div>
    <ul class="items">
      <li>Fish Fry</li>
      <li>Fish Fingers</li>
    </ul>
  </div>

  <!-- Non-Veg Rice / Biryani -->
  <div class="cat">
    <div class="cat-head"><span class="cat-emoji">⭐</span><span class="cat-title">Non-Veg Rice</span></div>
    <ul class="items">
      <li>Chicken Fried Rice</li>
      <li>Egg Fried Rice</li>
    </ul>
    <div class="sub-head">Biryani — Our Signature Dish</div>
    <ul class="items">
      <li>Keeranur Style Chicken Biryani</li>
      <li>Mutton Biryani</li>
      <li>Kerala Thalassery Biryani</li>
    </ul>
    <div class="signature">Slow-cooked, authentic Keeranur-style recipe</div>
  </div>

  <!-- Non-Veg Gravy -->
  <div class="cat">
    <div class="cat-head"><span class="cat-emoji">🍲</span><span class="cat-title">Non-Veg Gravy</span></div>
    <ul class="items">
      <li>Butter Chicken Gravy</li>
      <li>Pepper Chicken Gravy</li>
      <li>Chicken Chukka</li>
      <li>Chicken Chinthamani</li>
      <li>Chicken Manchurian (Semi Gravy)</li>
      <li>Chicken Tikka Masala</li>
      <li>Mutton Gravy</li>
      <li>Egg Gravy</li>
    </ul>
  </div>

  <!-- Desserts & Snacks -->
  <div class="cat">
    <div class="cat-head"><span class="cat-emoji">🍮</span><span class="cat-title">Desserts</span></div>
    <ul class="items">
      <li>Fruit Salad</li>
      <li>Chocolate Fountain</li>
      <li>Cotton Candy</li>
      <li>Cake Varieties</li>
    </ul>
    <div class="sub-head">Snacks Counter</div>
    <ul class="items">
      <li>Popcorn</li>
      <li>Fried Snacks</li>
      <li>Chat Items</li>
      <li>Petti Kadai</li>
    </ul>
  </div>

  <!-- Ice Cream — full width -->
  <div class="cat full">
    <div class="cat-head"><span class="cat-emoji">🍨</span><span class="cat-title">Ice Cream</span></div>
    <div class="pills">
      <span class="pill">French Vanilla</span>
      <span class="pill">Strawberry Plain</span>
      <span class="pill">Butterscotch</span>
      <span class="pill">Mango Butterscotch</span>
      <span class="pill">Nuts Chocolate</span>
      <span class="pill">Strawberry Jelly</span>
      <span class="pill">Mango Jelly</span>
      <span class="pill">Pulpy Mango</span>
      <span class="pill">Roasted Almond</span>
      <span class="pill">Spanish Delight</span>
      <span class="pill">Black Current</span>
      <span class="pill">Fig &amp; Honey</span>
      <span class="pill">Tiramisu</span>
      <span class="pill">Pistachio</span>
      <span class="pill">Paan</span>
      <span class="pill">Lychee</span>
      <span class="pill">Jackfruit</span>
      <span class="pill">Tender Coconut</span>
      <span class="pill">Cadbury Choco</span>
      <span class="pill">Black Forest</span>
      <span class="pill">Lotus Biscoff</span>
      <span class="pill">Persian Saffron &amp; Pistachio</span>
    </div>
  </div>

  <!-- Beeda -->
  <div class="cat full">
    <div class="cat-head"><span class="cat-emoji">🌿</span><span class="cat-title">Beeda</span></div>
    <div class="pills">
      <span class="pill">Normal Sweet Beeda</span>
      <span class="pill">Ice Beeda</span>
      <span class="pill">Calcutta Beeda</span>
      <span class="pill">Dates Beeda</span>
      <span class="pill">Fire Beeda</span>
    </div>
  </div>

  <!-- Our Promise -->
  <div class="promise">
    <div class="promise-item"><strong>Delicious Food</strong>Every Plate</div>
    <div class="promise-item"><strong>Affordable</strong>Pricing</div>
    <div class="promise-item"><strong>Reliable</strong>Service</div>
    <div class="promise-item"><strong>Celebrations</strong>Treated Like Our Own</div>
  </div>

</div>

<div class="footer">
  <div class="footer-l">FSSAI Lic. No. 22425566000021 &nbsp;|&nbsp; Podhanur, Coimbatore, Tamil Nadu</div>
  <div class="footer-r">safeescatering.com &nbsp;|&nbsp; +91 9994389113 &nbsp;|&nbsp; +91 8072150338</div>
</div>

<script>window.onload=function(){window.print();}</script>
</body>
</html>`;

  const win = window.open('', '_blank');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
  } else {
    alert('Please allow pop-ups for this site, then click Download again.');
  }

  if (btn) { btn.innerHTML = '&#11123; PDF'; btn.disabled = false; }
}
