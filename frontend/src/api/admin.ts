// Client for the protected admin API (/api/admin/**, HTTP Basic, see backend SecurityConfig).
// Only the admin page imports this file, so it is not part of the public bundles.

import type { Destination, DestinationSummary, DestinationTranslation } from '../types';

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
  /** What the visitor typed after choosing "Other". */
  otherDestination: string | null;
  travelFrom: string | null;
  travelTo: string | null;
  travelers: number;
  budget: string | null;
  travelStyle: string | null;
  message: string | null;
  /** Package from the Packages page, e.g. "europe-short.full". */
  travelPackage: string | null;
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

/** Any other failed call. `problems` lists what the server rejected (HTTP 400), if it said. */
export class AdminApiError extends Error {
  constructor(message: string, readonly status: number, readonly problems: string[] = []) {
    super(message);
  }
}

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
  if (!res.ok) {
    // Error bodies are RFC 7807 problem details (backend ApiExceptionHandler).
    let detail: string | undefined;
    let problems: string[] = [];
    try {
      const body = (await res.json()) as { detail?: string; problems?: string[] };
      detail = body.detail;
      problems = Array.isArray(body.problems) ? body.problems : [];
    } catch {
      // Not JSON: keep the generic message.
    }
    throw new AdminApiError(detail ?? `The server answered HTTP ${res.status}.`, res.status, problems);
  }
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

  // ---- translations ----

  /** All destinations in English, straight from the API (no local fallback). */
  listEnglishDestinations(creds: AdminCredentials) {
    return call<DestinationSummary[]>(creds, '/api/destinations', { cache: 'no-cache' });
  },

  /**
   * The English base content of a destination, straight from the API. Unlike the public client
   * there is no fallback to the local seed data: the editor must match what the database holds.
   */
  getEnglishDestination(creds: AdminCredentials, slug: string) {
    return call<Destination>(creds, `/api/destinations/${encodeURIComponent(slug)}`, { cache: 'no-cache' });
  },

  /** The stored translation, in the same shape as frontend/src/data/<lang>/<slug>.ts. */
  getTranslation(creds: AdminCredentials, slug: string, lang: string) {
    return call<DestinationTranslation>(
      creds,
      `/api/admin/destinations/${encodeURIComponent(slug)}/translations/${encodeURIComponent(lang)}`,
    );
  },

  /** Replaces the whole translation of one destination; left-out texts show English. */
  saveTranslation(creds: AdminCredentials, slug: string, lang: string, t: DestinationTranslation) {
    return call<DestinationTranslation>(
      creds,
      `/api/admin/destinations/${encodeURIComponent(slug)}/translations/${encodeURIComponent(lang)}`,
      { method: 'PUT', body: JSON.stringify(t) },
    );
  },
};

// ---- export as a translation file ----------------------------------------------------------

const IDENT = /^[A-Za-z_$][\w$]*$/;
const quote = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;

// Writes a value in the style of the files in src/data/ro/ (single quotes, bare keys).
function toSource(v: unknown, indent: string): string {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'string') return quote(v);
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  const inner = `${indent}  `;
  if (Array.isArray(v)) {
    return v.length ? `[${v.map((x) => toSource(x, inner)).join(', ')}]` : '[]';
  }
  const entries = Object.entries(v as Record<string, unknown>).filter(([, x]) => x !== undefined);
  if (!entries.length) return '{}';
  const key = (k: string) => (IDENT.test(k) || /^\d+$/.test(k) ? k : quote(k));
  return `{\n${entries.map(([k, x]) => `${inner}${key(k)}: ${toSource(x, inner)},`).join('\n')}\n${indent}}`;
}

/** Export name used in src/data/<lang>/index.ts: the slug, camelCased when it has dashes. */
export function translationExportName(slug: string): string {
  const name = slug.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
  return IDENT.test(name) ? name : `_${name.replace(/[^\w$]/g, '_')}`;
}

/**
 * The source of frontend/src/data/<lang>/<slug>.ts for a translation, so an edit made in the
 * admin page can be committed and survives the next `npm run seed:sql`.
 */
export function translationFileSource(slug: string, lang: string, t: DestinationTranslation): string {
  return [
    "import type { DestinationTranslation } from '../../types';",
    '',
    `// ${lang === 'ro' ? 'Romanian' : lang} text for src/data/${slug}.ts, exported from the admin page.`,
    '// Only texts that differ from English are listed. Places are keyed by slug, activities by rank',
    '// and gallery captions follow the English order (null keeps the English caption).',
    `export const ${translationExportName(slug)}: DestinationTranslation = ${toSource(t, '')};`,
    '',
  ].join('\n');
}
