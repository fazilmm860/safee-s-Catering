/* ==========================================================================
   SAFEE'S CATERING — HERO SEQUENCE
   Scroll-driven frame animation: 220 PNG frames mapped to scroll progress.
   ========================================================================== */

/* ─── CONFIGURATION ─────────────────────────────────────────────────────── */

const FRAME_PATH      = 'assets/hero/';
const FRAME_PREFIX    = 'ezgif-frame-';
const FRAME_EXTENSION = '.png';
const TOTAL_FRAMES    = 220;

/* ─── SCROLL TEXT STATES ─────────────────────────────────────────────────── */

const HERO_STATES = [
  {
    threshold: 0,
    eyebrow:  'Tamil Nadu Tradition',
    title:    'The Art of Dum Biriyani',
    subtitle: 'Slow-cooked with tradition, sealed with aroma, served with pride.'
  },
  {
    threshold: 0.22,
    eyebrow:  'Our Craft',
    title:    'Sealed for Aroma',
    subtitle: 'Every grain absorbs the richness of authentic dum cooking.'
  },
  {
    threshold: 0.45,
    eyebrow:  'Celebrations',
    title:    'Crafted for Every Occasion',
    subtitle: 'Premium biriyani catering for weddings, events, and family gatherings.'
  },
  {
    threshold: 0.68,
    eyebrow:  'Our Promise',
    title:    'Served Hot. Served Fresh.',
    subtitle: 'From our dum pot to your guests — unmatched flavour, every time.'
  },
  {
    threshold: 0.88,
    eyebrow:  'Podhanur, Coimbatore',
    title:    "Safee's Catering",
    subtitle: 'Tamil Nadu biriyani specialists for unforgettable occasions.'
  }
];

/* ─── STATE ──────────────────────────────────────────────────────────────── */

let images        = [];
let loadedCount   = 0;
let currentFrame  = 0;
let currentState  = 0;
let rafId         = null;
let pendingDraw   = false;
let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── DOM REFS ───────────────────────────────────────────────────────────── */

let canvas, ctx, heroWrapper, heroLoading, progressFill;
let heroEyebrow, heroTitle, heroSubtitle;

/* ─── UTILITIES ──────────────────────────────────────────────────────────── */

function zeroPad(n, width) {
  const s = String(n);
  return s.padStart(width, '0');
}

function buildPath(index) {
  return FRAME_PATH + FRAME_PREFIX + zeroPad(index + 1, 3) + FRAME_EXTENSION;
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

/* ─── CANVAS ─────────────────────────────────────────────────────────────── */

function resizeCanvas() {
  if (!canvas) return;
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  if (images[currentFrame] && images[currentFrame].complete) {
    drawFrame(currentFrame);
  }
}

function drawFrame(index) {
  if (!ctx || !canvas) return;
  const img = images[index];
  if (!img || !img.complete || img.naturalWidth === 0) return;

  const cw = canvas.width;
  const ch = canvas.height;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  /* Cover the canvas, centred */
  const scale = Math.max(cw / iw, ch / ih);
  const sw    = iw * scale;
  const sh    = ih * scale;
  const sx    = (cw - sw) / 2;
  const sy    = (ch - sh) / 2;

  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, sx, sy, sw, sh);
}

/* ─── SCROLL PROGRESS → FRAME ────────────────────────────────────────────── */

function getScrollProgress() {
  if (!heroWrapper) return 0;
  const rect   = heroWrapper.getBoundingClientRect();
  const wh     = window.innerHeight;
  const total  = heroWrapper.offsetHeight - wh;
  if (total <= 0) return 0;
  const scrolled = clamp(-rect.top, 0, total);
  return scrolled / total;
}

function progressToFrame(progress) {
  return clamp(Math.round(progress * (TOTAL_FRAMES - 1)), 0, TOTAL_FRAMES - 1);
}

/* ─── TEXT STATE MANAGEMENT ──────────────────────────────────────────────── */

