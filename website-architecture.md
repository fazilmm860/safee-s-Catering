# Safee's Catering — Website Architecture
**Version:** 1.0  
**Date:** 2026-05-31  
**Tech Stack:** HTML5 · CSS3 · Vanilla JavaScript  
**External Services:** EmailJS (email) · hCaptcha (spam protection) · Google Fonts · Google Maps Embed

---

## 1. Folder & File Structure

```
safee-catering/
│
├── index.html                  ← Home page
├── about.html                  ← About Us page
├── services.html               ← Services & Menu page
├── contact.html                ← Contact Us page (form + EmailJS + hCaptcha)
├── 404.html                    ← Custom not-found page
├── robots.txt                  ← SEO: crawler instructions
├── sitemap.xml                 ← SEO: all page URLs
├── favicon.ico                 ← Site favicon (gold logo)
├── favicon-32.png              ← PNG favicon fallback
├── og-image.jpg                ← Open Graph preview image (1200×630px)
│
├── css/
│   ├── style.css               ← Main stylesheet (variables, reset, all components)
│   └── responsive.css          ← Media queries only (mobile, tablet, desktop breakpoints)
│
├── js/
│   └── main.js                 ← All JavaScript (nav, scroll, animations, form, captcha)
│
├── assets/
│   ├── images/
│   │   ├── hero-home.jpg       ← Home page hero background
│   │   ├── hero-about.jpg      ← About page hero
│   │   ├── hero-services.jpg   ← Services page hero
│   │   ├── hero-contact.jpg    ← Contact page hero
│   │   ├── logo.png            ← Safee's Catering logo (transparent bg)
│   │   ├── logo-white.png      ← White version for dark backgrounds
│   │   ├── food-veg.jpg        ← Veg menu feature image
│   │   ├── food-nonveg.jpg     ← Non-veg menu feature image
│   │   ├── food-biryani.jpg    ← Signature biryani highlight
│   │   ├── food-dessert.jpg    ← Dessert section image
│   │   ├── food-starters.jpg   ← Starters image
│   │   ├── gallery-1.jpg       ← Gallery image 1
│   │   ├── gallery-2.jpg       ← Gallery image 2
│   │   ├── gallery-3.jpg       ← Gallery image 3
│   │   ├── gallery-4.jpg       ← Gallery image 4
│   │   ├── gallery-5.jpg       ← Gallery image 5
│   │   ├── gallery-6.jpg       ← Gallery image 6
│   │   ├── event-wedding.jpg   ← Wedding service card image
│   │   ├── event-corporate.jpg ← Corporate service card image
│   │   ├── event-birthday.jpg  ← Birthday/family service image
│   │   └── event-festival.jpg  ← Festival event image
│   │
│   └── icons/
│       ├── icon-phone.svg
│       ├── icon-whatsapp.svg
│       ├── icon-instagram.svg
│       ├── icon-location.svg
│       ├── icon-clock.svg
│       ├── icon-star.svg
│       ├── icon-check.svg
│       ├── icon-food.svg
│       ├── icon-price.svg
│       └── icon-heart.svg
│
└── docs/
    ├── project-document.md     ← Full project plan (this doc's companion)
    └── website-architecture.md ← This document
```

---

## 2. HTML File Architecture

### 2.1 Base Template (used on all pages)

