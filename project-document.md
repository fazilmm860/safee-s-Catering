# Safee's Catering — Project Document
**Version:** 1.0  
**Date:** 2026-05-31  
**Prepared by:** Senior Frontend Architect  
**Status:** Planning Phase

---

## 1. Project Overview

**Business Name:** Safee's Catering  
**Tagline:** *Celebrations Made Affordable*  
**Location:** Podhanur, Coimbatore, Tamil Nadu, India  
**Phone:** +91 9994389113 | +91 8072150338  
**Instagram:** @Safees_catering_  
**FSSAI License No.:** 22425566000021  
**Experience:** 8+ years in catering | 4000+ happy orders delivered

### What We Are Building
A fully responsive, cinematic, premium catering business website using only **HTML5, CSS3, and Vanilla JavaScript**. No frameworks, no libraries except minimal utilities (EmailJS for contact form, hCaptcha for spam protection). The website will serve as the primary digital presence for Safee's Catering — converting visitors into booking inquiries.

---

## 2. Target Audience

| Segment | Description |
|---|---|
| **Wedding Planners & Couples** | Families planning weddings, receptions in Coimbatore region |
| **Corporate HR / Event Managers** | Companies needing catering for conferences, team events |
| **Families** | Birthday parties, anniversary celebrations, family gatherings |
| **Festival Organizers** | Seasonal and festival event planners |
| **Individual Customers** | Anyone placing a private food order |

**Demographics:** Adults 25–55 years, Coimbatore and surrounding Tamil Nadu region, mobile-first users, value-conscious but quality-seeking.

---

## 3. Website Goals

### Primary Goals
1. Establish a premium, trustworthy brand image online
2. Drive catering booking inquiries via the Contact Us form
3. Clearly communicate the service range and menu offerings
4. Appear in local Google Search results for catering in Coimbatore

### Secondary Goals
5. Build social proof through the "4000+ happy orders" milestone
6. Showcase the brand's warmth and affordability simultaneously
7. Reduce friction — make it easy to call or WhatsApp from mobile
8. Support Instagram growth by linking @Safees_catering_

### Success Metrics
- Contact form submissions per week
- Click-to-call events on mobile
- Google Business Profile views driven from website
- Time on site > 2 minutes average

---

## 4. Sitemap

```
safee-catering/
├── index.html          (Home)
├── about.html          (About Us)
├── services.html       (Services & Menu)
├── contact.html        (Contact Us)
└── 404.html            (Custom error page — optional)
```

**Navigation Structure:**
```
Home → About Us → Services → Contact Us
```
All pages share the same header navigation and footer.

---

## 5. Page-by-Page Content Plan

---

### 5.1 Home Page (`index.html`)

| Section | Content |
|---|---|
| **Hero** | Full-screen cinematic hero, tagline "Celebrations Made Affordable", CTA buttons: "Explore Services" + "Book Now" |
| **Brand Intro** | Short 2–3 line intro: 8+ years, 4000+ orders, Podhanur Coimbatore |
| **Stats Bar** | 8+ Years Experience \| 4000+ Happy Orders \| 100% Fresh Ingredients \| FSSAI Licensed |
| **Featured Services** | 4 service cards: Wedding, Corporate, Birthday/Family, Festival |
| **Why Choose Us** | Delicious Food, Affordable Pricing, Reliable Service, Celebrations treated like our own |
| **Menu Highlight** | 3 visual cards showcasing Veg, Non-Veg, and Dessert categories |
| **Gallery Teaser** | Visual food image grid (3–6 images) with hover effects |
| **CTA Section** | Dark overlay CTA: "Ready to Make Your Event Memorable?" → Contact button |
| **Footer** | Logo, tagline, nav links, phone numbers, address, Instagram, FSSAI number, copyright |

---

### 5.2 About Us Page (`about.html`)

| Section | Content |
|---|---|
| **Page Hero** | Full-width image with "About Us" heading overlay |
| **Our Story** | 8+ years, founded in Coimbatore, family values, 4000+ orders |
| **Core Values** | Affordable Celebrations, Delicious Food, Reliable Service, Treat every event like our own |
| **Experience Numbers** | Animated counters: 8+ Years, 4000+ Orders, Multiple Cuisines, 100% Fresh |
| **Our Promise** | Full-width quote block: "We treat every celebration like our own" |
| **Visual Section** | Side-by-side image + text for food quality message |
| **FSSAI Badge** | Trust signal: FSSAI licensed catering business |
| **CTA** | "Celebrate with Us" → Contact page |

