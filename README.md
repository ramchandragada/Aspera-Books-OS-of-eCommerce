# GSTCO Books

Marketing and lead-generation site for **GSTCO Books** — the books, GST filing, and CA-support service from Aspera Technologies Pvt Ltd (parent of thegstco.com), built for Indian e-commerce sellers.

## Stack

- Next.js 15 (App Router, RSC) + TypeScript strict
- Tailwind CSS v4 (CSS-first theme)
- React Hook Form + Zod (shared client/server validation)
- Prisma + PostgreSQL (Railway)
- Radix UI primitives
- lucide-react icons
- Resend (email, Phase 2)
- Razorpay (payments, Phase 2)

## Getting started

```bash
cp .env.example .env.local
npm install
npm run prisma:generate
npm run dev
```

Open http://localhost:3000.

## Environment

See `.env.example` for all environment variables. For local dev you only need
`DATABASE_URL` (or leave it empty — the lead action degrades to console logging).

## Source-of-truth files

These drive pricing, features, and content across the whole site. Edit here,
not in pages:

- `content/tiers.ts` — the four plans + Rescue: prices, features, onboarding
- `content/faqs.ts` — FAQ blocks (home, pricing, rescue)
- `content/testimonials.ts` — social proof
- `content/offices.ts` — real office directory across 17 states
- `content/posts.ts` — blog posts (add new entries here)
- `lib/site.ts` — brand, phone/WhatsApp, URL, stats

## Routes

| Route | What |
|---|---|
| `/` | Homepage — hero, trust, problem, how-it-works, pricing preview, testimonials, rescue banner, lead form, FAQ |
| `/pricing` | Interactive calculator with URL-encoded state + full tier cards |
| `/rescue` | High-intent landing page for suspension cases |
| `/filing`, `/books`, `/premium`, `/ca-support` | Per-tier pages (shared template in `components/marketing/tier-page.tsx`) |
| `/about`, `/contact` | Standard company pages |
| `/resources`, `/resources/[slug]` | Blog (markdown content in `content/posts.ts`) |
| `/dashboard` | Phase-2 placeholder (auth-gated later) |
| `/terms`, `/privacy`, `/refund` | Legal stubs (draft — pending legal review) |

## Pricing logic

Lives in `lib/pricing.ts`. Single entry point: `recommend({ gstins, marketplaces, situation })`.
Unit tests in `tests/pricing.test.ts` (run with `node --test tests/pricing.test.ts`).

## Analytics events

Typed helper in `lib/analytics.ts`. Events emitted:

- `lead_form_started`
- `lead_form_completed`
- `pricing_calculator_interacted`
- `whatsapp_cta_clicked`
- `rescue_cta_clicked`
- `tier_card_clicked`
- `phone_cta_clicked`

Routes to PostHog + GTM dataLayer. No-op if those globals aren't loaded.

## Phase 1 status

- [x] Homepage
- [x] All four service pages
- [x] Rescue page
- [x] Pricing calculator
- [x] About, Contact
- [x] Lead form + server action + Prisma
- [x] SEO (sitemap, robots, structured data, OG image)
- [x] 3 seed blog posts
- [ ] Deployed to Vercel preview (next step)
- [ ] CRM routing verified end-to-end (depends on HubSpot token)

## Phase 2 (not built yet)

Auth (Clerk recommended), Razorpay subscriptions, full Hindi i18n, customer
dashboard, Calendly, WhatsApp Business API automation.

## License

Proprietary — © Aspera Technologies Pvt Ltd.
