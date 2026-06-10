import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Bot, Check, Copy, Download, Globe2, Play, Rocket, Search, Send, Sparkles, WalletCards } from 'lucide-react';
import { features, leads, plans, scrapedSource, testimonials } from './data';
import type { Lead } from './data';
import { createAgencyBrief, createCheckout, createInvoice, exportLeadCsv, fetchLeads, generateClientSite, healthCheck } from './api';
import { calculateAgencyMath, filterLeads, makeCsv, recommendPlan } from './engine';
import './styles.css';

const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function App() {
  const [feature, setFeature] = useState(features[0]);
  const [category, setCategory] = useState('Yoga studios');
  const [city, setCity] = useState('Austin');
  const [onlyNoWebsite, setOnlyNoWebsite] = useState(true);
  const [siteFee, setSiteFee] = useState(850);
  const [retainer, setRetainer] = useState(149);
  const [clients, setClients] = useState(8);
  const [copied, setCopied] = useState('');
  const [liveLeads, setLiveLeads] = useState<Lead[]>(leads);
  const [backendStatus, setBackendStatus] = useState('Connecting backend…');
  const [generatedSite, setGeneratedSite] = useState('No live site generated yet');
  const [previewUrl, setPreviewUrl] = useState('');
  const [invoiceStatus, setInvoiceStatus] = useState('Invoice service ready');
  const [checkoutStatus, setCheckoutStatus] = useState('');
  const matches = useMemo(() => filterLeads(liveLeads, category, city, onlyNoWebsite), [liveLeads, category, city, onlyNoWebsite]);
  const math = calculateAgencyMath(siteFee, retainer, clients, 50);
  const plan = recommendPlan(Math.max(1, Math.ceil(clients / 2)), 25, plans);

  useEffect(() => {
    let cancelled = false;
    healthCheck()
      .then((health) => !cancelled && setBackendStatus(`${health.brandName || health.service} backend online · LLM ${health.llmModel || 'ready'} · Stripe ${health.liveStripe ? 'live' : 'setup needed'} · Leads ${health.livePlaces ? 'live Places' : 'local demo'}`))
      .catch(() => !cancelled && setBackendStatus('Backend offline · using local demo data'));
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchLeads(category, city, onlyNoWebsite)
      .then(({ leads }) => !cancelled && setLiveLeads(leads))
      .catch(() => !cancelled && setLiveLeads(leads));
    return () => { cancelled = true; };
  }, [category, city, onlyNoWebsite]);

  function copyToClipboard(value: string) {
    try {
      void navigator.clipboard?.writeText(value).catch(() => undefined);
    } catch {
      // Clipboard can be unavailable in hardened browsers; UI feedback still confirms the generated content.
    }
  }

  async function copyCsv() {
    let csv = makeCsv(matches);
    try {
      csv = await exportLeadCsv(matches);
    } catch {
      // Local deterministic CSV remains available if API is offline.
    }
    copyToClipboard(csv);
    setCopied('Lead CSV copied');
    window.setTimeout(() => setCopied(''), 1600);
  }

  async function copyBrief() {
    let brief = `ClientForge AI campaign: ${matches.length} qualified leads, ${fmt.format(math.upfront)} upfront, ${fmt.format(math.mrr)} MRR, recommended plan: ${plan.name}.`;
    try {
      brief = (await createAgencyBrief({ leads: matches, siteFee, retainer, clients, plan: plan.name })).brief;
    } catch {
      // Keep front-end brief generation as a fallback.
    }
    copyToClipboard(brief);
    setCopied('Agency brief copied');
    window.setTimeout(() => setCopied(''), 1600);
  }

  async function buildClientSite() {
    const primaryLead = matches[0];
    const businessName = primaryLead?.name || 'New Local Client';
    setGeneratedSite('Generating backend site preview…');
    try {
      const { site } = await generateClientSite({ businessName, industry: category, city, tone: 'cinematic, high-converting, local SEO-ready' });
      setPreviewUrl(site.previewUrl);
      setGeneratedSite(`${site.status}: ${site.deployUrl} · ${site.brief}`);
    } catch {
      setPreviewUrl('');
      setGeneratedSite('Site generation API unavailable — local preview remains active.');
    }
  }

  async function issueInvoice() {
    const primaryLead = matches[0];
    setInvoiceStatus('Creating invoice…');
    try {
      const { invoice } = await createInvoice({ client: primaryLead?.name || 'New Client', email: primaryLead?.email || '', siteFee, retainer, clients });
      setInvoiceStatus(`${invoice.id} ready · ${fmt.format(invoice.amountDue)} upfront · ${fmt.format(invoice.recurring)}/mo · ${invoice.status}`);
    } catch {
      setInvoiceStatus('Invoice API unavailable — calculator remains active.');
    }
  }

  async function startCheckout(planName: string) {
    setCheckoutStatus(`Starting ${planName} checkout…`);
    try {
      const checkout = await createCheckout(planName);
      setCheckoutStatus(checkout.message || `${planName} checkout ready via ${checkout.provider}`);
      if (checkout.checkoutUrl.startsWith('http')) window.location.href = checkout.checkoutUrl;
    } catch {
      setCheckoutStatus('Checkout API unavailable.');
    }
  }

  return (
    <div className="app">
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <header className="nav">
        <a className="brand" href="#top" aria-label="ClientForge AI home"><span>F</span>ClientForge AI</a>
        <nav>
          <a href="#builder">Builder</a><a href="#leads">Leads</a><a href="#invoice">Get paid</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>
        </nav>
        <a className="nav-cta" href="#pricing">Forge revenue <ArrowRight size={16} /></a>
      </header>

      <main id="top">
        <section className="hero section">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={16}/> Turn AI into local revenue</p>
            <h1>Build websites. Find local customers. Get paid.</h1>
            <p className="lede">ClientForge AI is a revenue engine for solo agencies: find businesses without websites, generate a premium client preview with an LLM-backed builder, package retainers, and invoice from one cinematic cockpit.</p>
            <p className="backend-pill">{backendStatus}</p>
            <div className="hero-actions">
              <a className="button primary" href="#leads">Start making money <ArrowRight size={18}/></a>
              <a className="button ghost" href="#builder"><Play size={18}/> Generate a site preview</a>
            </div>
            <div className="claim-strip">{scrapedSource.claims.slice(0, 6).map((claim) => <span key={claim}>{claim}</span>)}</div>
          </div>
          <div className="hero-console" aria-label="AI website build preview">
            <div className="console-top"><span>lotuslinen.com</span><span className="live">LIVE</span></div>
            <div className="site-card">
              <div className="mini-nav"><b>LOTUS & LINEN</b><span>Classes</span><span>Pricing</span><span>About</span></div>
              <p>OPEN DAILY · AUSTIN TX</p>
              <h2>Move slower.<br/>Stay longer.</h2>
              <div className="mini-actions"><button>Book a class</button><button>View schedule</button></div>
            </div>
            <div className="hero-stats"><span><b>4m 32s</b> build time</span><span><b>$2,400</b> earned</span><span><b>0%</b> platform fees</span></div>
          </div>
        </section>

        <section className="marquee" aria-label="Product capabilities">{[...scrapedSource.claims, ...scrapedSource.claims].map((claim, i) => <span key={`${claim}-${i}`}>{claim}</span>)}</section>

        <section id="builder" className="section split">
          <div>
            <p className="eyebrow"><Bot size={16}/> How it works</p>
            <h2>Build and launch in minutes — then keep improving with plain English.</h2>
            <p>Type what you want, watch it come alive, then change anything: colors, photos, words, page structure, invoice terms, and client approval status.</p>
          </div>
          <div className="steps">{scrapedSource.workflow.map(([num, title, body]) => <article key={num}><span>{num}</span><h3>{title}</h3><p>{body}</p></article>)}<article className="service-card"><span>API</span><h3>LLM website generation</h3><p>{generatedSite}</p><button onClick={buildClientSite}>Generate client site</button>{previewUrl && <a className="preview-link" href={previewUrl} target="_blank" rel="noreferrer">Open generated preview</a>}</article></div>
        </section>

        <section className="section feature-lab">
          <div className="section-head">
            <p className="eyebrow"><Rocket size={16}/> Features</p>
            <h2>Everything needed to find, build, pitch, and collect — upgraded into an agency operating system.</h2>
          </div>
          <div className="feature-grid">
            <div className="feature-tabs">{features.map((item) => <button className={item.title === feature.title ? 'active' : ''} key={item.title} onClick={() => setFeature(item)}>{item.title}</button>)}</div>
            <div className="feature-panel">
              <p className="metric">{feature.metric}</p>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="proof-list">{feature.proof.map((proof) => <span key={proof}><Check size={16}/>{proof}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="leads" className="section leadfinder">
          <div>
            <p className="eyebrow"><Search size={16}/> Lead Finder</p>
            <h2>Find local customers in seconds.</h2>
            <p>Search local business opportunities, auto-prioritize companies without websites, then export a CSV outreach list. Add GOOGLE_PLACES_API_KEY when you are ready for live market data.</p>
            <ul className="bullets"><li>Live Places integration ready</li><li>No-website flag and revenue-fit score</li><li>Lead → site → invoice workflow in one screen</li></ul>
          </div>
          <div className="lead-card">
            <div className="lead-controls">
              <label>Business type<input value={category} onChange={(e) => setCategory(e.target.value)} /></label>
              <label>Location<input value={city} onChange={(e) => setCity(e.target.value)} /></label>
              <label className="toggle"><input type="checkbox" checked={onlyNoWebsite} onChange={(e) => setOnlyNoWebsite(e.target.checked)} /> no website only</label>
            </div>
            <div className="lead-results">{matches.map((lead) => <article key={lead.id}><div className="avatar">{lead.name.split(' ').map((w) => w[0]).slice(0,2).join('')}</div><div><b>{lead.name}</b><span>{lead.rating} ★ · {lead.phone}</span></div><em>{lead.hasWebsite ? 'Has website' : 'No website'}</em><strong>{fmt.format(lead.revenueFit)}</strong></article>)}</div>
            <div className="lead-footer"><span>{matches.length} qualified results</span><button onClick={copyCsv}><Download size={16}/> CSV</button></div>
          </div>
        </section>

        <section id="invoice" className="section invoice">
          <div className="invoice-card">
            <div className="invoice-top"><span>● Paid</span><b>INV-0017</b></div>
            <label>Website design + build <input type="range" min="500" max="5000" step="50" value={siteFee} onChange={(e) => setSiteFee(Number(e.target.value))}/><strong>{fmt.format(siteFee)}</strong></label>
            <label>Monthly care retainer <input type="range" min="49" max="499" step="10" value={retainer} onChange={(e) => setRetainer(Number(e.target.value))}/><strong>{fmt.format(retainer)}</strong></label>
            <label>Clients this year <input type="range" min="1" max="30" value={clients} onChange={(e) => setClients(Number(e.target.value))}/><strong>{clients}</strong></label>
            <div className="totals"><span><b>{fmt.format(math.upfront)}</b> upfront</span><span><b>{fmt.format(math.mrr)}</b> MRR</span><span><b>{fmt.format(math.annual)}</b> year-one net</span></div>
            <button onClick={copyBrief}><Copy size={16}/> Copy agency brief</button>
            <button onClick={issueInvoice}><Send size={16}/> Create backend invoice</button>
            <p className="service-note">{invoiceStatus}</p>
          </div>
          <div>
            <p className="eyebrow"><WalletCards size={16}/> Invoicing</p>
            <h2>You built it. Now get paid — and prove the economics.</h2>
            <p>Built-in invoicing becomes stronger when paired with a revenue calculator, plan recommendation, and clear offer packaging. Recommended plan for this scenario: <b>{plan.name}</b>.</p>
          </div>
        </section>

        <section className="section testimonials"><p className="eyebrow">Field notes</p><h2>Real customers, real results.</h2><div>{testimonials.map(([name, role, quote]) => <figure key={name}><blockquote>“{quote}”</blockquote><figcaption><b>{name}</b><span>{role}</span></figcaption></figure>)}</div></section>

        <section id="pricing" className="section pricing"><p className="eyebrow">Pricing</p><h2>Choose your plan.</h2><div className="plan-grid">{plans.map((p) => <article className={p.popular ? 'popular' : ''} key={p.name}>{p.popular && <span className="badge">Most popular</span>}<h3>{p.name}</h3><p><b>${p.price}</b>/mo</p><ul><li>{p.credits} AI credits / month</li><li>Lead generation ({p.searches} searches/mo)</li><li>50 results per search</li><li>Invoicing full access</li><li>{p.support} support</li></ul><button className="button primary" onClick={() => void startCheckout(p.name)}>Get started</button></article>)}</div>{checkoutStatus && <p className="service-note checkout-note">{checkoutStatus}</p>}</section>

        <section id="faq" className="section faq"><p className="eyebrow">FAQ</p><h2>Questions, answered.</h2>{scrapedSource.faqs.map(([q, a]) => <details key={q} open={q.startsWith('What')}><summary>{q}</summary><p>{a}</p></details>)}</section>

        <section className="section final"><Globe2 size={36}/><h2>A local customer. A website. A paid invoice.</h2><p>{copied || 'Cancel anytime · No setup fees · Built for profitable small-business web agencies'}</p><a className="button primary" href="#leads">Find your first customer</a></section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
