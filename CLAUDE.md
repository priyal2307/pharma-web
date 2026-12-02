# pharma-web — project context

Priyal's portfolio project: a production-quality website for a pharmaceutical company.
Long-term it may become the real site for her father's pharma company, but **for now the
brand is fictional/placeholder** (pending an F-1 check with CSULB's international office).
Keep all company-specific values (name, logo, address, contact, colors) in ONE config file
(`src/config/site.ts`) so the real company can be swapped in later.

## Goals
- Usable, real-world-quality site (not a toy demo).
- Modern stack that strengthens her SWE/AI resume, with measurable results
  (Lighthouse scores, test coverage, later traffic/inquiry numbers).

## Stack
- Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- zod for validation
- Later: Supabase (Postgres) for inquiries, Resend for email, Sanity CMS for products
- Deploy: Vercel; CI: GitHub Actions; tests: Playwright (+ Vitest for units)

## Roadmap
1. **MVP**: Home, About, Products catalog (search + filter by category / dosage form) from
   ~20 sample generic products in `src/data/products.json`, Certifications (placeholder
   GMP/ISO), Contact/Quote form (zod-validated), SEO metadata + sitemap, responsive,
   accessible (WCAG AA), Lighthouse 95+.
2. Supabase-backed inquiries + Resend email notifications + simple admin page.
3. Sanity CMS so products are editable without code.
4. RAG product assistant over the catalog (guardrails: refuse medical/treatment questions;
   small eval set).
5. MCP server exposing the product catalog; Gujarati/Hindi i18n.

## Rules
- **No medical or treatment claims.** Product info only (name, composition, strength,
  dosage form, pack size). Any AI assistant must refuse medical advice.
- Sample data must be generic/public (e.g., common generic drug names) — no real company data yet.
- Small, focused commits. Keep README updated with screenshots and setup steps.

## Environment notes
- Mac (Apple Silicon). Homebrew at `/opt/homebrew/bin/brew`.
- Node.js was NOT installed as of 2026-12-01 — install with `/opt/homebrew/bin/brew install node`
  before scaffolding.
