# Vartiz Life Science — pharma-web

A production-quality marketing and product-catalog website for a generic pharmaceutical
manufacturer, built with Next.js 15, TypeScript, Tailwind CSS and shadcn/ui.

> **Demo content:** contact details, certifications, company stats and product codes are
> placeholders. Every company-specific value lives in [`src/config/site.ts`](src/config/site.ts).
> The site shows product information only and makes **no medical or treatment claims**.

![Home page](docs/screenshots/home.png)

## Results

| Metric | Result |
| --- | --- |
| Lighthouse (all 6 page types, mobile + desktop) | **100 / 100 / 100 / 100** (Performance / Accessibility / Best Practices / SEO) |
| Largest Contentful Paint | 0.8 s mobile (simulated slow 4G), 0.2 s desktop |
| Cumulative Layout Shift | 0 |
| Automated accessibility | 0 axe-core WCAG 2.2 A/AA violations on every page, including form error states |
| Tests | 12 unit (Vitest) + 44 end-to-end (Playwright, desktop and mobile) |
| First-load JS | 108 kB home and product pages, 124 kB catalog |

Lighthouse was measured locally against `next start` in headless Chrome.

## Features

- **Home, About, Certifications, Contact** pages, responsive from 320 px up, with a mobile sheet menu.
- **Product catalog**: 22 sample generic products (`src/data/products.json`) with
  - full-text search across name, composition and strength (all terms must match)
  - filters by therapeutic category and dosage form
  - filter state kept in the URL (`/products?category=Cardiovascular&form=Tablet`) so results can be shared and the back button works
- **Product detail pages** built statically with `generateStaticParams`, a spec table, related products, and a
  "Request a quote" link that pre-fills the contact form.
- **Contact / quote form**: one zod schema used for client-side validation and for a server action,
  accessible error messages (`aria-invalid`, `aria-describedby`, focus moves to the first error), and a honeypot for bots.
  No backend yet (Phase 2 adds Supabase + Resend).
- **SEO**: per-page metadata and canonicals, Open Graph image generated with `next/og`, `sitemap.xml`, `robots.txt`,
  Organization and BreadcrumbList JSON-LD.
- **Accessibility (WCAG AA)**: skip link, landmarks, one `h1` per page, visible focus rings, AA colour
  contrast, `aria-current` navigation, live-region result counts.
- **Data integrity**: `products.json` is validated with zod at build time, and a unit test checks that no product text contains treatment-claim words.

| Catalog | Product detail |
| --- | --- |
| ![Products](docs/screenshots/products.png) | ![Product detail](docs/screenshots/product-detail.png) |
| **Certifications** | **Form validation** |
| ![Certifications](docs/screenshots/certifications.png) | ![Contact form validation](docs/screenshots/contact-validation.png) |

<img src="docs/screenshots/mobile-home.png" alt="Mobile home page" width="300">

## Tech stack

Next.js 15 (App Router, React 19, Server Components and Server Actions) · TypeScript · Tailwind CSS v4 ·
shadcn/ui (Radix) · zod · Vitest · Playwright + axe-core · GitHub Actions

## Getting started

Requires Node.js 20.9+ (CI uses Node 24).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest unit tests |
| `npm run test:e2e` | Playwright e2e and accessibility tests (builds and serves on port 3100) |
| `npm run check` | Lint, typecheck and unit tests |

First time running e2e tests locally:

```bash
npx playwright install chromium
```

### Environment

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute URL used in canonicals, sitemap and Open Graph | `http://localhost:3000` |

## Project structure

```
src/
  app/                  routes (App Router): /, /about, /products, /products/[slug],
                        /certifications, /contact, sitemap.ts, robots.ts, opengraph-image.tsx
  components/           site header/footer, product card + catalog, inquiry form
  components/ui/        shadcn/ui primitives
  config/site.ts        ← all company-specific values (name, contact, address, nav, stats)
  data/products.json    sample catalog
  lib/                  product data + filtering, inquiry zod schema
tests/
  unit/                 Vitest
  e2e/                  Playwright (navigation, catalog, contact form, axe a11y)
.github/workflows/ci.yml  lint → typecheck → unit → build → e2e
```

## Rebranding for a real company

1. Edit `src/config/site.ts` (name, contact, address, stats) and set `isPlaceholder: false`.
2. Change the colour tokens marked **BRAND COLOURS** in `src/app/globals.css`, plus `themeColor` in
   `src/app/layout.tsx` and the colours in `src/app/icon.svg` and `src/app/opengraph-image.tsx`.
3. Replace the logo in `src/components/logo.tsx` and the certificate list in `src/app/certifications/page.tsx`.
4. Replace `src/data/products.json` (the schema is in `src/lib/products.ts`).

## Roadmap

1. ✅ **MVP**: this release.
2. Supabase-backed inquiries, Resend email notifications, and a simple admin page.
3. Sanity CMS for product editing.
4. RAG product assistant over the catalog, with guardrails that refuse medical questions and a small eval set.
5. MCP server exposing the catalog; Gujarati/Hindi i18n.
