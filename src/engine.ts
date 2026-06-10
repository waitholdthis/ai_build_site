import type { Lead, Plan } from './data';

export function filterLeads(leads: Lead[], category: string, city: string, onlyNoWebsite = true) {
  const c = category.trim().toLowerCase();
  const location = city.trim().toLowerCase();
  return leads.filter((lead) => {
    const categoryMatch = !c || lead.category.toLowerCase().includes(c) || lead.name.toLowerCase().includes(c);
    const cityMatch = !location || lead.city.toLowerCase().includes(location);
    const webMatch = !onlyNoWebsite || !lead.hasWebsite;
    return categoryMatch && cityMatch && webMatch;
  });
}

export function recommendPlan(monthlySites: number, monthlySearches: number, plans: Plan[]) {
  const creditNeed = monthlySites * 40;
  return plans.find((plan) => plan.credits >= creditNeed && plan.searches >= monthlySearches) ?? plans[plans.length - 1];
}

export function calculateAgencyMath(siteFee: number, retainer: number, clients: number, platformCost: number) {
  const upfront = siteFee * clients;
  const mrr = retainer * clients;
  const annual = upfront + mrr * 12 - platformCost * 12;
  const breakEvenClients = Math.max(1, Math.ceil((platformCost * 12) / Math.max(1, siteFee + retainer * 12)));
  return { upfront, mrr, annual, breakEvenClients };
}

export function makeCsv(leads: Lead[]) {
  const header = ['Name', 'Category', 'City', 'Rating', 'Phone', 'Has website', 'Revenue fit'];
  const rows = leads.map((lead) => [lead.name, lead.category, lead.city, lead.rating, lead.phone, lead.hasWebsite ? 'Yes' : 'No', `$${lead.revenueFit}`]);
  return [header, ...rows].map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
}
