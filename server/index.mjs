import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createCheckoutSession, createInvoice, generateSite, makeAgencyBrief, makeCsv, searchLeads } from './services.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const app = express();
const port = Number(process.env.PORT || 8787);

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || true }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'sitedrop-backend', liveStripe: Boolean(process.env.STRIPE_SECRET_KEY), livePlaces: Boolean(process.env.GOOGLE_PLACES_API_KEY) });
});

app.get('/api/leads', (req, res) => {
  res.json({ leads: searchLeads({ category: req.query.category, city: req.query.city, onlyNoWebsite: req.query.onlyNoWebsite !== 'false' }) });
});

app.post('/api/export/leads', (req, res) => {
  const rows = Array.isArray(req.body?.leads) ? req.body.leads : searchLeads(req.body || {});
  res.type('text/csv').send(makeCsv(rows));
});

app.post('/api/sites/generate', (req, res) => {
  res.status(201).json({ site: generateSite(req.body || {}) });
});

app.post('/api/invoices', (req, res) => {
  res.status(201).json({ invoice: createInvoice(req.body || {}) });
});

app.post('/api/brief', (req, res) => {
  res.json({ brief: makeAgencyBrief(req.body || {}) });
});

app.post('/api/checkout', async (req, res, next) => {
  try {
    res.json(await createCheckoutSession(req.body || {}));
  } catch (error) {
    next(error);
  }
});

app.use(express.static(path.join(root, 'dist')));
app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(root, 'dist', 'index.html'));
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: error.message || 'Internal server error' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, '0.0.0.0', () => console.log(`SiteDrop backend running on http://0.0.0.0:${port}`));
}

export default app;
