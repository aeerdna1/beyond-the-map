// Client for the protected admin API (/api/admin/**, HTTP Basic, see backend SecurityConfig).
// Only the admin page imports this file, so it is not part of the public bundles.

const BASE = import.meta.env.VITE_API_URL ?? '';

export type InquiryStatus = 'NEW' | 'CONTACTED' | 'BOOKED' | 'CLOSED';
export const INQUIRY_STATUSES: InquiryStatus[] = ['NEW', 'CONTACTED', 'BOOKED', 'CLOSED'];

/** A trip request as the admin API returns it (backend InquiryDtos.InquiryView). */
export interface InquiryView {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  destinations: string[];
  travelFrom: string | null;
  travelTo: string | null;
  travelers: number;
  budget: string | null;
  travelStyle: string | null;
  message: string | null;
  /** Language the visitor used the site in: the language to reply in. */
  lang: 'en' | 'ro';
  status: InquiryStatus;
  createdAt: string;
}

/** The parts of a Spring Data page that the admin page uses. */
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  /** Zero-based page index. */
  number: number;
}

export interface AdminCredentials {
  username: string;
  password: string;
}

/** Wrong user name or password (HTTP 401), or the session was cleared. */
export class AdminAuthError extends Error {}

// btoa only accepts Latin-1, so the credentials are encoded as UTF-8 first (Spring Security
// decodes Basic credentials as UTF-8 by default).
function basicAuth({ username, password }: AdminCredentials): string {
  let bin = '';
  new TextEncoder().encode(`${username}:${password}`).forEach((b) => {
    bin += String.fromCharCode(b);
  });
  return `Basic ${btoa(bin)}`;
}

// Spring Security answers a failed Basic login with a WWW-Authenticate header, which makes the
// browser show its own login box. It leaves the header out when the request is marked as
// X-Requested-With: XMLHttpRequest. The backend CORS config does not allow that header, so it
// is only sent when the API is on the same origin (Vite dev proxy or a same-origin deploy).
const SAME_ORIGIN = !BASE || (() => {
  try {
    return new URL(BASE, window.location.href).origin === window.location.origin;
  } catch {
    return false;
  }
})();

async function call<T>(creds: AdminCredentials, path: string, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: basicAuth(creds),
  };
  if (SAME_ORIGIN) headers['X-Requested-With'] = 'XMLHttpRequest';
  if (init.body) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${BASE}${path}`, { ...init, headers, credentials: 'omit' });
  if (res.status === 401 || res.status === 403) throw new AdminAuthError('Wrong user name or password.');
  if (!res.ok) throw new Error(`The server answered HTTP ${res.status}.`);
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

// Spring Data serialises a page either flat ({content, totalElements, totalPages, number}) or,
// with the newer "VIA_DTO" setting, as {content, page: {totalElements, totalPages, number}}.
// Both are accepted, so a backend upgrade does not break this page.
type RawPage<T> = { content?: T[]; totalElements?: number; totalPages?: number; number?: number } & {
  page?: { totalElements?: number; totalPages?: number; number?: number };
};

function toPage<T>(raw: RawPage<T>): Page<T> {
  const meta = raw.page ?? raw;
  return {
    content: raw.content ?? [],
    totalElements: meta.totalElements ?? 0,
    totalPages: meta.totalPages ?? 0,
    number: meta.number ?? 0,
  };
}

export const adminApi = {
  async listInquiries(creds: AdminCredentials, opts: { status?: InquiryStatus; page: number; size?: number }) {
    const q = new URLSearchParams({ page: String(opts.page), size: String(opts.size ?? 20), sort: 'createdAt,desc' });
    if (opts.status) q.set('status', opts.status);
    return toPage(await call<RawPage<InquiryView>>(creds, `/api/admin/inquiries?${q}`));
  },

  updateStatus(creds: AdminCredentials, id: number, status: InquiryStatus) {
    return call<InquiryView>(creds, `/api/admin/inquiries/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },

  /** Permanently removes a request (GDPR right to erasure). */
  deleteInquiry(creds: AdminCredentials, id: number) {
    return call<void>(creds, `/api/admin/inquiries/${id}`, { method: 'DELETE' });
  },

  /** Checks the credentials with the cheapest admin call. Throws AdminAuthError when wrong. */
  async verify(creds: AdminCredentials) {
    await this.listInquiries(creds, { page: 0, size: 1 });
  },
};
