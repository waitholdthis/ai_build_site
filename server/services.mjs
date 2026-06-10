const BRAND_NAME = 'ClientForge AI';
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || 'hello@clientforge.ai';
const PREVIEW_DOMAIN = process.env.PREVIEW_DOMAIN || 'clientforge-preview.ai';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const generatedSites = new Map();

export const seedLeads = [
  { id: 'lotus-linen', name: 'Lotus & Linen', category: 'Yoga studios', city: 'Austin', rating: 4.8, phone: '(512) 555-0198', hasWebsite: false, revenueFit: 2400, address: '1801 E Cesar Chavez St, Austin, TX', email: 'hello@lotuslinen.example', source: 'local-demo' },
  { id: 'mat-mantra', name: 'Mat & Mantra', category: 'Yoga studios', city: 'Austin', rating: 4.6, phone: '(512) 555-0144', hasWebsite: false, revenueFit: 1800, address: '907 S Congress Ave, Austin, TX', email: 'studio@matmantra.example', source: 'local-demo' },
  { id: 'sunrise-flow', name: 'Sunrise Flow', category: 'Yoga studios', city: 'Austin', rating: 4.9, phone: '(512) 555-0161', hasWebsite: true, revenueFit: 900, address: '410 W 2nd St, Austin, TX', email: 'team@sunriseflow.example', source: 'local-demo' },
  { id: 'stillwater', name: 'Stillwater', category: 'Yoga studios', city: 'Austin', rating: 4.7, phone: '(512) 555-0182', hasWebsite: false, revenueFit: 2100, address: '75 Rainey St, Austin, TX', email: 'frontdesk@stillwater.example', source: 'local-demo' },
  { id: 'bluebonnet-dental', name: 'Bluebonnet Dental', category: 'Dentists', city: 'Austin', rating: 4.9, phone: '(512) 555-0102', hasWebsite: false, revenueFit: 5200, address: '2200 Guadalupe St, Austin, TX', email: 'office@bluebonnetdental.example', source: 'local-demo' },
  { id: 'copper-kettle', name: 'Copper Kettle Café', category: 'Restaurants', city: 'Raleigh', rating: 4.5, phone: '(919) 555-0117', hasWebsite: false, revenueFit: 3100, address: '315 W Martin St, Raleigh, NC', email: 'owner@copperkettle.example', source: 'local-demo' },
  { id: 'bragg-family-chiro', name: 'Bragg Family Chiropractic', category: 'Chiropractors', city: 'Fort Bragg', rating: 4.8, phone: '(910) 555-0171', hasWebsite: false, revenueFit: 4200, address: '100 Reilly Rd, Fort Bragg, NC', email: 'care@braggfamilychiro.example', source: 'local-demo' },
  { id: 'triangle-roofworks', name: 'Triangle RoofWorks', category: 'Roofers', city: 'Raleigh', rating: 4.7, phone: '(919) 555-0188', hasWebsite: false, revenueFit: 6800, address: '801 Hillsborough St, Raleigh, NC', email: 'quotes@triangleroofworks.example', source: 'local-demo' },
  { id: 'pine-state-plumbing', name: 'Pine State Plumbing', category: 'Plumbers', city: 'Fayetteville', rating: 4.6, phone: '(910) 555-0125', hasWebsite: false, revenueFit: 5900, address: '215 Hay St, Fayetteville, NC', email: 'service@pinestateplumbing.example', source: 'local-demo' },
  { id: 'summit-barber', name: 'Summit Barber Co.', category: 'Barbers', city: 'Charlotte', rating: 4.9, phone: '(704) 555-0139', hasWebsite: false, revenueFit: 2600, address: '1215 Central Ave, Charlotte, NC', email: 'chair@summitbarber.example', source: 'local-demo' }
];

function slugify(value) {
  return String(value || 'client-site').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'client-site';
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
}

function parseAddress(place) {
  const address = place.formatted_address || place.vicinity || '';
  const cityGuess = address.split(',').at(-3)?.trim() || address.split(',').at(-2)?.trim() || '';
  return { address, cityGuess };
}

function scoreRevenueFit(category = '', rating = 4.5, hasWebsite = false) {
  const c = String(category).toLowerCase();
  const base = c.includes('dent') || c.includes('roof') || c.includes('plumb') || c.includes('chiro') ? 5200 : c.includes('restaurant') ? 3300 : c.includes('barber') || c.includes('salon') ? 2600 : 2400;
  return Math.round((base + Number(rating || 4.2) * 180 - (hasWebsite ? 1300 : 0)) / 100) * 100;
}

