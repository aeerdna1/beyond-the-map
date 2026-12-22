import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDestinations, useTitle } from '../hooks/useData';
import AdminTranslations from '../components/AdminTranslations';
import { PACKAGE_OPTIONS, formatPrice } from '../data/packages';
import en from '../i18n/en';
import {
  AdminAuthError,
  adminApi,
  INQUIRY_STATUSES,
  type AdminCredentials,
  type InquiryStatus,
  type InquiryView,
} from '../api/admin';

// Admin screen: the "Plan my trip" requests and the translated destination texts.
// Not linked from the site; open /admin.
// The user name and password are kept in memory only (never in localStorage), so a reload or
// closing the tab logs out. The text is English only: this page is for the site owner.

const PAGE_SIZE = 20;

const STATUS_LABEL: Record<InquiryStatus, string> = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  BOOKED: 'Booked',
  CLOSED: 'Closed',
};

const STATUS_STYLE: Record<InquiryStatus, string> = {
  NEW: 'bg-sunset text-white',
  CONTACTED: 'bg-amber/30 text-plum',
  BOOKED: 'bg-emerald-600 text-white',
  CLOSED: 'bg-plum/10 text-plum/70',
};

const STYLE_LABEL: Record<string, string> = {
  relax: 'Relax',
  adventure: 'Adventure',
  culture: 'Culture',
  mix: 'A bit of everything',
};

// "europe-short.full" -> "Europe, Trips of up to 7 days - Complete package (89.99 EUR)".
// Unknown values (e.g. a package that was renamed later) are shown as stored.
const packageLabel = (id: string) => {
  const o = PACKAGE_OPTIONS.find((p) => p.id === id);
  if (!o) return id;
  const g = en.packages.groups[o.group];
  return `${g.title}, ${g.duration} - ${en.packages.names[o.pkg.tier]} (${formatPrice(o.pkg.price, 'en')})`;
};

const dateTime = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
const dateOnly = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

// Travel dates are plain "YYYY-MM-DD" values; parsing them as UTC midnight and formatting in
// UTC keeps the day from shifting in time zones west of UTC.
function formatDay(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : dateOnly.format(d);
}

/** Asks search engines not to index the admin page while it is open. */
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
}

export default function Admin() {
  useTitle('Admin');
  useNoIndex();
  const [creds, setCreds] = useState<AdminCredentials | null>(null);
  const queryClient = useQueryClient();

  const logout = useCallback(() => {
    setCreds(null);
    // Drop the cached requests too, so the data is gone from memory after logging out.
    queryClient.removeQueries({ queryKey: ['admin'] });
  }, [queryClient]);

  return (
    <section className="container-page py-12">
      {creds ? <AdminShell creds={creds} onLogout={logout} /> : <Login onLogin={setCreds} />}
    </section>
  );
}

// ---- tabs --------------------------------------------------------------------------------

type Tab = 'inquiries' | 'translations';

const TAB_LABEL: Record<Tab, string> = { inquiries: 'Trip requests', translations: 'Translations' };

function AdminShell({ creds, onLogout }: { creds: AdminCredentials; onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>('inquiries');
  const [unsaved, setUnsaved] = useState(false);

  // Unsaved translation edits: ask before closing or reloading the tab (which also logs out).
  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [unsaved]);

  const leave = (action: () => void) => {
    if (!unsaved || window.confirm('There are unsaved translation changes. Discard them?')) {
      setUnsaved(false);
      action();
    }
  };

  // A 401 means the session is gone anyway, so it logs out without asking.
  const authError = useCallback(() => {
    setUnsaved(false);
    onLogout();
  }, [onLogout]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-plum/10 pb-4">
        <nav className="flex gap-2" aria-label="Admin sections">
          {(Object.keys(TAB_LABEL) as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              aria-current={tab === t ? 'page' : undefined}
              onClick={() => t !== tab && leave(() => setTab(t))}
              className={`chip ${tab === t ? 'bg-plum text-white' : 'bg-white text-plum shadow-soft hover:bg-amber/20'}`}
            >
              {TAB_LABEL[t]}
            </button>
          ))}
        </nav>
        <button type="button" className="btn-ghost px-4 py-2 text-sm" onClick={() => leave(onLogout)}>
          Log out
        </button>
      </div>

      {tab === 'inquiries' ? (
        <Inquiries creds={creds} onLogout={authError} />
      ) : (
        <AdminTranslations creds={creds} onAuthError={authError} onDirtyChange={setUnsaved} />
      )}
    </div>
  );
}

