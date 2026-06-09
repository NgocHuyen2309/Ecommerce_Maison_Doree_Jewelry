# Maison Dorée — React & Vite

> **Live Demo:** 🔗 [ecommerce-maison-doree-jewelry.vercel.app](https://ecommerce-maison-doree-jewelry.vercel.app)

A modern, component-based React conversion of the **Maison Doree** luxury gold jewelry boutique website, originally designed by [TemplateMo](https://templatemo.com/tm-611-maison-doree).

---

## ✨ Overview

Maison Dorée is a single-page-style e-commerce front end for a high-end gold jewelry atelier. The project migrates a static HTML/CSS template into a fully reactive, routed React application powered by Vite and styled with a custom CSS design token system.

### Page Sections

| Section | Description |
|---|---|
| **Hero** | Full-viewport image slideshow with animated entrance text and CTAs |
| **Featured Piece** | Spotlight on a single curated product with a details panel |
| **Collections** | Asymmetric 12-column masonry grid of 5 collection categories |
| **Our Story** | Brand heritage narrative with split-screen layout and signature |
| **Craftsmanship** | Process overview with floating stat counter cards |
| **Testimonials** | Three-column client review grid |
| **Contact / Book** | Atelier information and appointment request form |

---

## 🛠 Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | ^18.2 | UI component framework |
| [Vite](https://vitejs.dev) | ^5.2 | Build tool & dev server |
| [react-router-dom](https://reactrouter.com) | ^6.22 | Client-side routing |
| [Tailwind CSS](https://tailwindcss.com) | ^3.4 | Utility-first CSS (theme tokens) |
| [PostCSS](https://postcss.org) | ^8.4 | CSS processing pipeline |
| [Vitest](https://vitest.dev) | ^1.4 | Unit/component testing |
| [React Testing Library](https://testing-library.com) | ^14.2 | Component testing utilities |

**Fonts (via Google Fonts):**
- [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) — Display / headings
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) — Body text / UI

---

## 📁 Project Structure

```
maison_doree_react/
├── public/
│   └── images/               # Static image assets (jewelry photos, avatars)
├── src/
│   ├── assets/
│   │   └── icon.png          # Browser tab favicon
│   ├── components/
│   │   ├── Button.jsx        # Reusable CTA button (primary / text variants)
│   │   ├── CollectionCard.jsx# Data-driven collection grid card
│   │   ├── Header.jsx        # Sticky header with scroll effect & mobile menu
│   │   ├── Footer.jsx        # 4-column footer with links and social
│   │   └── Layout.jsx        # Page wrapper (Header + outlet + Footer)
│   ├── pages/
│   │   ├── Home.jsx          # Landing page — all marketing sections
│   │   ├── Detail.jsx        # Template gallery / detail page
│   │   └── Detail.css        # Page-specific styles for Detail
│   ├── App.jsx               # Route declarations
│   ├── main.jsx              # React DOM entry point + BrowserRouter
│   ├── index.css             # Global design tokens, component styles, animations
│   └── setupTests.js         # Vitest + Testing Library global setup
├── index.html                # HTML shell (favicon, Google Fonts, app root)
├── vite.config.js            # Vite config + Vitest config
├── tailwind.config.js        # Tailwind theme (brand color palette & fonts)
├── postcss.config.js         # Tailwind + Autoprefixer pipeline
├── .gitignore
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 (LTS recommended)
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd maison_doree_react

# Install dependencies
npm install
```

### Image Assets

Product images are served from `public/images/`. Place the required files into that folder before running the dev server:

```
public/images/
├── maison-hero-01.jpg    # Hero slide 1 — Serpentine Collection
├── maison-hero-02.jpg    # Hero slide 2 / Featured Piece — Aurora Pendant
├── maison-hero-03.jpg    # Hero slide 3 — Heritage Rings
├── maison-doree-01.jpg   # Collection — Everyday Elegance
├── maison-doree-02.jpg   # Collection — Statement
├── maison-doree-03.jpg   # Collection — Heritage
├── maison-doree-04.jpg   # Collection — Men's
├── maison-doree-05.jpg   # Story — Goldsmith at work
├── maison-doree-06.jpg   # Story — Crafting detail
├── maison-doree-07.jpg   # Craftsmanship section
├── avatar-01.jpg         # Testimonial — Catherine W.
├── avatar-02.jpg         # Testimonial — Michael T.
└── avatar-03.jpg         # Testimonial — Eleanor M.
```

### Development

```bash
npm run dev
# Opens at http://localhost:5173 with HMR
```

### Build for Production

```bash
npm run build
# Output → dist/
```

### Preview Production Build Locally

```bash
npm run preview
```

### Run Tests

```bash
npm run test
# 18 tests across 8 test files
```

---

## 🎨 Design System

Design tokens are defined as CSS custom properties in `src/index.css` and mirrored in `tailwind.config.js`.

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--color-cream` | `#FFFBF5` | Page background |
| `--color-ivory` | `#F7F3ED` | Alternate section backgrounds |
| `--color-gold` | `#B8860B` | Brand accent, hover links |
| `--color-gold-light` | `#D4A853` | Footer headings, signature |
| `--color-gold-dark` | `#8B6914` | Prices, stat numbers |
| `--color-charcoal` | `#1C1C1C` | Primary text, buttons |
| `--color-taupe` | `#A69080` | Secondary / muted text |

### Routing

| Path | Component | Description |
|---|---|---|
| `/` | `Home` | Full landing page |
| `/detail` | `Detail` | Gallery / template detail page |

---

## 🧪 Testing

Tests are co-located with their components/pages using the `.test.jsx` suffix.

```
src/
├── App.test.jsx
├── components/
│   ├── Button.test.jsx
│   ├── CollectionCard.test.jsx
│   ├── Header.test.jsx
│   ├── Footer.test.jsx
│   └── Layout.test.jsx
└── pages/
    ├── Home.test.jsx
    └── Detail.test.jsx
```

```bash
npm run test
```

---

## ☁️ Deployment

This project is deployed on **Vercel** via the GitHub integration.

> 🔗 **Live URL:** [ecommerce-maison-doree-jewelry.vercel.app](https://ecommerce-maison-doree-jewelry.vercel.app)

### Deploy your own fork

1. Fork this repository on GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your fork
3. Framework preset: **Vite** (auto-detected)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy** ✅

---

## 📝 Roadmap

- [x] **M1** — Vite + React setup, Tailwind, Router, Vitest
- [x] **M2** — Layout, Header, Footer, image assets
- [x] **M3** — Home page, Detail page, client-side routing
- [x] **M4** — Automated tests (18 passing)
- [x] **M5** — `Button` & `CollectionCard` components, CSS consistency
- [ ] Hero image slideshow with React state (auto-advance)
- [ ] Appointment form with validation
- [ ] `Cart` page and individual product detail routes
- [ ] SEO — `<meta>` description and Open Graph tags per page

---

## 🙏 Credits

- Original HTML/CSS template: [TemplateMo 611 Maison Doree](https://templatemo.com/tm-611-maison-doree)
- Photography: [Unsplash](https://unsplash.com)