---

### 5.3 Services Page (`services.html`)

| Section | Content |
|---|---|
| **Page Hero** | "Our Services" heading over food imagery |
| **Services Overview** | 4 service category cards with cinematic hover |
| **Wedding & Reception** | Description + what's included |
| **Corporate Events** | Description + what's included |
| **Birthday & Family Functions** | Description + what's included |
| **Festival & Seasonal Events** | Description + what's included |
| **Photography & Decorations** | Add-on services offered |
| **Menu Preview** | Collapsible or tabbed menu sections (Welcome Drinks, Veg, Non-Veg, Desserts, Ice Cream, Snacks) |
| **Signature Dish** | Highlight: Keeranur Style Chicken Biryani + Kerala Thalassery Biryani |
| **Booking CTA** | "Book Your Event" → Contact |

---

### 5.4 Contact Us Page (`contact.html`)

| Section | Content |
|---|---|
| **Page Hero** | "Let's Plan Your Celebration" |
| **Contact Cards** | Phone (click-to-call), WhatsApp, Instagram, Location |
| **Inquiry Form** | Full working form with EmailJS + hCaptcha (detailed below) |
| **Service Area** | Coimbatore and surrounding districts |
| **Business Hours** | [Placeholder — confirm with client] |
| **Map Embed** | Google Maps embed for Podhanur, Coimbatore |
| **Final CTA** | "We look forward to serving you" |

**Contact Form Fields:**
- Full Name (required)
- Phone Number (required)
- Email Address (required)
- Event Type (dropdown: Wedding, Corporate, Birthday, Festival, Other)
- Event Date (date picker)
- Number of Guests (number input)
- Message / Special Requirements (textarea)
- hCaptcha widget (required before submit)
- Submit button with loading state

---

## 6. Visual Design Direction

### Concept
**"Cinematic Luxury Meets Warm Hospitality"**

The design must feel like a premium restaurant brand — dark, rich, warm tones with gold accents — while communicating approachability and affordability. Think: Michelin-star visual language applied to a beloved local catering brand.

### Design Principles
1. **Cinematic First** — Large hero sections, dark overlays on food photography, dramatic typography
2. **Warmth** — Gold/cream tones, soft glows, inviting imagery
3. **Clarity** — Premium doesn't mean confusing. Content is scannable.
4. **Motion with Purpose** — Animations reveal content smoothly; nothing distracts from the food
5. **Mobile Delight** — Tap-friendly, fast-loading, beautiful on phone screens

---

## 7. Color Palette

| Role | Color | Hex |
|---|---|---|
| **Primary Gold** | Warm Gold | `#C9A84C` |
| **Deep Gold** | Rich Amber | `#A0782A` |
| **Cream / Off-White** | Warm Cream | `#F5EFE0` |
| **Dark Background** | Near Black | `#0D0B08` |
| **Dark Surface** | Very Dark Brown-Black | `#1A1610` |
| **Card Background** | Dark Warm Surface | `#211C14` |
| **Text Primary** | Soft White | `#F0EBE0` |
| **Text Secondary** | Muted Cream | `#B8A88A` |
| **Accent Glow** | Gold Glow (shadows) | `rgba(201,168,76,0.3)` |
| **Overlay** | Dark Cinematic Overlay | `rgba(13,11,8,0.65)` |

---

## 8. Typography Recommendation

| Role | Font | Source |
|---|---|---|
| **Display / Hero** | Playfair Display (Serif) | Google Fonts |
| **Subheadings** | Cormorant Garamond | Google Fonts |
| **Body Text** | Inter | Google Fonts |
| **Accent / Labels** | Montserrat (uppercase, spaced) | Google Fonts |

**Font Sizes (Desktop):**
- Hero Title: 72–96px
- Section Heading: 48–56px
- Subheading: 28–36px
- Body: 16–18px
- Label/Caption: 12–14px (0.1em letter-spacing)

**Font Sizes (Mobile):**
- Hero Title: 40–48px
- Section Heading: 28–36px
- Body: 15–16px

---

## 9. Component List

### Global Components
- `<header>` — Logo + navigation + mobile hamburger menu
- `<footer>` — Multi-column: links, contact, social, copyright
- `.btn-primary` — Gold filled CTA button
- `.btn-outline` — Gold outlined ghost button
- `.section-label` — Small uppercase gold label above headings
- `.section-title` — Large serif heading
- `.overlay` — Dark cinematic image overlay

