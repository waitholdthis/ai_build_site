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
};

export const scrapedSource = {
  brand: 'SiteDrop AI',
  headline: 'Build websites. Get paid.',
  coreOffer:
    'Create stunning websites for local businesses in minutes with AI. No coding needed. Charge $500–$5,000 per site.',
  claims: [
    'AI-Powered',
    'No Code',
    'Custom Domains',
    '5-Minute Builds',
    'Recurring Revenue',
    '$500–$5K Per Site',
    'Instant Deploy',
    'Preview Links',
    'Built-in Hosting',
    'Unlimited Revisions',
    'Client Approval'
  ],
  workflow: [
    ['01', 'Start with a sentence', 'Tell SiteDrop what you want. Watch it turn your idea into a real website.'],
    ['02', 'Customize anything', 'Edit text, swap images, change colors — by clicking or just asking.'],
    ['03', 'Launch your site', 'Connect a domain in seconds. Hosting is built in.']
  ],
  faqs: [
    ['What kinds of pages can SiteDrop build?', 'Landing pages for small businesses — restaurants, gyms, salons, freelancers, services, events, and online stores.'],
    ['Do I need to know how to code?', 'Not at all. Describe what you want in plain English, then change the site by asking.'],
    ['How does Lead Finder get its data?', 'It pulls from Google Business-style local listings and enriches phone, email, and web-presence signals.'],
    ['How does invoicing work?', 'Create professional invoices, export PDFs, track payment status, and let clients pay you directly.']
  ]
};

export const features = [
  {
    title: 'Preview Links',
    description: 'Share a private client preview with live updates, comments, and approval state before publishing.',
    metric: '2 viewers live',
    proof: ['sitedrop.app/p/L0t2-Bvk9', 'Client: “Can the hero be darker?”', 'Approval checkpoint']
  },
  {
    title: 'Custom Domains',
    description: 'One-click publishing to any domain with guided DNS, SSL, and launch validation.',
    metric: '1-click live',
    proof: ['Connect domain', 'SSL auto-configured', 'Launch checklist passed']
  },
  {
    title: 'Built-in Hosting',
    description: 'Fast global hosting included, with uptime visibility and client-safe maintenance reporting.',
    metric: '0.42s load',
    proof: ['99.99% uptime target', '112 edge nodes', 'Performance report']
  },
  {
    title: 'Unlimited Revisions',
    description: 'Plain-English edits, version snapshots, and client change requests without rebuilding from scratch.',
    metric: '∞ edits',
    proof: ['Change hero tone', 'Swap gallery', 'Restore previous version']
  },
  {
    title: 'AI-Powered Design',
    description: 'Layout, typography, palette, copy direction, and section sequencing generated for the industry.',
    metric: 'Claude-grade taste',
    proof: ['AI palette picker', 'Type pairings', 'Industry-aware sections']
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
  { id: 1, name: 'Lotus & Linen', category: 'Yoga studios', city: 'Austin, TX', rating: 4.7, phone: '(512) 555-0142', hasWebsite: false, revenueFit: 2400 },
  { id: 2, name: 'Mat & Mantra', category: 'Yoga studios', city: 'Austin, TX', rating: 4.8, phone: '(512) 555-0143', hasWebsite: false, revenueFit: 3200 },
  { id: 3, name: 'Sunrise Flow', category: 'Yoga studios', city: 'Austin, TX', rating: 4.7, phone: '(512) 555-0144', hasWebsite: true, revenueFit: 1200 },
  { id: 4, name: 'Stillwater', category: 'Yoga studios', city: 'Austin, TX', rating: 4.8, phone: '(512) 555-0145', hasWebsite: false, revenueFit: 2800 },
  { id: 5, name: 'Bluebonnet Dental', category: 'Dentists', city: 'Austin, TX', rating: 4.9, phone: '(512) 555-0172', hasWebsite: false, revenueFit: 5000 },
  { id: 6, name: 'Copper Kettle Café', category: 'Restaurants', city: 'Raleigh, NC', rating: 4.6, phone: '(919) 555-0198', hasWebsite: false, revenueFit: 3600 }
];

export const testimonials = [
  ['Priya Anand', 'Owner, Lotus Linen Yoga', 'I described my studio in one sentence and had a beautiful website by lunch. My first booking came in that night.'],
  ['Sarah Chen', 'Dentist, Bluebonnet', 'I am not techy. SiteDrop made me a page that looks better than what my old agency charged me $4,000 for.'],
  ['Jasmine Rivera', 'Boutique owner, NYC', 'I run my whole side hustle off SiteDrop. New page, send an invoice, get paid — all in one afternoon.']
];
