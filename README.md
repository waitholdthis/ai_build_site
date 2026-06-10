# ClientForge AI — revenue-ready full-stack agency OS

ClientForge AI is a production-oriented React/Express application for launching a local web-agency offer: find businesses without websites, generate a client-ready website preview with an LLM-backed builder, export leads, create invoices, and route buyers into checkout.

## Historical source reference

The public `https://sitedrop.ai/` site was used only as market/positioning reference. The rebuild keeps the useful primitives — AI website generation, preview links, local-business focus, pricing, lead discovery, invoices, and recurring revenue — then turns them into a stronger, money-focused product named ClientForge AI.

## What is better now

- Stronger brand: ClientForge AI, positioned around revenue, local customers, and closing paid web-design clients.
- Real Express backend instead of a static page.
- LLM-backed website generation at `/api/sites/generate` using an OpenAI-compatible chat endpoint.
- Deterministic website-generation fallback when no LLM is online, so demos never fail.
- Generated preview route at `/previews/:token` serving the generated HTML.
- Lead Finder at `/api/leads` with no-website filtering, revenue-fit scoring, CSV export, and optional Google Places live data.
- Invoice creation at `/api/invoices` with upfront and recurring revenue math.
- Agency brief generation at `/api/brief` for outreach/campaign summaries.
- Stripe-ready checkout at `/api/checkout` with safe setup-mode fallback when Stripe keys are absent.
- Responsive cinematic UI wired to every backend workflow.
- Automated tests covering engine logic and backend service behavior.

## Backend services

The Express backend lives in `server/` and exposes:

- `GET /api/health`
- `GET /api/leads?category=...&city=...&onlyNoWebsite=true`
- `POST /api/export/leads`
- `POST /api/sites/generate`
- `GET /previews/:token`
- `POST /api/invoices`
- `POST /api/brief`
- `POST /api/checkout`

## Environment variables

All integrations are optional. Without keys, the product still runs in local/setup mode.

```bash
PORT=8787
CORS_ORIGIN=https://your-domain.com

# LLM: any OpenAI-compatible endpoint. Defaults to local Ollama.
LLM_API_BASE=http://127.0.0.1:11434/v1
LLM_API_KEY=llm-key-placeholder
LLM_MODEL=qwen2.5:3b
LLM_TIMEOUT_MS=25000

# Live local-business data.
GOOGLE_PLACES_API_KEY=places-key-placeholder

# Live payments.
STRIPE_SECRET_KEY=stripe-key-placeholder
STRIPE_STARTER_PRICE_ID=price-starter-placeholder
STRIPE_PRO_PRICE_ID=price-pro-placeholder
STRIPE_BUSINESS_PRICE_ID=price-business-placeholder
PUBLIC_SUCCESS_URL=https://your-domain.com/success
PUBLIC_CANCEL_URL=https://your-domain.com/#pricing
```

## Run locally

```bash
npm install
npm run build
npm start
```

Development mode:

```bash
npm run dev:api
npm run dev
```

Vite proxies `/api` to `http://127.0.0.1:8787` in development.

## Verify

```bash
npm test
npm run build
```

API smoke examples:

```bash
curl http://127.0.0.1:8787/api/health
curl 'http://127.0.0.1:8787/api/leads?category=Dentists&city=Austin&onlyNoWebsite=true'
curl -X POST http://127.0.0.1:8787/api/sites/generate   -H 'Content-Type: application/json'   -d '{"businessName":"Bluebonnet Dental","industry":"Dentists","city":"Austin","tone":"premium"}'
```

## Stack

- Vite
- React
- TypeScript
- Express
- Vitest
- Lucide icons
- CSS-only cinematic design system