Every HTML file follows this consistent structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- ─── CHARSET & VIEWPORT ─── -->
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <!-- ─── SEO META TAGS ─── -->
  <title>PAGE TITLE | Safee's Catering Coimbatore</title>
  <meta name="description" content="PAGE DESCRIPTION" />
  <meta name="keywords" content="catering coimbatore, wedding catering, event catering, safee catering" />
  <meta name="author" content="Safee's Catering" />
  <link rel="canonical" href="https://safeescatering.com/PAGE.html" />

  <!-- ─── LOCAL SEO ─── -->
  <meta name="geo.region" content="IN-TN" />
  <meta name="geo.placename" content="Coimbatore" />
  <meta name="geo.position" content="10.9626;76.9199" />
  <meta name="ICBM" content="10.9626, 76.9199" />

  <!-- ─── OPEN GRAPH (Social Sharing) ─── -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="PAGE TITLE" />
  <meta property="og:description" content="PAGE DESCRIPTION" />
  <meta property="og:image" content="https://safeescatering.com/og-image.jpg" />
  <meta property="og:url" content="https://safeescatering.com/PAGE.html" />
  <meta property="og:site_name" content="Safee's Catering" />

  <!-- ─── TWITTER CARD ─── -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="PAGE TITLE" />
  <meta name="twitter:description" content="PAGE DESCRIPTION" />
  <meta name="twitter:image" content="https://safeescatering.com/og-image.jpg" />

  <!-- ─── FAVICON ─── -->
  <link rel="icon" href="/favicon.ico" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="apple-touch-icon" href="/assets/images/logo.png" />

  <!-- ─── GOOGLE FONTS ─── -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400;600&family=Inter:wght@300;400;500&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet" />

  <!-- ─── STYLESHEETS ─── -->
  <link rel="stylesheet" href="/css/style.css" />
  <link rel="stylesheet" href="/css/responsive.css" />

  <!-- ─── SCHEMA.ORG JSON-LD (LocalBusiness) ─── -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "name": "Safee's Catering",
    "description": "Celebrations Made Affordable — premium catering in Coimbatore",
    "url": "https://safeescatering.com",
    "telephone": "+919994389113",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Podhanur",
      "addressLocality": "Coimbatore",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN"
    },
    "servesCuisine": ["Indian", "South Indian", "North Indian"],
    "priceRange": "₹₹",
    "hasMap": "https://maps.google.com/?q=Podhanur,Coimbatore",
    "sameAs": ["https://www.instagram.com/Safees_catering_/"]
  }
  </script>
</head>
<body>

  <!-- ─── HEADER / NAV ─── -->
  <header class="site-header" id="site-header">
    <nav class="nav-container" role="navigation" aria-label="Main navigation">
      <a href="/index.html" class="nav-logo" aria-label="Safee's Catering Home">
        <img src="/assets/images/logo-white.png" alt="Safee's Catering logo" width="140" height="50" />
      </a>
      <ul class="nav-links" id="nav-links">
        <li><a href="/index.html">Home</a></li>
        <li><a href="/about.html">About Us</a></li>
        <li><a href="/services.html">Services</a></li>
        <li><a href="/contact.html" class="nav-cta">Book Now</a></li>
      </ul>
      <button class="hamburger" id="hamburger" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </nav>
    <!-- Mobile Nav Overlay -->
    <div class="mobile-nav" id="mobile-nav" aria-hidden="true">
      <ul>
        <li><a href="/index.html">Home</a></li>
        <li><a href="/about.html">About Us</a></li>
        <li><a href="/services.html">Services</a></li>
        <li><a href="/contact.html">Contact Us</a></li>
      </ul>
    </div>
  </header>

  <!-- ─── MAIN CONTENT ─── -->
  <main>
    <!-- PAGE CONTENT GOES HERE -->
  </main>

  <!-- ─── FOOTER ─── -->
  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <img src="/assets/images/logo-white.png" alt="Safee's Catering" width="140" />
        <p>Celebrations Made Affordable</p>
      </div>
      <div class="footer-links">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="/index.html">Home</a></li>
          <li><a href="/about.html">About Us</a></li>
          <li><a href="/services.html">Services</a></li>
          <li><a href="/contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-contact">
        <h3>Contact Us</h3>
        <p><a href="tel:+919994389113">+91 9994389113</a></p>
        <p><a href="tel:+918072150338">+91 8072150338</a></p>
        <p>Podhanur, Coimbatore, Tamil Nadu</p>
        <p>FSSAI: 22425566000021</p>
      </div>
      <div class="footer-social">
        <h3>Follow Us</h3>
        <a href="https://www.instagram.com/Safees_catering_/" target="_blank" rel="noopener" aria-label="Instagram">
          <img src="/assets/icons/icon-instagram.svg" alt="Instagram" />
          @Safees_catering_
        </a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2026 Safee's Catering. All rights reserved.</p>
    </div>
  </footer>

  <!-- ─── BACK TO TOP ─── -->
  <button class="back-to-top" id="back-to-top" aria-label="Back to top">↑</button>

  <!-- ─── SCRIPTS ─── -->
  <script src="/js/main.js"></script>