export async function searchLeads({ category = '', city = '', onlyNoWebsite = true, limit = 25 } = {}) {
  const c = String(category).trim().toLowerCase();
  const loc = String(city).trim().toLowerCase();

  if (process.env.GOOGLE_PLACES_API_KEY && (c || loc)) {
    try {
      return await searchGooglePlaces({ category, city, onlyNoWebsite, limit });
    } catch (error) {
      console.warn(`Google Places lookup failed; using local lead inventory: ${error.message}`);
    }
  }

  return seedLeads
    .filter((lead) => !c || lead.category.toLowerCase().includes(c) || lead.name.toLowerCase().includes(c))
    .filter((lead) => !loc || lead.city.toLowerCase().includes(loc) || lead.address.toLowerCase().includes(loc))
    .filter((lead) => !onlyNoWebsite || !lead.hasWebsite)
    .sort((a, b) => Number(a.hasWebsite) - Number(b.hasWebsite) || b.revenueFit - a.revenueFit)
    .slice(0, Number(limit) || 25);
}

async function searchGooglePlaces({ category = '', city = '', onlyNoWebsite = true, limit = 25 } = {}) {
  const query = encodeURIComponent(`${category || 'local business'} in ${city || 'United States'}`.trim());
  const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&key=${process.env.GOOGLE_PLACES_API_KEY}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Places status ${response.status}`);
  const payload = await response.json();
  if (payload.status && !['OK', 'ZERO_RESULTS'].includes(payload.status)) throw new Error(`Places API ${payload.status}`);

  const rows = await Promise.all((payload.results || []).slice(0, Number(limit) || 25).map(async (place) => {
    let details = {};
    if (place.place_id) {
      const fields = 'name,formatted_phone_number,website,rating,formatted_address,business_status';
      const detailUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place.place_id}&fields=${fields}&key=${process.env.GOOGLE_PLACES_API_KEY}`;
      const detailResponse = await fetch(detailUrl);
      if (detailResponse.ok) details = (await detailResponse.json()).result || {};
    }
    const { address, cityGuess } = parseAddress({ ...place, ...details });
    const hasWebsite = Boolean(details.website);
    return {
      id: place.place_id,
      name: details.name || place.name,
      category: category || (place.types || ['Local business'])[0].replaceAll('_', ' '),
      city: city || cityGuess,
      rating: Number(details.rating || place.rating || 0),
      phone: details.formatted_phone_number || 'Phone available in Places',
      email: '',
      hasWebsite,
      website: details.website || '',
      revenueFit: scoreRevenueFit(category, details.rating || place.rating, hasWebsite),
      address,
      source: 'google-places'
    };
  }));

  return rows
    .filter((lead) => !onlyNoWebsite || !lead.hasWebsite)
    .sort((a, b) => Number(a.hasWebsite) - Number(b.hasWebsite) || b.revenueFit - a.revenueFit);
}

export function makeCsv(rows) {
  const headers = ['name', 'category', 'city', 'phone', 'email', 'hasWebsite', 'revenueFit', 'address', 'source'];
  const quote = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;
  return [headers.join(','), ...rows.map((row) => headers.map((key) => quote(row[key])).join(','))].join('\n');
}

export function calculateAgencyMath(siteFee = 850, retainer = 149, clients = 8, overhead = 50) {
  const upfront = siteFee * clients;
  const mrr = retainer * clients;
  return { upfront, mrr, annual: upfront + mrr * 12 - overhead * clients, breakEvenClients: Math.max(1, Math.ceil(overhead / Math.max(1, siteFee))) };
}

function fallbackSiteCopy({ businessName, industry, city, tone }) {
  return {
    heroKicker: `${industry} · ${city}`,
    headline: `${businessName} turns local attention into booked appointments.`,
    subheadline: `A ${tone} website built for fast trust, local search, and a clear path from first visit to first call.`,
    services: ['Signature offer', 'Fast booking path', 'Local proof system'],
    cta: `Book ${businessName}`,
    proof: `Trusted by neighbors in ${city} and designed to make the next step obvious.`
  };
}

function extractJson(text) {
  const match = String(text || '').match(/\{[\s\S]*\}/);
  if (!match) return null;
  try { return JSON.parse(match[0]); } catch { return null; }
}