### Page Components
- `.hero` — Full-screen parallax hero with title + CTAs
- `.stats-bar` — Horizontal numbers strip
- `.service-card` — Hover-reveal cinematic service card
- `.why-card` — Icon + heading + text reason card
- `.menu-tab` — Tabbed menu section (JS powered)
- `.gallery-grid` — CSS grid image layout with hover zoom
- `.contact-card` — Icon + label + value
- `.contact-form` — Full form with validation states
- `.captcha-wrapper` — hCaptcha embed container
- `.counter` — Animated number counter (JS)
- `.reveal` — Scroll-triggered reveal animation class
- `.back-to-top` — Fixed floating button
- `.mobile-nav` — Slide-in mobile navigation overlay

---

## 10. SEO Strategy

### On-Page SEO — All Pages
- `<title>` tags: unique, keyword-rich, under 60 chars
- `<meta name="description">`: unique per page, 150–160 chars
- `<meta name="keywords">`: relevant terms
- Canonical tags
- Open Graph tags (Facebook/WhatsApp preview)
- Twitter Card tags
- `lang="en"` on `<html>` tag
- Semantic HTML5 (header, main, section, article, footer, nav)
- Heading hierarchy: one `<h1>` per page, logical `<h2>` → `<h3>`
- Alt text on every image
- Internal linking between all pages

### Local SEO (Critical for Coimbatore Catering)
- `<meta name="geo.region" content="IN-TN">`
- `<meta name="geo.placename" content="Coimbatore">`
- Schema.org structured data: `LocalBusiness` + `FoodEstablishment`
- Schema includes: name, address, phone, openingHours, servesCuisine, priceRange, image
- Google Business Profile — ensure website URL is listed

### Technical SEO
- `robots.txt` file
- `sitemap.xml` file (list all 4 pages)
- Proper 404 page
- Page speed: compress images, minify CSS/JS
- Mobile-first responsive design
- No broken links
- HTTPS (ensure hosting supports SSL)

### Suggested Title Tags
| Page | Title Tag |
|---|---|
| Home | `Safee's Catering Coimbatore | Celebrations Made Affordable` |
| About | `About Us | Safee's Catering — 8+ Years, 4000+ Orders` |
| Services | `Catering Services | Wedding, Corporate, Events — Safee's Coimbatore` |
| Contact | `Contact Safee's Catering | Book Your Event in Coimbatore` |

### Suggested Meta Descriptions
| Page | Description |
|---|---|
| Home | `Safee's Catering in Coimbatore — 8+ years, 4000+ happy orders. Affordable wedding, corporate, and event catering. FSSAI licensed. Call +91 9994389113.` |
| About | `Learn about Safee's Catering — serving Coimbatore for 8+ years with delicious food, affordable prices, and 4000+ happy celebrations delivered.` |
| Services | `Wedding catering, corporate events, birthday parties, and festival catering in Coimbatore. Veg & Non-Veg menus, photography, decorations. Book today.` |
| Contact | `Contact Safee's Catering in Coimbatore. Call +91 9994389113, fill our inquiry form, or WhatsApp us to plan your next event.` |

---

## 11. Contact Form — Technical Specification

### Overview
The contact form uses **EmailJS** (free tier, no backend needed) to send emails directly from the browser. Spam protection is handled by **hCaptcha** (free tier, privacy-friendly).

### EmailJS Setup Steps
1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Create a service (Gmail or other SMTP)
3. Create an email template with variables: `{{from_name}}`, `{{phone}}`, `{{email}}`, `{{event_type}}`, `{{event_date}}`, `{{guests}}`, `{{message}}`
4. Note: Service ID, Template ID, Public Key
5. Add EmailJS SDK via CDN in `contact.html`