</body>
</html>
```

---

## 3. CSS Architecture (`style.css`)

### Section Order
```
1. CSS Custom Properties (variables)
2. CSS Reset / Base
3. Typography
4. Utility Classes
5. Layout Helpers
6. Animations & Keyframes
7. Header & Navigation
8. Mobile Navigation
9. Hero Component
10. Section Labels & Headings
11. Stats Bar
12. Service Cards
13. Why Choose Us Cards
14. Menu Tabs
15. Gallery Grid
16. CTA Section
17. Contact Cards
18. Contact Form
19. hCaptcha Wrapper
20. Footer
21. Back to Top Button
22. Scroll Reveal Classes
23. Loading States
24. Success / Error States
```

### CSS Variables (`:root`)
```css
:root {
  /* Colors */
  --color-gold:         #C9A84C;
  --color-gold-deep:    #A0782A;
  --color-gold-glow:    rgba(201, 168, 76, 0.3);
  --color-cream:        #F5EFE0;
  --color-bg:           #0D0B08;
  --color-surface:      #1A1610;
  --color-card:         #211C14;
  --color-text:         #F0EBE0;
  --color-text-muted:   #B8A88A;
  --color-overlay:      rgba(13, 11, 8, 0.65);
  --color-error:        #E05252;
  --color-success:      #52A96F;

  /* Typography */
  --font-display:   'Playfair Display', serif;
  --font-heading:   'Cormorant Garamond', serif;
  --font-body:      'Inter', sans-serif;
  --font-label:     'Montserrat', sans-serif;

  /* Spacing */
  --space-xs:   0.5rem;
  --space-sm:   1rem;
  --space-md:   2rem;
  --space-lg:   4rem;
  --space-xl:   8rem;

  /* Layout */
  --container:      1200px;
  --radius-sm:      4px;
  --radius-md:      8px;
  --radius-lg:      16px;

  /* Transitions */
  --transition-fast:    0.2s ease;
  --transition-base:    0.4s ease;
  --transition-slow:    0.8s ease;

  /* Z-index layers */
  --z-base:     1;
  --z-dropdown: 100;
  --z-nav:      500;
  --z-mobile:   900;
  --z-overlay:  1000;
}
```

---

## 4. CSS Responsive Architecture (`responsive.css`)

```
Breakpoints:
─────────────────────────────────────────
Mobile:   max-width: 480px
Tablet:   max-width: 768px
Laptop:   max-width: 1024px
Desktop:  min-width: 1200px
─────────────────────────────────────────
```

### Strategy
- Base styles in `style.css` are written mobile-first
- `responsive.css` contains ONLY `@media` queries
- Layout shifts: single-column on mobile → two-column tablet → multi-column desktop
- Font sizes scale down on mobile
- Hero height adjusts: 100vh desktop → 85vh mobile
- Navigation switches to hamburger below 768px

---

## 5. JavaScript Architecture (`main.js`)

### Module Structure
```
main.js
│
├── [1] NAV MODULE
│     ├── Hamburger toggle (open/close mobile nav)
│     ├── Header scroll state (add .scrolled class)
│     ├── Active link highlighting
│     └── Close nav on link click
│
├── [2] SCROLL MODULE
│     ├── Smooth scroll for anchor links
│     └── Back-to-top button show/hide + click
│
├── [3] REVEAL MODULE (Intersection Observer)
│     ├── Watch all .reveal elements
│     ├── Add .visible class when in viewport
│     └── Stagger children with CSS delay
│
├── [4] HERO ANIMATION MODULE
│     ├── Text split into characters/words
│     ├── Stagger fade-in on page load
│     └── Subtle parallax on scroll
│
├── [5] COUNTER MODULE
│     ├── Animate numbers 0 → target value
│     ├── Trigger on first viewport entry
│     └── Format with + suffix
│
├── [6] MENU TABS MODULE (services.html only)
│     ├── Tab click switches active panel
│     └── Keyboard accessibility (arrow keys)
│
├── [7] GALLERY MODULE
│     └── Hover zoom effect (CSS-driven, JS adds class)
│
├── [8] CONTACT FORM MODULE (contact.html only)
│     ├── Real-time field validation
│     ├── Phone format validation (10-digit Indian)
│     ├── Email regex validation
│     ├── Future date validation for event date
│     ├── hCaptcha completion check
│     ├── Form submit handler
│     │     ├── Show loading state on button
│     │     ├── Call emailjs.send()
│     │     ├── On success: show success message, reset form
│     │     └── On error: show error message, re-enable button
│     └── Error message display/clear
│
└── [9] INIT
      └── DOMContentLoaded → initialize all modules