function updateTextState(progress) {
  let newState = 0;
  for (let i = HERO_STATES.length - 1; i >= 0; i--) {
    if (progress >= HERO_STATES[i].threshold) {
      newState = i;
      break;
    }
  }

  if (newState === currentState) return;

  const state = HERO_STATES[newState];

  /* Animate out */
  [heroEyebrow, heroTitle, heroSubtitle].forEach(el => {
    if (!el) return;
    el.classList.add('exiting');
  });

  setTimeout(() => {
    if (heroEyebrow)  heroEyebrow.textContent  = state.eyebrow;
    if (heroTitle)    heroTitle.textContent    = state.title;
    if (heroSubtitle) heroSubtitle.textContent = state.subtitle;

    [heroEyebrow, heroTitle, heroSubtitle].forEach(el => {
      if (!el) return;
      el.classList.remove('exiting');
      el.classList.add('entering');
      void el.offsetWidth; /* force reflow */
      el.classList.remove('entering');
    });
  }, 280);

  currentState = newState;
}

/* ─── ANIMATION LOOP ─────────────────────────────────────────────────────── */

function tick() {
  if (!pendingDraw) {
    rafId = requestAnimationFrame(tick);
    return;
  }
  pendingDraw = false;

  const progress   = getScrollProgress();
  const frameIndex = progressToFrame(progress);

  if (frameIndex !== currentFrame) {
    currentFrame = frameIndex;
    drawFrame(currentFrame);
  }

  updateTextState(progress);

  rafId = requestAnimationFrame(tick);
}

/* ─── LOADING ─────────────────────────────────────────────────────────────── */

function preloadFrames() {
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = buildPath(i);

    img.onload = img.onerror = () => {
      loadedCount++;
      const pct = loadedCount / TOTAL_FRAMES;
      if (progressFill) progressFill.style.width = (pct * 100) + '%';

      /* Draw first frame as soon as it loads */
      if (i === 0 && img.complete && img.naturalWidth > 0) {
        drawFrame(0);
      }

      if (loadedCount >= TOTAL_FRAMES) {
        onAllLoaded();
      }
    };

    images[i] = img;
  }
}

function onAllLoaded() {
  if (heroLoading) {
    heroLoading.classList.add('hidden');
    setTimeout(() => {
      if (heroLoading) heroLoading.style.display = 'none';
    }, 700);
  }

  /* Draw current scroll position right away */
  const progress   = getScrollProgress();
  const frameIndex = progressToFrame(progress);
  currentFrame = frameIndex;
  drawFrame(currentFrame);
}

/* ─── REDUCED MOTION MODE ────────────────────────────────────────────────── */

function initReducedMotion() {
  /* Show first frame only, no scroll animation */
  const img = new Image();
  img.src = buildPath(0);
  img.onload = () => {
    if (heroLoading) {
      heroLoading.classList.add('hidden');
      setTimeout(() => { if (heroLoading) heroLoading.style.display = 'none'; }, 500);
    }
    images[0] = img;
    drawFrame(0);
  };
  img.onerror = () => {
    if (heroLoading) heroLoading.style.display = 'none';
  };
}

/* ─── INIT ───────────────────────────────────────────────────────────────── */

function initHeroSequence() {
  canvas       = document.getElementById('hero-canvas');
  heroWrapper  = document.querySelector('.hero-wrapper');
  heroLoading  = document.querySelector('.hero-loading');
  progressFill = document.querySelector('.hero-progress-fill');
  heroEyebrow  = document.querySelector('.hero-eyebrow');
  heroTitle    = document.querySelector('.hero-title');
  heroSubtitle = document.querySelector('.hero-subtitle');

  if (!canvas || !heroWrapper) return;

  ctx = canvas.getContext('2d');

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  if (reducedMotion) {
    initReducedMotion();
    return;
  }

  /* Set first text state */
  if (heroEyebrow)  heroEyebrow.textContent  = HERO_STATES[0].eyebrow;
  if (heroTitle)    heroTitle.textContent    = HERO_STATES[0].title;
  if (heroSubtitle) heroSubtitle.textContent = HERO_STATES[0].subtitle;

  /* Passive scroll listener just flags a draw needed */
  window.addEventListener('scroll', () => { pendingDraw = true; }, { passive: true });
  pendingDraw = true;

  /* Start RAF loop */
  rafId = requestAnimationFrame(tick);

  /* Begin loading frames */
  preloadFrames();
}

document.addEventListener('DOMContentLoaded', initHeroSequence);
