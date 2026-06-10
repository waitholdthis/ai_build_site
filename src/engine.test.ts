import { describe, expect, it } from 'vitest';
import { leads, plans } from './data';
import { calculateAgencyMath, filterLeads, makeCsv, recommendPlan } from './engine';

describe('ClientForge agency engine', () => {
  it('prioritizes no-website local leads', () => {
    const matches = filterLeads(leads, 'yoga', 'Austin', true);
    expect(matches.map((lead) => lead.name)).toEqual(['Lotus & Linen', 'Mat & Mantra', 'Stillwater']);
    expect(matches.every((lead) => !lead.hasWebsite)).toBe(true);
  });

  it('recommends a plan from build/search needs', () => {
    expect(recommendPlan(2, 5, plans).name).toBe('Starter');
    expect(recommendPlan(6, 20, plans).name).toBe('Business');
  });

  it('calculates revenue model and break-even', () => {
    const math = calculateAgencyMath(850, 149, 8, 50);
    expect(math.upfront).toBe(6800);
    expect(math.mrr).toBe(1192);
    expect(math.annual).toBe(20504);
    expect(math.breakEvenClients).toBe(1);
  });

  it('exports deterministic lead csv', () => {
    const csv = makeCsv(leads.slice(0, 1));
    expect(csv).toContain('"Lotus & Linen"');
    expect(csv.split('\n')).toHaveLength(2);
  });
});
