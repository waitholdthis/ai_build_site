# SiteDrop AI — cinematic full-stack rebuild

A production-ready full-stack rebuild of the public SiteDrop AI landing page, built as a sharper agency operating-system demo with a real Express API behind the React/Vite interface.

## What was scraped from https://sitedrop.ai/

Publicly visible positioning, navigation, section structure, feature labels, demo metrics, pricing, FAQ topics, and testimonial content were captured and transformed into a stronger, functional website experience:

- Hero: “Build websites. Get paid.” / “Turn AI into income”
- Core claims: AI-powered, no-code, custom domains, 5-minute builds, recurring revenue, preview links, built-in hosting, unlimited revisions, client approval
- Workflow: start with a sentence, customize anything, launch your site
- Feature set: preview links, custom domains, hosting, revisions, AI design, recurring revenue
- Lead Finder: local businesses, no-website flags, phone numbers, CSV export concept
- Invoicing: PDF/send workflow, direct payments, no processor fees
- Pricing: Starter $25/mo, Pro $50/mo, Business $100/mo
- FAQ and footer structure

## Improvements shipped

- Cinematic responsive interface with glass navigation, animated capability marquee, luminous hero, and interactive product panels.
- Functional feature tabs instead of static marketing blocks.
- Lead finder connected to `/api/leads`, with local deterministic lead inventory and a clean upgrade path for Google Places.
- CSV export connected to `/api/export/leads`.
- Backend site generation connected to `/api/sites/generate`.
- Backend invoice creation connected to `/api/invoices`.
- Agency brief generation connected to `/api/brief`.
- Pricing CTAs connected to `/api/checkout`, with Stripe-ready setup fallback until real Stripe env vars are configured.
- Revenue calculator for site fees, retainers, clients, annual net, MRR, and break-even economics.
- Plan recommendation engine and backend service coverage backed by tests.
- FAQ uses native accessible disclosure elements.

## Backend services

The Express backend lives in `server/` and exposes:

- `GET /api/health`
- `GET /api/leads?category=...&city=...&onlyNoWebsite=true`
- `POST /api/export/leads`
- `POST /api/sites/generate`
- `POST /api/invoices`
- `POST /api/brief`
- `POST /api/checkout`

Optional production environment variables:

```bash
PORT=8787
CORS_ORIGIN=https://your-domain.com
GOOGLE_PLACES_API_KEY=...
STRIPE_SECRET_KEY=...
STRIPE_STARTER_PRICE_ID=...
STRIPE_PRO_PRICE_ID=...
STRIPE_BUSINESS_PRICE_ID=...
```

Without those keys, the backend still runs in setup/local mode with deterministic demo data and mailto checkout/invoice fallbacks.

## Run locally

Frontend dev server only:

```bash
npm install
npm run dev
```

Full-stack API/static server after building:

```bash
npm install
npm run build
npm start
```

Development API server:

```bash
npm run dev:api
```

Vite proxies `/api` to `http://127.0.0.1:8787` in development.

## Verify

```bash
npm test
npm run build
```

API smoke example:

```bash
curl http://127.0.0.1:8787/api/health
curl 'http://127.0.0.1:8787/api/leads?category=Dentists&city=Austin&onlyNoWebsite=true'
```

## Stack

- Vite
- React
- TypeScript
- Express
- Vitest
- Lucide icons
- CSS-only cinematic design system
