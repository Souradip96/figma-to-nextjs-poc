# Figma to Next.js — POC

A proof of concept demonstrating a **Figma → Builder.io → Next.js** workflow. The goal was to take a real e-commerce UI design from Figma and convert it into production-ready React components using the Builder.io Visual Copilot extension, then wire everything together inside a Next.js app with Tailwind CSS.

---

## What We Did

### The Workflow

```
Figma Design File
       ↓
Builder.io Visual Copilot
       ↓
Auto-generated React + Tailwind CSS components
       ↓
Next.js 16 App (App Router)
       ↓
Running homepage with all components assembled
```

1. **Started with a Figma file** — a fully designed e-commerce storefront UI (electronics store).
2. **Used Builder.io's Visual Copilot** extension to select frames/sections in Figma and export them directly as React + Tailwind CSS components.
3. **Collected all generated components** into a `/components` folder — each component maps 1:1 to a section of the original Figma design.
4. **Scaffolded a Next.js project** around those components — added `app/`, config files, Tailwind setup, and wired the home page to render the full layout.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Next.js 16](https://nextjs.org/) | React framework (App Router) |
| [React 19](https://react.dev/) | UI library |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Builder.io Visual Copilot](https://www.builder.io/blog/figma-to-code) | Figma → React/Tailwind code generation |

---

## Project Structure

```
ecomerce/
├── app/
│   ├── globals.css          # Tailwind base imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Home page → renders EcommerceHomepage
│
├── components/
│   ├── EcommerceHomepage.tsx   # Root component — assembles all sections
│   ├── Header.tsx              # Top bar: hotline, language, currency
│   ├── Navigation.tsx          # Logo, nav links, cart, user
│   ├── SearchSection.tsx       # Search bar + trust badges (green bar)
│   ├── CategorySidebar.tsx     # Left sidebar category list
│   ├── HeroBanner.tsx          # Main hero banner with product highlight
│   ├── ProductShowcase.tsx     # Two-column mini product banners
│   ├── SideProducts.tsx        # Right column product cards
│   ├── FeaturedBrands.tsx      # Brand logo grid
│   ├── TopCategories.tsx       # Category icons with images
│   ├── DealsOfTheDay.tsx       # Deal card with countdown timer
│   ├── SideAds.tsx             # Right column advertisement banners
│   ├── MembershipBanner.tsx    # Free shipping membership strip
│   ├── ProductTabs.tsx         # Best Seller / New In / Popular tabs
│   ├── BrandNewProducts.tsx    # 4-column new product cards
│   ├── CategorySection.tsx     # Full-width category section (reusable)
│   ├── CategoryGrid.tsx        # 3-column category grid (reusable)
│   ├── PromoBanners.tsx        # 10% back + download app banners
│   ├── RecentlyViewed.tsx      # Recently viewed products row
│   └── Footer.tsx              # Footer with description text
│
├── next.config.ts           # Next.js config (builder.io image domain)
├── tailwind.config.ts       # Tailwind content paths
├── postcss.config.mjs       # PostCSS for Tailwind
├── tsconfig.json            # TypeScript config
└── package.json
```

---

## Components Overview

| Component | Section in Design |
|-----------|------------------|
| `Header` | Very top bar — hotline number, language & currency selectors |
| `Navigation` | Main nav — logo, menu links, user account, cart |
| `SearchSection` | Green search bar with trust badges |
| `CategorySidebar` | Left sidebar with category links and SALE badge |
| `HeroBanner` | Large hero image with product callout and slider controls |
| `ProductShowcase` | Two small featured product banners below hero |
| `SideProducts` | Right-side product highlight cards (watch, camera) |
| `FeaturedBrands` | Brand logo strip (Apple, Samsung, etc.) |
| `TopCategories` | Category thumbnails (Laptops, PC Gaming, Headphones, Monitors) |
| `DealsOfTheDay` | Product deal with pricing, specs, countdown timer, stock bar |
| `SideAds` | Three stacked advertisement images |
| `MembershipBanner` | Full-width free shipping membership banner |
| `ProductTabs` | Tabbed product listing (Best Seller / New In / Popular) |
| `BrandNewProducts` | 4-column brand new product cards with Shop Now CTA |
| `CategorySection` | Reusable — used for Cellphones and Laptops sections |
| `CategoryGrid` | Reusable — used for Audio, Gaming, Office sections |
| `PromoBanners` | 10% cashback promo + download app with phone input |
| `RecentlyViewed` | Horizontal recently viewed product cards |
| `Footer` | Brand description and footer text |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

### Build for Production

```bash
npm run build
npm start
```

---

## Key Notes

- All components are **`"use client"`** components — they were generated by Builder.io's Visual Copilot which outputs client components by default.
- Images are served from `api.builder.io` — this domain is whitelisted in `next.config.ts` under `images.remotePatterns`.
- The layout uses **raw Tailwind utility classes** exactly as exported by Visual Copilot — no custom CSS was written manually.
- `EcommerceHomepage.tsx` acts as the composition root, passing data props (category arrays, image URLs) into the reusable `CategorySection` and `CategoryGrid` components.

---

## What This POC Proves

- Builder.io's Visual Copilot can convert complex Figma frames into usable React + Tailwind components with minimal manual editing.
- The generated components are clean enough to drop directly into a Next.js App Router project.
- Multi-section pages can be assembled quickly by composing the generated components in a single parent.

---

## Limitations / Known Issues

- Some generated text is truncated (e.g. "Order Tracki" in the Header — reflects the Figma frame boundary).
- The deals countdown timer shows static/placeholder values — no live timer logic was added as this is a POC.
- No routing, state management, or API integration — purely a UI POC.
- Images depend on Builder.io's CDN; in a production build, images should be moved to a dedicated asset host.