```

### Key Function Signatures
```javascript
// Nav
initNav()
toggleMobileNav()
handleHeaderScroll()

// Reveal
initScrollReveal()
observeElements(selector)

// Hero
initHeroAnimation()
splitTextToSpans(element)

// Counters
initCounters()
animateCounter(element, target, duration)

// Menu Tabs
initMenuTabs()
switchTab(tabId)

// Form
initContactForm()
validateField(field)
validateForm()
submitForm(event)
showFormSuccess()
showFormError(message)
resetForm()
```

---

## 6. Contact Form — Full Implementation Guide

### 6.1 Required External Scripts (add to `contact.html` `<head>`)
```html
<!-- EmailJS SDK -->
<script type="text/javascript"
  src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js">
</script>

<!-- hCaptcha -->
<script src="https://js.hcaptcha.com/1/api.js" async defer></script>
```

### 6.2 EmailJS Initialization (top of `main.js`)
```javascript
// Replace YOUR_PUBLIC_KEY with actual key from EmailJS dashboard
emailjs.init("YOUR_PUBLIC_KEY");

const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
```

### 6.3 EmailJS Template Variables
In your EmailJS dashboard, create a template with these variables:
```
{{from_name}}   → sender's full name
{{phone}}       → sender's phone number
{{from_email}}  → sender's email (also set as Reply-To)
{{event_type}}  → selected event type
{{event_date}}  → chosen event date
{{guests}}      → number of guests
{{message}}     → inquiry message
{{to_name}}     → "Safee's Catering Team" (static)
```

### 6.4 Form HTML Structure
```html
<form id="contact-form" class="contact-form" novalidate>

  <div class="form-row">
    <div class="form-group">
      <label for="name">Full Name *</label>
      <input type="text" id="name" name="from_name"
             placeholder="Your full name"
             autocomplete="name" required />
      <span class="form-error" id="name-error"></span>
    </div>
    <div class="form-group">
      <label for="phone">Phone Number *</label>
      <input type="tel" id="phone" name="phone"
             placeholder="+91 XXXXX XXXXX"
             autocomplete="tel" required />
      <span class="form-error" id="phone-error"></span>
    </div>
  </div>

  <div class="form-group">
    <label for="email">Email Address *</label>
    <input type="email" id="email" name="from_email"
           placeholder="your@email.com"
           autocomplete="email" required />
    <span class="form-error" id="email-error"></span>
  </div>

  <div class="form-row">
    <div class="form-group">
      <label for="event-type">Event Type *</label>
      <select id="event-type" name="event_type" required>
        <option value="">Select event type</option>
        <option value="Wedding & Reception">Wedding & Reception</option>
        <option value="Corporate Event">Corporate Event</option>
        <option value="Birthday Party">Birthday Party</option>
        <option value="Family Function">Family Function</option>
        <option value="Festival Event">Festival Event</option>
        <option value="Other">Other</option>
      </select>
      <span class="form-error" id="event-error"></span>
    </div>
    <div class="form-group">
      <label for="event-date">Event Date *</label>
      <input type="date" id="event-date" name="event_date" required />
      <span class="form-error" id="date-error"></span>
    </div>
  </div>

  <div class="form-group">
    <label for="guests">Number of Guests *</label>
    <input type="number" id="guests" name="guests"
           placeholder="Approximate guest count"
           min="1" required />
    <span class="form-error" id="guests-error"></span>
  </div>

  <div class="form-group">
    <label for="message">Message / Special Requirements</label>
    <textarea id="message" name="message"
              rows="5"
              placeholder="Tell us more about your event, dietary preferences, or any special requests..."
              maxlength="500"></textarea>
    <span class="char-count">0 / 500</span>
  </div>

  <!-- hCaptcha Widget -->
  <div class="captcha-wrapper">
    <div class="h-captcha" data-sitekey="YOUR_HCAPTCHA_SITE_KEY"
         data-theme="dark"></div>
    <span class="form-error" id="captcha-error"></span>
  </div>

  <!-- Submit Button -->
  <button type="submit" class="btn-primary btn-submit" id="submit-btn">
    <span class="btn-text">Send Inquiry</span>
    <span class="btn-loader" hidden>Sending...</span>
  </button>

  <!-- Success Message -->
  <div class="form-success" id="form-success" hidden>
    <p>✓ Thank you! Your inquiry has been sent. We'll contact you within 24 hours.</p>
  </div>

  <!-- Error Message -->
  <div class="form-error-msg" id="form-error-msg" hidden>
    <p>Something went wrong. Please call us directly at +91 9994389113.</p>
  </div>