async function generateWithLlm({ businessName, industry, city, tone }) {
  if (process.env.NODE_ENV === 'test') throw new Error('LLM disabled during tests');
  const baseUrl = process.env.LLM_API_BASE || process.env.OPENAI_BASE_URL || 'http://127.0.0.1:11434/v1';
  const apiKey = process.env.LLM_API_KEY || process.env.OPENAI_API_KEY || 'ollama';
  const model = process.env.LLM_MODEL || 'qwen2.5:3b';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Number(process.env.LLM_TIMEOUT_MS || 25000));

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        temperature: 0.35,
        messages: [
          { role: 'system', content: 'You generate concise conversion-focused website copy for local businesses. Return JSON only with keys heroKicker, headline, subheadline, services (3 short strings), cta, proof.' },
          { role: 'user', content: `Business: ${businessName}\nIndustry: ${industry}\nCity: ${city}\nTone: ${tone}\nWrite premium but practical website copy that helps this business get more local customers.` }
        ]
      })
    });
    if (!response.ok) throw new Error(`LLM status ${response.status}`);
    const payload = await response.json();
    const parsed = extractJson(payload.choices?.[0]?.message?.content);
    if (!parsed?.headline || !Array.isArray(parsed.services)) throw new Error('LLM returned unusable shape');
    return { copy: parsed, mode: 'live', model };
  } finally {
    clearTimeout(timer);
  }
}

function renderGeneratedHtml({ businessName, industry, city, tone, copy, brandName = BRAND_NAME }) {
  const safeName = escapeHtml(businessName);
  const safeIndustry = escapeHtml(industry);
  const safeCity = escapeHtml(city);
  const safeTone = escapeHtml(tone);
  const services = (copy.services || []).slice(0, 3).map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeName} — ${safeIndustry} in ${safeCity}</title>
  <meta name="description" content="${escapeHtml(copy.subheadline)}" />
  <style>
    :root{color-scheme:dark;--bg:#080a12;--panel:#101625;--gold:#f8c76b;--cyan:#72f7ff;--text:#f7f7fb;--muted:#aeb5c8}*{box-sizing:border-box}body{margin:0;font-family:Inter,ui-sans-serif,system-ui;background:radial-gradient(circle at 20% 10%,rgba(114,247,255,.25),transparent 28%),radial-gradient(circle at 80% 0,rgba(248,199,107,.22),transparent 24%),var(--bg);color:var(--text)}main{min-height:100vh;display:grid;place-items:center;padding:48px 20px}.shell{width:min(1080px,100%);border:1px solid rgba(255,255,255,.12);border-radius:32px;background:linear-gradient(145deg,rgba(16,22,37,.92),rgba(8,10,18,.95));box-shadow:0 30px 90px rgba(0,0,0,.45);overflow:hidden}.nav,.grid,.proof{padding:28px 34px}.nav{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid rgba(255,255,255,.1);color:var(--muted);text-transform:uppercase;letter-spacing:.16em;font-size:12px}.grid{display:grid;grid-template-columns:1.15fr .85fr;gap:30px;align-items:center}.kicker{color:var(--cyan);font-weight:800;text-transform:uppercase;letter-spacing:.18em}.badge{display:inline-flex;border:1px solid rgba(248,199,107,.4);color:var(--gold);padding:8px 12px;border-radius:999px;margin-bottom:18px}h1{font-size:clamp(42px,8vw,86px);line-height:.9;margin:14px 0 20px;letter-spacing:-.06em}p{font-size:18px;line-height:1.65;color:var(--muted)}a{display:inline-flex;margin-top:20px;background:linear-gradient(135deg,var(--gold),#fff0b4);color:#161008;padding:15px 20px;border-radius:999px;text-decoration:none;font-weight:900}.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:24px;padding:26px}.card h2{margin-top:0}li{margin:14px 0;color:#dce2f5}.proof{border-top:1px solid rgba(255,255,255,.1);display:flex;justify-content:space-between;gap:20px;color:var(--muted)}@media(max-width:760px){.grid{grid-template-columns:1fr}.proof,.nav{flex-direction:column}h1{font-size:46px}}
  </style>
</head>
<body>
  <main>
    <section class="shell">
      <div class="nav"><strong>${safeName}</strong><span>${safeIndustry} / ${safeCity}</span></div>
      <div class="grid">
        <div>
          <span class="badge">Built by ${escapeHtml(brandName)}</span>
          <p class="kicker">${escapeHtml(copy.heroKicker || `${industry} · ${city}`)}</p>
          <h1>${escapeHtml(copy.headline)}</h1>
          <p>${escapeHtml(copy.subheadline)}</p>
          <a href="mailto:hello@${slugify(businessName)}.example?subject=${encodeURIComponent(`Book ${businessName}`)}">${escapeHtml(copy.cta || `Book ${businessName}`)}</a>
        </div>
        <aside class="card">
          <h2>Why customers choose us</h2>
          <ul>${services}</ul>
        </aside>
      </div>
      <div class="proof"><span>${escapeHtml(copy.proof)}</span><span>Style: ${safeTone}</span></div>
    </section>
  </main>
</body>
</html>`;
}

export async function generateSite({ businessName = 'Lotus & Linen', industry = 'wellness studio', city = 'Austin', tone = 'cinematic and premium' } = {}) {
  const slug = slugify(businessName);
  const token = `${slug}-${Math.random().toString(36).slice(2, 8)}`;
  let llm = { copy: fallbackSiteCopy({ businessName, industry, city, tone }), mode: 'fallback', model: 'deterministic-template' };

  try {
    llm = await generateWithLlm({ businessName, industry, city, tone });
  } catch (error) {
    llm.error = error.message;
  }

  const html = renderGeneratedHtml({ businessName, industry, city, tone, copy: llm.copy });
  const site = {
    id: `site_${Date.now().toString(36)}`,
    token,
    status: 'generated',
    brandName: BRAND_NAME,
    llmMode: llm.mode,
    llmModel: llm.model,
    previewUrl: `/previews/${token}`,
    deployUrl: `https://${slug}.${PREVIEW_DOMAIN}`,
    html,
    brief: `${businessName} in ${city}: ${tone} ${industry} website with booking CTA, service proof, and local SEO. Copy mode: ${llm.mode}${llm.model ? ` (${llm.model})` : ''}.`
  };
  generatedSites.set(token, site);
  return site;
}

