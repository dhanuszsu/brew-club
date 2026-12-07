# BREW CLUB

A responsive, neo-brutalist coffee brand landing page built with semantic HTML5, modern CSS3, and minimal vanilla JavaScript.

---

## 1. Project Overview

**BREW CLUB** (*"BAD INFLUENCE."*) is a single-page editorial website for a playful, youth-focused specialty coffee brand. The layout features bold display typography, thick ink-black outlines, hard offset shadows, custom product cutouts, and a responsive mobile-first reorganization.

---

## Website Preview

### Desktop Preview

**Desktop Homepage — Navigation & Hero**

![Desktop Homepage — Navigation and Hero](screenshots/BREW%20CLUB%20%E2%80%94%20Bad%20Influence.%20-%20Google%20Chrome%2007-12-2026%2014_38_58.png)

**Desktop Menu Section — The Usual Suspects**

![Desktop Menu Section — The Usual Suspects](screenshots/BREW%20CLUB%20%E2%80%94%20Bad%20Influence.%20-%20Google%20Chrome%2007-12-2026%2014_45_58.png)

**Desktop Story, Find Us & Footer**

![Desktop Story, Find Us and Footer](screenshots/BREW%20CLUB%20%E2%80%94%20Bad%20Influence.%20-%20Google%20Chrome%2007-12-2026%2014_46_14.png)

### Mobile Preview

> *No mobile screenshots are currently present in `screenshots/`. Add mobile captures to `screenshots/` and link them here if needed.*

---

## 2. Project Objective

- Recreate a supplied visual reference into a clean, production-quality static website without frontend frameworks.
- Maintain strict visual fidelity across desktop, tablet, and mobile viewports (`1440px`, `1024px`, `768px`, `375px`, and `320px`).
- Deliver accessible, zero-dependency code that is easy to read, maintain, and extend.

---

## 3. Features

- **Sticky Navigation & Mobile Drawer**: Desktop navigation bar with `HOME`, `MENU`, `OUR STORY`, `FIND US`, and an `ORDER NOW` badge; collapses into an accessible hamburger menu on mobile (`<= 767px`) with `Escape`-key and link-click dismissal.
- **Editorial Hero Section**: Oversized `BREW CLUB` typography, tilted `BAD INFLUENCE.` badge, dual CTA buttons (`GET YOUR FIX →`, `EXPLORE MENU`), and a layered iced mocha visual with SVG starburst and hand-drawn accents.
- **Featured Menu (`THE USUAL SUSPECTS.`)**: Three product cards (`GOLDEN HOUR` — Classic Latte `₹149`, `MOCHA MADNESS` — Mocha `₹179`, `BUTTER BABE` — Butter Croissant `₹99`) with interactive `ADD TO ORDER +` feedback and a live order counter.
- **Our Story**: Minimal editorial band pairing product photography with `"Born for the bold. Brewed for the restless."` and the `EST. FOR THE OBSESSED.` sticker.
- **Find Us (`GET LOST (IN COFFEE).`)**: Fictional flagship address, stylized inline SVG neighborhood map with pin, opening hours, and interactive `GET DIRECTIONS →` feedback.
- **Footer**: High-contrast dark footer with brand wordmark, Instagram link, quick links, and copyright notice.

---

## 4. Technologies Used

- **HTML5** — Semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`)
- **CSS3** — CSS Custom Properties, CSS Grid & Flexbox, media queries, and `:focus-visible` accessibility rings
- **Vanilla JavaScript (ES6)** — Lightweight DOM interactions (`script.js`)
- **Google Fonts** — `Anton` (display headings) and `Poppins` (body & UI labels)
- **Inline SVG** — Custom starburst, doodle accents, clock icon, Instagram icon, and stylized neighborhood map

---

## 5. Design Direction & Colour Palette

- **Style**: Neo-brutalist, bold editorial, playful and youthful — thick `2.5px–3px` black borders, hard offset shadows, and no gradients or glassmorphism.

| Colour | Hex | Usage |
| :--- | :--- | :--- |
| **Butter Yellow** | `#FCEB55` | Hero background, Find Us background, Golden Hour card |
| **Bubblegum Pink** | `#FF78A8` | Primary CTA buttons, Hero starburst, Mocha Madness card, sticker |
| **Sap Green** | `#507D2A` | Butter Babe card, hero graphic accents |
| **Ink Black** | `#171717` | Typography, borders, offset shadows, footer background |
| **Warm Cream** | `#F8F4E9` | Navigation, Menu & Story backgrounds, secondary buttons |

---

## 6. Project Folder Structure

```text
coffee/
├── assets/
│   └── images/
│       ├── butter-croissant.png
│       ├── classic-latte.png
│       └── iced-mocha.png
├── screenshots/
│   ├── BREW CLUB — Bad Influence. - Google Chrome 07-12-2026 14_38_58.png
│   ├── BREW CLUB — Bad Influence. - Google Chrome 07-12-2026 14_45_58.png
│   └── BREW CLUB — Bad Influence. - Google Chrome 07-12-2026 14_46_14.png
├── index.html
├── script.js
├── styles.css
└── README.md
```

---

## 7. How to Run Locally

No build step or package installation is required.

1. **Open directly**: Double-click `index.html` to open it in any modern browser.
2. **Or serve locally** (recommended):
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080` in your browser.

---

## 8. Responsive Design & Viewport Testing

The layout was audited in headless Chrome across five target viewports with zero horizontal overflow (`scrollWidth <= innerWidth`), intact image aspect ratios, and verified interactive controls:

- **1440px (Desktop)**: Full horizontal navigation, two-column hero, 3-column product card grid, 3-column story and Find Us bands.
- **1024px (Tablet Landscape)**: Scaled hero spacing, 3-column product grid, and adapted 2-column Find Us layout.
- **768px (Tablet Portrait)**: Compacted spacing while preserving desktop-style card and section alignment.
- **375px (Mobile)**: Hamburger drawer navigation, hero with side-by-side title/visual and full-width stacked CTAs, horizontal split product cards, and stacked Find Us section.
- **320px (Small Mobile)**: Dedicated `<= 360px` refinements ensuring single-line card headings, uniform card heights, and zero text/button clipping.

---

## 9. Author & Project Information

- **Project**: BREW CLUB Landing Page (Internship Task 1)
- **Year**: 2026
- **Status**: Complete and ready for review