</form>
```

### 6.5 Form Submission Logic (JavaScript)
```javascript
async function submitForm(event) {
  event.preventDefault();
  if (!validateForm()) return;

  const captchaResponse = hcaptcha.getResponse();
  if (!captchaResponse) {
    document.getElementById('captcha-error').textContent = 
      'Please complete the CAPTCHA';
    return;
  }

  setLoadingState(true);

  const templateParams = {
    from_name:  document.getElementById('name').value,
    phone:      document.getElementById('phone').value,
    from_email: document.getElementById('email').value,
    event_type: document.getElementById('event-type').value,
    event_date: document.getElementById('event-date').value,
    guests:     document.getElementById('guests').value,
    message:    document.getElementById('message').value,
    to_name:    "Safee's Catering Team"
  };

  try {
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
    showFormSuccess();
  } catch (error) {
    console.error('EmailJS error:', error);
    showFormError();
  } finally {
    setLoadingState(false);
    hcaptcha.reset();
  }
}
```

---

## 7. SEO Files

### 7.1 `robots.txt`
```
User-agent: *
Allow: /
Disallow: /docs/

Sitemap: https://safeescatering.com/sitemap.xml
```

### 7.2 `sitemap.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://safeescatering.com/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://safeescatering.com/about.html</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://safeescatering.com/services.html</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://safeescatering.com/contact.html</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

---

## 8. Page-Level HTML Structure

### 8.1 `index.html` Section Order
```
<header> (shared)
<main>
  <section class="hero hero-home">
  <section class="brand-intro">
  <section class="stats-bar">
  <section class="services-overview">
  <section class="why-choose-us">
  <section class="menu-highlight">
  <section class="gallery-teaser">
  <section class="cta-section">
</main>
<footer> (shared)
```

### 8.2 `about.html` Section Order
```
<header> (shared)
<main>
  <section class="hero hero-about">
  <section class="about-story">
  <section class="about-values">
  <section class="about-counters">
  <section class="about-promise">
  <section class="about-quality">
  <section class="about-cta">
</main>
<footer> (shared)
```

### 8.3 `services.html` Section Order
```
<header> (shared)
<main>
  <section class="hero hero-services">
  <section class="services-grid">
  <section class="service-detail" id="wedding">
  <section class="service-detail" id="corporate">
  <section class="service-detail" id="birthday">
  <section class="service-detail" id="festival">
  <section class="addons-section">
  <section class="menu-section">
    <div class="menu-tabs"> (JS powered)
      Tab: Welcome Drinks
      Tab: Veg Starters
      Tab: Veg Rice & Gravy
      Tab: Non-Veg Starters
      Tab: Non-Veg Rice & Biryani
      Tab: Non-Veg Gravy
      Tab: Desserts & Snacks
      Tab: Ice Cream
    </div>
  </section>
  <section class="signature-dish">
  <section class="services-cta">
</main>
<footer> (shared)
```

