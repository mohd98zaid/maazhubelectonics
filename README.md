# MaazHub (`maazhubelectonics.com`)

> **Capture. Play. Repeat.** — Buy, sell, and trade cameras, lenses, gaming consoles, games, and accessories with direct WhatsApp order confirmation.

## Overview

MaazHub is a dark-themed electronics storefront built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui. Instead of online card payments or user accounts, visitors browse products, build a persisted cart, fill out a short delivery form, and submit their order directly to the seller via WhatsApp (`wa.me`).

## Key Features

- **Storefront & Catalog (`/`, `/products`, `/products/:id`):** Hero showcase, promotional cards, category chips with live counts, filter sidebar/mobile drawer (category, brand, AED price range, availability), search, sorting, pagination, Quick View dialog, and multi-image product gallery.
- **Cart & WhatsApp Order Flow (`/cart`, `/checkout`, `/order-confirmation/:orderId`):** Zustand cart persisted in `localStorage`, UAE 9–10 digit phone & address validation, `MHYYYYMMDDXXXX` order ID generation, local order saving, and prefilled WhatsApp checkout under 1,500 characters.
- **Seller Admin (`/admin`):** Passcode-protected portal with product add/edit/delete, browser-side `800px` image resizing & compression, JSON catalog export/import (`products.json`), and order status tracking (`New`, `Contacted`, `Completed`).
- **Responsive & Accessible:** Built for `390px` (bottom `MobileTabBar` + 2-column grid), `768px`, and `1440px` (sticky `Navbar` + 4-column grid), with `44px` mobile touch targets and UAE AED (`en-AE`) formatting.

## Tech Stack

- **Framework:** Vite, React, TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui (Radix primitives), Lucide React
- **Routing & State:** React Router, Zustand (`localStorage` persistence)
- **Data:** `src/data/products.json` merged with browser `localStorage` via `src/lib/productService.ts` and `src/lib/orderService.ts`

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

### Useful Scripts

- `npm run dev` — Start the Vite development server
- `npm run lint` — Run `oxlint` checks
- `npm run build` — Run `tsc -b` type check and `vite build` production bundle
- `npm run preview` — Preview the production build locally

## Environment Variables (`.env`)

Copy `.env.example` to `.env` at the project root:

```env
# Seller WhatsApp number in international format (no '+' and no spaces)
VITE_SELLER_WHATSAPP=971501234567

# Passcode for /admin (defaults to 'changeme' with a visible warning)
VITE_ADMIN_PASSCODE=your-secure-passcode
```

## How to Add or Update Products

1. **Quick Seller Admin (`/admin`):**
   - Unlock `/admin` using `VITE_ADMIN_PASSCODE`.
   - Use **Add New Product** to create items with up to 4 images (resized to `<= 800px` wide and compressed in-browser).
   - Seller additions and orders live in the current browser's `localStorage` until a real database is connected.
2. **Persist Across All Visitors (`src/data/products.json`):**
   - In `/admin`, click **Export Products** to download the merged `products.json` file.
   - Replace `src/data/products.json` in this repository (and add any local images under `public/images/products/`), then rebuild and deploy.

## Folder Structure

```text
maazhubelectonics/
├── .agent/                 # Rules, skills, and workflows
├── docs/                   # design_tokens.md and design_spec.md
├── public/
│   ├── favicon.svg
│   └── images/products/    # Studio product photos & placeholders
├── src/
│   ├── components/
│   │   ├── common/         # ProductCard, FilterSidebar, QuickViewDialog, etc.
│   │   ├── layout/         # Navbar, Footer, MobileTabBar, FloatingWhatsAppButton
│   │   └── ui/             # shadcn/ui primitives
│   ├── data/               # Base products.json catalog
│   ├── lib/                # site.ts, productService, orderService, whatsapp, imageProcessor
│   ├── pages/              # Storefront, Admin, and static pages
│   ├── store/              # Zustand cart store
│   ├── styles/             # globals.css theme tokens
│   └── types/              # TypeScript domain models
├── .env.example
├── .gitignore
└── README.md
```

## Deploying

This is a static single-page Vite app (`dist/`). Configure your host (Vercel, Netlify, Cloudflare Pages, etc.) with:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** Set `VITE_SELLER_WHATSAPP` and `VITE_ADMIN_PASSCODE` in your hosting dashboard.
- **SPA fallback:** Route all paths (`/*`) to `index.html` so deep links like `/products`, `/cart`, and `/admin` resolve properly.
