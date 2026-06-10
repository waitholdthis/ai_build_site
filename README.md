# SiteDrop AI — cinematic rebuild

A production-ready front-end rebuild of the public SiteDrop AI landing page, built as a sharper agency operating-system demo.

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
- Working lead finder demo with category/location filters, “no website only” switch, revenue-fit data, and CSV copy/export.
- Revenue calculator for site fees, retainers, clients, annual net, MRR, and break-even economics.
- Plan recommendation engine backed by tests.
- FAQ uses native accessible disclosure elements.
- No backend or secrets required; deploys as static Vite app.

## Run locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm test
npm run build
```

## Stack

- Vite
- React
- TypeScript
- Vitest
- Lucide icons
- CSS-only cinematic design system
