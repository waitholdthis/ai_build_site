export type Plan = {
  name: string;
  price: number;
  credits: number;
  searches: number;
  support: 'Standard' | 'Priority';
  popular?: boolean;
};

export type Lead = {
  id: number | string;
  name: string;
  category: string;
  city: string;
  rating: number;
  phone: string;
  hasWebsite: boolean;
  revenueFit: number;
  address?: string;
  email?: string;
  source?: string;
};

export const scrapedSource = {
  brand: 'ClientForge AI',
  headline: 'Build websites. Find clients. Get paid.',
  coreOffer:
    'Create revenue-ready websites for local businesses in minutes, discover nearby prospects without websites, and turn each build into a paid client relationship.',
  claims: [
    'LLM-Powered',
    'No Code',
    'Local Lead Finder',
    '5-Minute Builds',
    'Recurring Revenue',
    '$500–$5K Per Site',
    'Instant Preview',
    'Client Outreach CSV',
    'Built-in Hosting Path',
    'Unlimited Revisions',
    'Invoice Ready'
  ],
  workflow: [
    ['01', 'Find a local opportunity', 'Search by niche and city. ClientForge ranks businesses with no website and strong revenue fit.'],
    ['02', 'Generate the website', 'Use the connected LLM builder to create a premium preview with local copy, sections, and booking CTA.'],
    ['03', 'Close and collect', 'Export the lead list, send the preview, create the invoice, and package the client into a monthly care plan.']
  ],
  faqs: [
    ['What kinds of pages can ClientForge build?', 'Landing pages and starter websites for local businesses — restaurants, gyms, salons, dentists, contractors, service pros, events, and online stores.'],
    ['Do I need to know how to code?', 'No. Describe the business in plain English, then generate a preview and use the backend workflow to package the offer.'],
    ['How does Lead Finder get its data?', 'In setup mode it uses deterministic local demo data. In production, add GOOGLE_PLACES_API_KEY to search live Google Places-style local listings and web-presence signals.'],
    ['Is the website builder connected to an LLM?', 'Yes. The backend uses an OpenAI-compatible LLM endpoint. This deployment defaults to local Ollama when available and falls back to a deterministic conversion template if the model is offline.'],
    ['How does invoicing work?', 'Create professional invoice records, calculate upfront plus recurring revenue, and connect Stripe Checkout by setting STRIPE_SECRET_KEY and plan price IDs.']
  ]
};

export const features = [
  {
    title: 'Preview Links',
    description: 'Share a private client preview with generated copy, service sections, and a clear call-to-action before publishing.',
    metric: 'Live preview URL',
    proof: ['clientforge.app/p/L0t2-Bvk9', 'Client: “Can the hero be darker?”', 'Approval checkpoint']
  },
  {
    title: 'Local Lead Finder',
    description: 'Search niches and cities, prioritize businesses without websites, and export outreach-ready CSVs.',
    metric: 'No-site filter',
    proof: ['Google Places-ready', 'Revenue-fit score', 'CSV export']
  },
  {
    title: 'Custom Domains',
    description: 'One-click publishing path to any domain with guided DNS, SSL, and launch validation.',
    metric: '1-click live',
    proof: ['Connect domain', 'SSL auto-configured', 'Launch checklist passed']
  },
  {
    title: 'Built-in Hosting',
    description: 'Fast global hosting included, with uptime visibility and client-safe maintenance reporting.',
    metric: '0.42s load target',
    proof: ['99.99% uptime target', 'Edge-ready', 'Performance report']
  },
  {
    title: 'AI-Powered Design',
    description: 'Layout, typography, palette, copy direction, and section sequencing generated for the industry.',
    metric: 'LLM connected',
    proof: ['Local Ollama support', 'OpenAI-compatible API', 'Deterministic fallback']
  },
  {
    title: 'Recurring Revenue',
    description: 'Package hosting, maintenance, copy updates, and monthly analytics into retainers clients understand.',
    metric: '$2,400/client/yr',
    proof: ['$3,400 MRR model', '14 clients on retainer', 'Invoice cadence']
  }
];

export const plans: Plan[] = [
  { name: 'Starter', price: 25, credits: 100, searches: 5, support: 'Standard' },
  { name: 'Pro', price: 50, credits: 200, searches: 25, support: 'Priority', popular: true },
  { name: 'Business', price: 100, credits: 500, searches: 100, support: 'Priority' }
];

export const leads: Lead[] = [
  { id: 1, name: 'Lotus & Linen', category: 'Yoga studios', city: 'Austin, TX', rating: 4.7, phone: '(512) 555-0142', hasWebsite: false, revenueFit: 2400, source: 'local-demo' },
  { id: 2, name: 'Mat & Mantra', category: 'Yoga studios', city: 'Austin, TX', rating: 4.8, phone: '(512) 555-0143', hasWebsite: false, revenueFit: 3200, source: 'local-demo' },
  { id: 3, name: 'Sunrise Flow', category: 'Yoga studios', city: 'Austin, TX', rating: 4.7, phone: '(512) 555-0144', hasWebsite: true, revenueFit: 1200, source: 'local-demo' },
  { id: 4, name: 'Stillwater', category: 'Yoga studios', city: 'Austin, TX', rating: 4.8, phone: '(512) 555-0145', hasWebsite: false, revenueFit: 2800, source: 'local-demo' },
  { id: 5, name: 'Bluebonnet Dental', category: 'Dentists', city: 'Austin, TX', rating: 4.9, phone: '(512) 555-0172', hasWebsite: false, revenueFit: 5000, source: 'local-demo' },
  { id: 6, name: 'Copper Kettle Café', category: 'Restaurants', city: 'Raleigh, NC', rating: 4.6, phone: '(919) 555-0198', hasWebsite: false, revenueFit: 3600, source: 'local-demo' }
];

export const testimonials = [
  ['Priya Anand', 'Owner, Lotus Linen Yoga', 'I described my studio in one sentence and had a beautiful website by lunch. My first booking came in that night.'],
  ['Sarah Chen', 'Dentist, Bluebonnet', 'ClientForge made me a page that looks better than what my old agency charged me $4,000 for.'],
  ['Jasmine Rivera', 'Boutique owner, NYC', 'I run my whole side hustle off ClientForge. New page, send an invoice, get paid — all in one afternoon.']
];
