import { describe, expect, it } from 'vitest';
import { calculateAgencyMath, createInvoice, generateSite, integrationStatus, makeAgencyBrief, makeCsv, searchLeads } from '../server/services.mjs';

describe('ClientForge backend services', () => {
  it('searches lead inventory with no-website filtering', async () => {
    const rows = await searchLeads({ category: 'yoga', city: 'Austin', onlyNoWebsite: true });
    expect(rows.map((row) => row.name)).toEqual(['Lotus & Linen', 'Stillwater', 'Mat & Mantra']);
    expect(rows.every((row) => !row.hasWebsite)).toBe(true);
  });

  it('generates deterministic csv headers for backend exports', async () => {
    const csv = makeCsv(await searchLeads({ category: 'dentists', city: 'Austin' }));
    expect(csv.split('\n')[0]).toBe('name,category,city,phone,email,hasWebsite,revenueFit,address,source');
    expect(csv).toContain('"Bluebonnet Dental"');
  });

  it('generates client site previews with LLM-or-template copy and invoices', async () => {
    const site = await generateSite({ businessName: 'Bluebonnet Dental', industry: 'Dentists', city: 'Austin', tone: 'premium' });
    expect(site.deployUrl).toContain('bluebonnet-dental');
    expect(site.previewUrl).toContain('/previews/bluebonnet-dental');
    expect(site.html).toContain('Bluebonnet Dental');
    expect(['live', 'fallback']).toContain(site.llmMode);

    const invoice = createInvoice({ client: 'Bluebonnet Dental', email: 'office@example.com', siteFee: 1200, retainer: 199, clients: 2 });
    expect(invoice.amountDue).toBe(2400);
    expect(invoice.recurring).toBe(398);
    expect(invoice.paymentLink).toContain('mailto:office@example.com');
  });

  it('calculates backend brief economics', () => {
    const math = calculateAgencyMath(1200, 199, 10, 50);
    expect(math.annual).toBe(35380);
    expect(makeAgencyBrief({ leads: [{ id: 'x', name: 'Bluebonnet Dental' }], siteFee: 1200, retainer: 199, clients: 10, plan: 'Business' })).toContain('$35,380');
    expect(makeAgencyBrief({ leads: [], plan: 'Pro' })).toContain('ClientForge AI campaign');
  });

  it('reports integration readiness for deploy setup', () => {
    const status = integrationStatus();
    expect(status.service).toBe('clientforge-backend');
    expect(status.brandName).toBe('ClientForge AI');
    expect(status.llmModel).toBeTruthy();
  });
});