### hCaptcha Setup Steps
1. Sign up at [hcaptcha.com](https://www.hcaptcha.com)
2. Register site → get Site Key
3. Add hCaptcha CDN in `contact.html`
4. Add `<div class="h-captcha" data-sitekey="YOUR_SITE_KEY"></div>`
5. In JS: verify `hcaptcha.getResponse()` is not empty before submit

### Form Validation Rules
| Field | Rule |
|---|---|
| Full Name | Required, min 2 chars |
| Phone | Required, 10-digit Indian mobile format |
| Email | Required, valid email format |
| Event Type | Required, must select |
| Event Date | Required, must be future date |
| Guests | Required, number > 0 |
| Message | Optional, max 500 chars |
| hCaptcha | Required, must be completed |

### Form States
- Default → Focused (border glow) → Error (red border + message) → Loading (spinner on button) → Success (green confirmation message) → Error fallback (SMTP failure message)

---

## 12. Project Checklist

### Planning & Content
- [x] Business details extracted from uploaded files
- [ ] Confirm business hours with client
- [ ] Confirm service area districts
- [ ] Collect high-quality food photography (minimum 10 images)
- [ ] Collect interior/event photos if available
- [ ] Confirm social media handles (Instagram confirmed: @Safees_catering_)
- [ ] Confirm WhatsApp number (same as phone or separate?)

### Design
- [ ] Finalize color palette (approved above)
- [ ] Finalize font selections
- [ ] Create placeholder image set (Unsplash food photography as fallback)
- [ ] Design favicon (gold S / Safee's Catering logo)
- [ ] Design OG social preview image (1200×630px)

### Development
- [ ] Set up folder structure `/safee-catering/`
- [ ] Write base HTML template (head, meta, nav, footer)
- [ ] Build `style.css` — variables, reset, typography, base components
- [ ] Build `responsive.css` — breakpoints mobile/tablet/desktop
- [ ] Build `main.js` — nav, scroll, animations, counters, gallery
- [ ] Build `index.html` — all sections
- [ ] Build `about.html` — all sections
- [ ] Build `services.html` — all sections + menu tabs
- [ ] Build `contact.html` — form + EmailJS + hCaptcha
- [ ] Add Schema.org JSON-LD on all pages
- [ ] Create `robots.txt`
- [ ] Create `sitemap.xml`
- [ ] Create `404.html`

### Testing
- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Test on iPhone (Safari mobile)
- [ ] Test on Android (Chrome mobile)
- [ ] Test contact form — receives email
- [ ] Test hCaptcha blocks empty submission
- [ ] Test form validation error states
- [ ] Run Google PageSpeed Insights (target: 90+ mobile)
- [ ] Run Lighthouse audit (Performance, Accessibility, SEO, Best Practices)
- [ ] Check all internal links work
- [ ] Check all images have alt text
- [ ] Validate HTML with W3C validator
- [ ] Check console for JavaScript errors

### SEO & Launch
- [ ] Verify all title tags and meta descriptions
- [ ] Test Open Graph preview (Facebook Debugger)
- [ ] Test structured data (Google Rich Results Test)
- [ ] Submit sitemap to Google Search Console
- [ ] Claim/update Google Business Profile with website URL
- [ ] Ensure HTTPS is active on hosting
- [ ] Set up Google Analytics or similar (optional)

---

## 13. Development Plan

### Phase 1 — Foundation (Day 1)
- Create full folder structure
- Write base HTML template
- Write CSS variables, reset, typography
- Set up Google Fonts imports
- Build header/nav + footer components

### Phase 2 — Core Pages (Day 2–3)
- Build `index.html` (Home) — all sections
- Build `about.html` (About Us) — all sections
- Write `style.css` component styles

### Phase 3 — Feature Pages + JS (Day 4–5)
- Build `services.html` with menu tabs
- Build `contact.html` with form UI
- Write `main.js` — nav, scroll reveal, counters, hero animation
- Implement hCaptcha + EmailJS

### Phase 4 — SEO & Polish (Day 6)
- Add all meta tags, OG tags, Schema.org JSON-LD
- Create `robots.txt` and `sitemap.xml`
- Write `responsive.css` — breakpoints
- Final animation polish

### Phase 5 — Testing & Deployment (Day 7)
- Cross-browser and cross-device testing
- PageSpeed + Lighthouse audit
- Fix issues from testing
- Deploy to hosting (Netlify / Vercel / cPanel recommended)
- Submit to Google Search Console

---

## 14. Content Placeholders

The following items need to be provided by the client before final launch:

| Item | Status |
|---|---|
| High-resolution food photographs | ⚠️ Placeholder (Unsplash fallback) |
| Event/wedding photos | ⚠️ Placeholder |
| Business hours | ⚠️ Not yet confirmed |
| WhatsApp link | ⚠️ Confirm number |
| Service area (specific districts) | ⚠️ Confirm with client |
| Google Maps embed code | ⚠️ Podhanur, Coimbatore |
| Client testimonials / reviews | ⚠️ Optional but recommended |

---

*Document prepared for Safee's Catering website project. All real business details sourced from uploaded PDF menu and business cards. Placeholder items must be confirmed before launch.*