// ---- login -------------------------------------------------------------------------------

function Login({ onLogin }: { onLogin: (c: AdminCredentials) => void }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const c = { username: username.trim(), password };
    try {
      await adminApi.verify(c);
      onLogin(c);
    } catch (err) {
      setError(
        err instanceof AdminAuthError
          ? 'Wrong user name or password.'
          : 'Could not reach the server. Is the backend running?',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="card mx-auto max-w-sm p-8">
      <h1 className="text-3xl font-bold">Admin</h1>
      <p className="mt-1 text-sm text-plum/60">Trip requests and translated destination texts.</p>
      <label className="label mt-6" htmlFor="admin-user">User name</label>
      <input
        id="admin-user"
        className="input"
        autoComplete="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <label className="label mt-4" htmlFor="admin-pass">Password</label>
      <input
        id="admin-pass"
        type="password"
        className="input"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        autoFocus
      />
      {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
      <button type="submit" className="btn-primary mt-6 w-full" disabled={busy}>
        {busy ? 'Checking...' : 'Log in'}
      </button>
    </form>
  );
}

// ---- list --------------------------------------------------------------------------------

function Inquiries({ creds, onLogout }: { creds: AdminCredentials; onLogout: () => void }) {
  const [status, setStatus] = useState<InquiryStatus | undefined>(undefined);
  const [page, setPage] = useState(0);
  const queryClient = useQueryClient();

  // Destination names for the slugs stored with each request (public, English list).
  const { data: destinations } = useDestinations();
  const destName = (slug: string) => {
    if (slug === 'not-sure') return 'Not sure yet';
    if (slug === 'other') return 'Other';
    const d = destinations?.find((x) => x.slug === slug);
    return d ? `${d.flag} ${d.name}` : slug;
  };

  const list = useQuery({
    queryKey: ['admin', 'inquiries', status ?? 'ALL', page],
    queryFn: () => adminApi.listInquiries(creds, { status, page, size: PAGE_SIZE }),
    placeholderData: keepPreviousData,
    staleTime: 0,
  });

  // A 401 later on (password changed on the server) sends the admin back to the login form.
  useEffect(() => {
    if (list.error instanceof AdminAuthError) onLogout();
  }, [list.error, onLogout]);

  // When the last item of the last page is deleted, step back one page.
  useEffect(() => {
    const d = list.data;
    if (d && page > 0 && d.content.length === 0 && page >= d.totalPages) setPage(Math.max(0, d.totalPages - 1));
  }, [list.data, page]);

  const refresh = () => queryClient.invalidateQueries({ queryKey: ['admin', 'inquiries'] });

  const changeFilter = (s: InquiryStatus | undefined) => {
    setStatus(s);
    setPage(0);
  };

  const data = list.data;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Trip requests</h1>
          <p className="mt-1 text-sm text-plum/60">
            {data ? `${data.totalElements} ${data.totalElements === 1 ? 'request' : 'requests'}` : ' '}
            {status ? ` with status "${STATUS_LABEL[status]}"` : ''}
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="btn-ghost px-4 py-2 text-sm" onClick={refresh} disabled={list.isFetching}>
            {list.isFetching ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {[undefined, ...INQUIRY_STATUSES].map((s) => {
          const active = s === status;
          return (
            <button
              key={s ?? 'ALL'}
              type="button"
              aria-pressed={active}
              onClick={() => changeFilter(s)}
              className={`chip ${active ? 'bg-plum text-white' : 'bg-white text-plum shadow-soft hover:bg-amber/20'}`}
            >
              {s ? STATUS_LABEL[s] : 'All'}
            </button>
          );
        })}
      </div>

      {list.isError && !(list.error instanceof AdminAuthError) && (
        <p role="alert" className="mt-8 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          Could not load the requests: {(list.error as Error).message}
        </p>
      )}

      {list.isPending && <p className="mt-8 text-plum/60">Loading...</p>}

      {data && data.content.length === 0 && (
        <p className="mt-8 rounded-card bg-white p-8 text-center text-plum/60 shadow-soft">No requests here yet.</p>
      )}

      <ul className="mt-6 space-y-4">
        {data?.content.map((i) => (
          <InquiryCard key={i.id} inquiry={i} creds={creds} destName={destName} onChanged={refresh} onAuthError={onLogout} />
        ))}
      </ul>

      {data && data.totalPages > 1 && (
        <nav className="mt-8 flex items-center justify-center gap-4" aria-label="Pages">
          <button
            type="button"
            className="btn-ghost px-4 py-2 text-sm"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <span className="text-sm text-plum/70">
            Page {data.number + 1} of {data.totalPages}
          </span>
          <button
            type="button"
            className="btn-ghost px-4 py-2 text-sm"
            disabled={page + 1 >= data.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}

// ---- one request -------------------------------------------------------------------------

function InquiryCard({
  inquiry: i,
  creds,
  destName,
  onChanged,
  onAuthError,
}: {
  inquiry: InquiryView;
  creds: AdminCredentials;
  destName: (slug: string) => string;
  onChanged: () => void;
  onAuthError: () => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const handleError = (err: unknown) => {
    if (err instanceof AdminAuthError) onAuthError();
    else setError((err as Error).message);
  };

  const setStatus = useMutation({
    mutationFn: (s: InquiryStatus) => adminApi.updateStatus(creds, i.id, s),
    onMutate: () => setError(null),
    onSuccess: onChanged,
    onError: handleError,
  });

  const remove = useMutation({
    mutationFn: () => adminApi.deleteInquiry(creds, i.id),
    onMutate: () => setError(null),
    onSuccess: onChanged,
    onError: handleError,
  });

  const confirmDelete = () => {
    if (window.confirm(`Delete the request from ${i.name} permanently? This cannot be undone.`)) remove.mutate();
  };

  const from = formatDay(i.travelFrom);
  const to = formatDay(i.travelTo);
  const dates = from && to ? `${from} - ${to}` : from ? `from ${from}` : to ? `until ${to}` : 'Flexible';
  const replySubject = encodeURIComponent(i.lang === 'ro' ? 'Călătoria ta - Beyond the Map' : 'Your trip - Beyond the Map');
  const busy = setStatus.isPending || remove.isPending;

  return (
    <li className={`card p-6 ${busy ? 'opacity-60' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-sans text-xl font-semibold">{i.name}</h2>
            <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${STATUS_STYLE[i.status]}`}>
              {STATUS_LABEL[i.status]}
            </span>
            <span
              className="rounded-full bg-plum/5 px-2 py-0.5 text-xs font-semibold uppercase text-plum/70"
              title={i.lang === 'ro' ? 'Sent from the Romanian site: reply in Romanian' : 'Sent from the English site'}
            >
              {i.lang}
            </span>
          </div>
          <p className="mt-1 text-sm text-plum/60">
            #{i.id} - received {dateTime.format(new Date(i.createdAt))}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor={`status-${i.id}`}>Status</label>
          <select
            id={`status-${i.id}`}
            className="input w-auto py-2 text-sm"
            value={i.status}
            disabled={busy}
            onChange={(e) => setStatus.mutate(e.target.value as InquiryStatus)}
          >
            {INQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>{STATUS_LABEL[s]}</option>
            ))}
          </select>
          <button
            type="button"
            className="rounded-full px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            onClick={confirmDelete}
            disabled={busy}
          >
            Delete
          </button>
        </div>
      </div>

      <dl className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Email">
          <a className="text-sunset underline" href={`mailto:${i.email}?subject=${replySubject}`}>{i.email}</a>
        </Field>
        <Field label="Phone / WhatsApp">
          {i.phone ? (
            <a className="text-sunset underline" href={`tel:${i.phone.replace(/[^\d+]/g, '')}`}>{i.phone}</a>
          ) : (
            <span className="text-plum/40">-</span>
          )}
        </Field>
        <Field label="Travellers">{i.travelers}</Field>
        <Field label="Destinations">
          {i.destinations
            .map((s) => (s === 'other' && i.otherDestination ? `Other: ${i.otherDestination}` : destName(s)))
            .join(', ') || '-'}
        </Field>
        <Field label="Dates">{dates}</Field>
        <Field label="Budget">{i.budget ?? '-'}</Field>
        <Field label="Travel style">{i.travelStyle ? (STYLE_LABEL[i.travelStyle] ?? i.travelStyle) : '-'}</Field>
        <Field label="Package">{i.travelPackage ? packageLabel(i.travelPackage) : '-'}</Field>
      </dl>

      {i.message && (
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-plum/50">Message</p>
          <p className="mt-1 whitespace-pre-line rounded-xl bg-cream p-4 text-sm">{i.message}</p>
        </div>
      )}

      {error && <p role="alert" className="mt-4 text-sm text-red-600">Could not save: {error}</p>}
    </li>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-plum/50">{label}</dt>
      <dd className="mt-0.5 break-words">{children}</dd>
    </div>
  );
}
