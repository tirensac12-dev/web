# TC Apparel — Website Package

This package contains the complete website files for TC Apparel, designed as a responsive, minimalist one-page brand site based strictly on the official TC Apparel brand profile and operational guidelines.

---

## 📁 Directory Structure

```text
/
├── index.html        # Main HTML structure containing all six content sections
├── style.css         # Complete visual styles, responsive design, and layout rules
├── script.js         # Interactive features (mobile navigation, accordion, status badge)
├── images/           # High-resolution website photography
│   ├── hero.png
│   ├── about_fabric.png
│   ├── product_overview.png
│   └── storefront.png
└── README.md         # Package documentation
```

---

## 📄 File Breakdown & Functions

### 1. `index.html`
The core single-page HTML structure using HTML5 semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`). It contains the exact copy organized into six sequential sections:
* **Section 1 (Hero)**: Brand tagline ("Unfiltered Elegance.") with hero photography.
* **Section 2 (About Us)**: Brand story ("Textile & Craftsmanship"), slogan ("Pure Fabric. Pure Comfort."), key target audiences, sourcing commitments, and fabric detail photo.
* **Section 3 (Products & Pricing)**: Direct-to-consumer product categories with multi-currency pricing table (USD, TWD, HKD) and product showcase photo.
* **Section 4 (Store & Events)**: Physical store rules and community event details (monthly upcycling workshop, quarterly flea market).
* **Section 5 (Transport & Hours)**: Operating hours for the physical store/studio, online customer service support schedule, Instagram inquiry handle, store exterior photo, and an interactive location map placeholder.
* **Section 6 (FAQ)**: Bilingual (English/繁體中文) FAQ covering shipping, 30-day returns, size guides, 256-bit SSL payment security, and regional free-shipping thresholds.

### 2. `style.css`
A standalone stylesheet delivering an **Editorial Minimalist** aesthetic aligned with TC Apparel's philosophy:
* **Color Palette**: Warm Off-White (`#F9F8F6`), Slate Charcoal (`#1A1A1A`), and Soft Linen Beige (`#E8E4DF`).
* **Typography**: Serif headings paired with clean geometric sans-serif body text for readability across English and Traditional Chinese characters.
* **Responsive Layout**: Fluid CSS Grid and Flexbox layouts designed for desktop, tablet, and mobile viewing.
* **Component Styling**: Includes mobile drawer navigation styles, smooth FAQ accordion expanders, hover effects, and a responsive location map placeholder container.

### 3. `script.js`
A lightweight, dependency-free (vanilla JS) script that adds interactive capabilities:
* **Mobile Drawer Navigation**: Toggle hamburger button (`#menuToggle`) to open/close navigation on mobile screens.
* **Smooth Scrolling**: Anchor link scroll handlers for jumping to page sections cleanly.
* **FAQ Accordion**: Interactive click handlers on FAQ headings to expand/collapse answer panels dynamically.
* **Back-to-Top Floating Button**: Scroll-triggered visibility handler that smoothly scrolls back to the top.
* **Real-Time Store Status Indicator**: Evaluates local system time against TC Apparel's physical store operating hours and displays a dynamic status badge ("Open Now" / "Closed Now").

---

## 🚀 Deployment Instructions

1. Extract all files ensuring `index.html`, `style.css`, `script.js`, and `images/` remain in the same root directory.
2. Open `index.html` directly in any browser or deploy to your web host.
