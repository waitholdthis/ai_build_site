import type { Lead } from './data';

type SiteRequest = { businessName: string; industry: string; city: string; tone: string };
type InvoiceRequest = { client: string; email: string; siteFee: number; retainer: number; clients: number };

const API_BASE = import.meta.env.VITE_API_BASE || '';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) }
  });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return response.json() as Promise<T>;
  return response.text() as Promise<T>;
}

export async function healthCheck() {
  return request<{ ok: boolean; service: string; brandName: string; liveStripe: boolean; livePlaces: boolean; liveLlm: boolean; llmModel: string }>('/api/health');
}

export async function fetchLeads(category: string, city: string, onlyNoWebsite: boolean) {
  const params = new URLSearchParams({ category, city, onlyNoWebsite: String(onlyNoWebsite) });
  return request<{ leads: Lead[] }>(`/api/leads?${params.toString()}`);
}

export async function exportLeadCsv(leads: Lead[]) {
  return request<string>('/api/export/leads', { method: 'POST', body: JSON.stringify({ leads }) });
}

export async function generateClientSite(body: SiteRequest) {
  return request<{ site: { id: string; status: string; previewUrl: string; deployUrl: string; brief: string; html: string; llmMode: string; llmModel: string } }>('/api/sites/generate', { method: 'POST', body: JSON.stringify(body) });
}

export async function createInvoice(body: InvoiceRequest) {
  return request<{ invoice: { id: string; status: string; amountDue: number; recurring: number; paymentLink: string } }>('/api/invoices', { method: 'POST', body: JSON.stringify(body) });
}

export async function createAgencyBrief(body: unknown) {
  return request<{ brief: string }>('/api/brief', { method: 'POST', body: JSON.stringify(body) });
}

export async function createCheckout(plan: string) {
  return request<{ mode: string; provider: string; plan: string; checkoutUrl: string; message?: string }>('/api/checkout', { method: 'POST', body: JSON.stringify({ plan }) });
}