export function getGeneratedSite(token) {
  return generatedSites.get(String(token));
}

export function createInvoice({ client = 'New Client', email = '', siteFee = 850, retainer = 149, clients = 1 } = {}) {
  const math = calculateAgencyMath(Number(siteFee), Number(retainer), Number(clients), 50);
  const id = `INV-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    id,
    client,
    email,
    status: 'draft_ready',
    amountDue: math.upfront,
    recurring: math.mrr,
    paymentLink: `mailto:${email || 'client@example.com'}?subject=${encodeURIComponent(id + ` ${BRAND_NAME} website invoice`)}&body=${encodeURIComponent(`Invoice ${id}: ${money.format(math.upfront)} upfront and ${money.format(math.mrr)}/mo care plan.`)}`,
    lineItems: [
      { label: 'Website design + AI build', amount: Number(siteFee), quantity: Number(clients) },
      { label: 'Monthly care retainer', amount: Number(retainer), quantity: Number(clients), recurring: true }
    ]
  };
}

export async function createCheckoutSession({ plan = 'Pro' } = {}) {
  const priceEnv = `STRIPE_${String(plan).toUpperCase()}_PRICE_ID`;
  const price = process.env[priceEnv];
  if (!process.env.STRIPE_SECRET_KEY || !price) {
    return { mode: 'setup_required', provider: 'stripe', plan, checkoutUrl: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Start ${plan} plan`)}`, message: `Set STRIPE_SECRET_KEY and ${priceEnv} to enable live Stripe Checkout.` };
  }

  const params = new URLSearchParams({
    mode: 'subscription',
    success_url: process.env.PUBLIC_SUCCESS_URL || 'http://localhost:8787/success',
    cancel_url: process.env.PUBLIC_CANCEL_URL || 'http://localhost:8787/#pricing',
    'line_items[0][price]': price,
    'line_items[0][quantity]': '1'
  });

  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params
  });
  if (!response.ok) throw new Error(`Stripe checkout failed: ${response.status} ${await response.text()}`);
  const session = await response.json();
  return { mode: 'live', provider: 'stripe', plan, checkoutUrl: session.url, sessionId: session.id };
}

export function makeAgencyBrief({ leads = [], siteFee = 850, retainer = 149, clients = 8, plan = 'Pro' } = {}) {
  const math = calculateAgencyMath(Number(siteFee), Number(retainer), Number(clients), 50);
  const leadNames = leads.slice(0, 3).map((lead) => lead.name).filter(Boolean).join(', ');
  return `${BRAND_NAME} campaign: ${leads.length} qualified leads${leadNames ? ` (${leadNames})` : ''}, ${money.format(math.upfront)} upfront, ${money.format(math.mrr)} MRR, ${money.format(math.annual)} year-one net, recommended plan: ${plan}.`;
}

export function integrationStatus() {
  return {
    ok: true,
    service: 'clientforge-backend',
    brandName: BRAND_NAME,
    liveStripe: Boolean(process.env.STRIPE_SECRET_KEY),
    livePlaces: Boolean(process.env.GOOGLE_PLACES_API_KEY),
    liveLlm: Boolean(process.env.LLM_API_BASE || process.env.OPENAI_API_KEY || process.env.LLM_API_KEY || process.env.OLLAMA_HOST),
    llmBase: process.env.LLM_API_BASE || process.env.OPENAI_BASE_URL || 'http://127.0.0.1:11434/v1',
    llmModel: process.env.LLM_MODEL || 'qwen2.5:3b'
  };
}