### 8.4 `contact.html` Section Order
```
<header> (shared)
<main>
  <section class="hero hero-contact">
  <section class="contact-cards">
  <section class="contact-form-section">
    <form id="contact-form"> (EmailJS + hCaptcha)
  </section>
  <section class="service-area">
  <section class="map-section"> (Google Maps embed)
  <section class="contact-final-cta">
</main>
<footer> (shared)
<!-- EmailJS SDK -->
<!-- hCaptcha SDK -->
```

---

## 9. Animation System

### CSS Animation Classes
```css
/* Applied by JavaScript on scroll trigger */
.reveal                 /* base class — element starts invisible */
.reveal.visible         /* element becomes visible + transitions in */
.reveal-up              /* slides up from below */
.reveal-left            /* slides in from left */
.reveal-right           /* slides in from right */
.reveal-fade            /* fade in only */
.reveal-scale           /* scale up from 0.9 */

/* Delay utilities for stagger effects */
.delay-1  { transition-delay: 0.1s; }
.delay-2  { transition-delay: 0.2s; }
.delay-3  { transition-delay: 0.3s; }
.delay-4  { transition-delay: 0.4s; }
.delay-5  { transition-delay: 0.5s; }
```

### Hero Text Animation
- Hero heading: each word wrapped in `.word` span, opacity 0 → 1 with Y transform
- Subheading: follows after 0.4s delay
- CTA buttons: appear after 0.8s
- Parallax: hero background moves at 30% scroll speed

### Card Hover Effects
```css
/* Service cards: cinematic lift */
.service-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px var(--color-gold-glow);
}
.service-card:hover .card-image {
  transform: scale(1.08);
}
.service-card:hover .card-overlay {
  opacity: 0.4;  /* reveal more image */
}
```

---

## 10. Performance Checklist

| Item | Method |
|---|---|
| Image compression | WebP format, max 200KB per hero, 80KB per card |
| Google Fonts | `display=swap` parameter |
| CSS | Single file, no unused rules |
| JavaScript | Deferred load, single file |
| External scripts | EmailJS + hCaptcha loaded only on `contact.html` |
| Images | `loading="lazy"` on all below-fold images |
| `<link rel="preload">` | Hero image preloaded in `<head>` |
| Minification | Before deploy: minify CSS and JS |

---

## 11. Accessibility Standards

- All images: descriptive `alt` text
- All form fields: `<label>` linked via `for` attribute
- Navigation: `role="navigation"` + `aria-label`
- Mobile nav button: `aria-expanded` toggle
- Color contrast: all text meets WCAG AA (4.5:1 minimum)
- Focus styles: visible gold outline on keyboard focus
- Skip link: `<a href="#main-content" class="skip-link">Skip to content</a>`
- Heading hierarchy: one `<h1>` per page
- Interactive elements: minimum 44×44px touch target

---

## 12. Deployment Recommendation

### Recommended Hosting Options
| Option | Cost | Notes |
|---|---|---|
| **Netlify** | Free tier | Drag-and-drop deploy, SSL auto, custom domain |
| **Vercel** | Free tier | Fast global CDN, easy deploys |
| **cPanel / Shared Hosting** | Low cost | If client already has hosting |

### Pre-Deployment Checklist
1. Update all `https://safeescatering.com` URLs to real domain
2. Replace all `YOUR_*` keys with real EmailJS + hCaptcha keys
3. Compress all images to WebP
4. Minify `style.css` → `style.min.css`
5. Minify `main.js` → `main.min.js`
6. Test contact form on live server (EmailJS requires HTTPS)
7. Submit `sitemap.xml` to Google Search Console
8. Add website to Google Business Profile

---

*Architecture document for Safee's Catering website. Read alongside `project-document.md` for full context.*
