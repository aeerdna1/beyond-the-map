import { useEffect, useId, useMemo, useState, type ReactNode } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AdminApiError,
  AdminAuthError,
  adminApi,
  translationFileSource,
  type AdminCredentials,
} from '../api/admin';
import { CONTENT_LANGS, type ContentLang } from '../data/translations';
import type { Destination, DestinationTranslation, PlaceTranslation } from '../types';

// Admin editor for translated destination content (part of the /admin page, English only).
// It edits the same structure as the files in src/data/<lang>/: place slug, activity rank and
// gallery position are the keys. Every field shows the English text next to it; an empty field
// means "show English". Saving replaces the stored translation of the whole destination.
//
// Saved edits live in the database. R__seed_translations.sql replaces every translation when it
// is regenerated (npm run seed:sql), so the page offers the edited translation as a
// src/data/<lang>/<slug>.ts file to commit.

const LANG_LABEL: Record<string, string> = { ro: 'Romanian' };

// Column sizes from V4__content_translations.sql (TEXT columns have no limit).
const MAX = { name: 200, tagline: 500, bestTimeToVisit: 500, title: 300, caption: 500 } as const;

// ---- draft: every field as a string, '' meaning "use English" ------------------------------

interface PlaceDraft {
  name: string;
  description: string;
  funFact: string;
  activities: Record<number, { title: string; description: string }>;
  gallery: string[];
}

interface Draft {
  name: string;
  tagline: string;
  description: string;
  bestTimeToVisit: string;
  places: Record<string, PlaceDraft>;
}

function toDraft(en: Destination, t: DestinationTranslation): Draft {
  return {
    name: t.name ?? '',
    tagline: t.tagline ?? '',
    description: t.description ?? '',
    bestTimeToVisit: t.bestTimeToVisit ?? '',
    places: Object.fromEntries(
      en.places.map((p) => {
        const pt: PlaceTranslation = t.places?.[p.slug] ?? {};
        return [
          p.slug,
          {
            name: pt.name ?? '',
            description: pt.description ?? '',
            funFact: pt.funFact ?? '',
            activities: Object.fromEntries(
              p.activities.map((a) => [
                a.rank,
                { title: pt.activities?.[a.rank]?.title ?? '', description: pt.activities?.[a.rank]?.description ?? '' },
              ]),
            ),
            gallery: p.gallery.map((_, i) => pt.gallery?.[i] ?? ''),
          },
        ];
      }),
    ),
  };
}

const text = (s: string) => (s.trim() ? s : undefined);

/** The draft as a translation file object: only the texts that are filled in. */
function fromDraft(d: Draft): DestinationTranslation {
  const places: Record<string, PlaceTranslation> = {};
  for (const [slug, p] of Object.entries(d.places)) {
    const activities: NonNullable<PlaceTranslation['activities']> = {};
    for (const [rank, a] of Object.entries(p.activities)) {
      if (text(a.title) || text(a.description)) {
        activities[Number(rank)] = { title: text(a.title), description: text(a.description) };
      }
    }
    const gallery: (string | null)[] = p.gallery.map((c) => text(c) ?? null);
    while (gallery.length && gallery[gallery.length - 1] === null) gallery.pop();

    const pt: PlaceTranslation = {
      name: text(p.name),
      description: text(p.description),
      funFact: text(p.funFact),
      activities: Object.keys(activities).length ? activities : undefined,
      gallery: gallery.length ? gallery : undefined,
    };
    if (Object.values(pt).some((v) => v !== undefined)) places[slug] = pt;
  }
  return {
    name: text(d.name),
    tagline: text(d.tagline),
    description: text(d.description),
    bestTimeToVisit: text(d.bestTimeToVisit),
    places: Object.keys(places).length ? places : undefined,
  };
}

// JSON.stringify drops undefined, so this compares the meaningful content only.
const sameContent = (a: DestinationTranslation, b: DestinationTranslation) => JSON.stringify(a) === JSON.stringify(b);

function download(fileName: string, content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/typescript;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}

// ---- page section ----------------------------------------------------------------------------

export default function AdminTranslations({
  creds,
  onAuthError,
  onDirtyChange,
}: {
  creds: AdminCredentials;
  onAuthError: () => void;
  /** Tells the admin page whether there are unsaved edits (to warn before leaving). */
  onDirtyChange: (dirty: boolean) => void;
}) {
  const [lang, setLang] = useState<ContentLang>(CONTENT_LANGS[0]);
  const [slug, setSlug] = useState<string>('');
  const [dirty, setDirty] = useState(false);

  useEffect(() => onDirtyChange(dirty), [dirty, onDirtyChange]);

  // English list straight from the API (no local fallback: edits must match the database).
  const list = useQuery({
    queryKey: ['admin', 'destinations'],
    queryFn: () => adminApi.listEnglishDestinations(creds),
  });

  useEffect(() => {
    if (list.error instanceof AdminAuthError) onAuthError();
  }, [list.error, onAuthError]);

  useEffect(() => {
    if (!slug && list.data?.length) setSlug(list.data[0].slug);
  }, [list.data, slug]);

  const confirmDiscard = () => !dirty || window.confirm('Discard the unsaved changes?');

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Translations</h1>
          <p className="mt-1 max-w-2xl text-sm text-plum/60">
            Translated destination texts. An empty field shows the English text on the site.
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="label" htmlFor="tr-dest">Destination</label>
            <select
              id="tr-dest"
              className="input w-auto py-2 text-sm"
              value={slug}
              disabled={!list.data}
              onChange={(e) => {
                if (confirmDiscard()) setSlug(e.target.value);
              }}
            >
              {list.data?.map((d) => (
                <option key={d.slug} value={d.slug}>{`${d.flag} ${d.name}`}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="tr-lang">Language</label>
            <select
              id="tr-lang"
              className="input w-auto py-2 text-sm"
              value={lang}
              onChange={(e) => {
                if (confirmDiscard()) setLang(e.target.value as ContentLang);
              }}
            >
              {CONTENT_LANGS.map((l) => (
                <option key={l} value={l}>{LANG_LABEL[l] ?? l}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {list.isError && !(list.error instanceof AdminAuthError) && (
        <p role="alert" className="mt-8 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          Could not load the destinations: {(list.error as Error).message}
        </p>
      )}
      {list.isPending && <p className="mt-8 text-plum/60">Loading...</p>}

      {slug && (
        // Keyed, so switching destination or language starts from a fresh draft.
        <Editor key={`${slug}/${lang}`} creds={creds} slug={slug} lang={lang} onAuthError={onAuthError} onDirtyChange={setDirty} />
      )}
    </div>
  );
}

// ---- editor for one destination in one language ---------------------------------------------

function Editor({
  creds,
  slug,
  lang,
  onAuthError,
  onDirtyChange,
}: {
  creds: AdminCredentials;
  slug: string;
  lang: ContentLang;
  onAuthError: () => void;
  onDirtyChange: (dirty: boolean) => void;
}) {
  const queryClient = useQueryClient();

  const data = useQuery({
    queryKey: ['admin', 'translation', slug, lang],
    queryFn: async () => {
      const [en, tr] = await Promise.all([
        adminApi.getEnglishDestination(creds, slug),
        adminApi.getTranslation(creds, slug, lang),
      ]);
      return { en, tr };
    },
    staleTime: 0,
    // A refetch in the background must not replace what the admin is typing.
    refetchOnWindowFocus: false,
  });

  const [draft, setDraft] = useState<Draft | null>(null);
  const [saved, setSaved] = useState<DestinationTranslation | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (data.data && !draft) {
      setDraft(toDraft(data.data.en, data.data.tr));
      setSaved(data.data.tr);
    }
  }, [data.data, draft]);

  useEffect(() => {
    if (data.error instanceof AdminAuthError) onAuthError();
  }, [data.error, onAuthError]);

  const current = useMemo(() => (draft ? fromDraft(draft) : null), [draft]);
  const dirty = !!current && !!saved && !sameContent(current, fromDraft(toDraft(data.data!.en, saved)));

  useEffect(() => {
    onDirtyChange(dirty);
    return () => onDirtyChange(false);
  }, [dirty, onDirtyChange]);

  const save = useMutation({
    mutationFn: (t: DestinationTranslation) => adminApi.saveTranslation(creds, slug, lang, t),
    onMutate: () => setNotice(null),
    onSuccess: (stored) => {
      setSaved(stored);
      if (data.data) setDraft(toDraft(data.data.en, stored));
      setNotice('Saved. Download the file below and commit it, or the next "npm run seed:sql" will undo this edit.');
      // The public pages of this destination show the new text on their next load.
      void queryClient.invalidateQueries({ queryKey: ['destination', slug] });
      void queryClient.invalidateQueries({ queryKey: ['place', slug] });
      void queryClient.invalidateQueries({ queryKey: ['destinations'] });
    },
    onError: (err) => {
      if (err instanceof AdminAuthError) onAuthError();
    },
  });

  if (data.isError && !(data.error instanceof AdminAuthError)) {
    return (
      <p role="alert" className="mt-8 rounded-xl bg-red-50 p-4 text-sm text-red-700">
        Could not load the translation: {(data.error as Error).message}
      </p>
    );
  }
  if (!data.data || !draft || !current) return <p className="mt-8 text-plum/60">Loading...</p>;

  const en = data.data.en;
  const set = (patch: Partial<Draft>) => setDraft((d) => (d ? { ...d, ...patch } : d));
  const setPlace = (pSlug: string, patch: Partial<PlaceDraft>) =>
    setDraft((d) => (d ? { ...d, places: { ...d.places, [pSlug]: { ...d.places[pSlug], ...patch } } } : d));

  const saveError = save.error && !(save.error instanceof AdminAuthError) ? save.error : null;
  const fileName = `${slug}.ts`;

  return (
    <form
      className="mt-8 space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate(current);
      }}
    >
      <section className="card p-6">
        <h2 className="font-sans text-xl font-semibold">{`${en.flag} ${en.name}`}</h2>
        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          <TextField label="Name" english={en.name} value={draft.name} max={MAX.name} onChange={(v) => set({ name: v })} />
          <TextField label="Tagline" english={en.tagline} value={draft.tagline} max={MAX.tagline} onChange={(v) => set({ tagline: v })} />
          <TextField label="Description" english={en.description} value={draft.description} multiline onChange={(v) => set({ description: v })} />
          <TextField
            label="Best time to visit"
            english={en.bestTimeToVisit}
            value={draft.bestTimeToVisit}
            max={MAX.bestTimeToVisit}
            onChange={(v) => set({ bestTimeToVisit: v })}
          />
        </div>
      </section>

      {en.places.map((p) => {
        const pd = draft.places[p.slug];
        const filled = current.places?.[p.slug] !== undefined;
        return (
          <details key={p.slug} className="card p-6" open={false}>
            <summary className="cursor-pointer select-none font-sans text-lg font-semibold">
              {p.name}
              <span className="ml-2 text-sm font-normal text-plum/50">
                {p.slug} {filled ? '' : '- not translated yet'}
              </span>
            </summary>

            <div className="mt-4 grid gap-5 lg:grid-cols-2">
              <TextField label="Name" english={p.name} value={pd.name} max={MAX.name} onChange={(v) => setPlace(p.slug, { name: v })} />
              <TextField label="Description" english={p.description} value={pd.description} multiline onChange={(v) => setPlace(p.slug, { description: v })} />
              {p.funFact !== undefined && p.funFact !== null && (
                <TextField label="Fun fact" english={p.funFact} value={pd.funFact} multiline onChange={(v) => setPlace(p.slug, { funFact: v })} />
              )}
            </div>

            {p.activities.length > 0 && (
              <Group title="Top 5">
                {p.activities.map((a) => (
                  <div key={a.rank} className="grid gap-4 border-t border-plum/10 pt-4 lg:grid-cols-2">
                    <TextField
                      label={`#${a.rank} title`}
                      english={a.title}
                      value={pd.activities[a.rank].title}
                      max={MAX.title}
                      onChange={(v) =>
                        setPlace(p.slug, { activities: { ...pd.activities, [a.rank]: { ...pd.activities[a.rank], title: v } } })
                      }
                    />
                    <TextField
                      label={`#${a.rank} description`}
                      english={a.description}
                      value={pd.activities[a.rank].description}
                      multiline
                      onChange={(v) =>
                        setPlace(p.slug, {
                          activities: { ...pd.activities, [a.rank]: { ...pd.activities[a.rank], description: v } },
                        })
                      }
                    />
                  </div>
                ))}
              </Group>
            )}

            {p.gallery.length > 0 && (
              <Group title="Gallery captions">
                <div className="grid gap-4 lg:grid-cols-2">
                  {p.gallery.map((g, i) => (
                    <TextField
                      key={i}
                      label={`Photo ${i + 1}`}
                      english={g.caption}
                      value={pd.gallery[i]}
                      max={MAX.caption}
                      onChange={(v) => setPlace(p.slug, { gallery: pd.gallery.map((c, j) => (j === i ? v : c)) })}
                    />
                  ))}
                </div>
              </Group>
            )}
          </details>
        );
      })}

      {/* Sticky bar so Save is always in reach on a long destination. */}
      <div className="sticky bottom-4 z-10 rounded-card bg-white/95 p-4 shadow-soft backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="btn-primary px-5 py-2 text-sm" disabled={!dirty || save.isPending}>
            {save.isPending ? 'Saving...' : 'Save'}
          </button>
          <button
            type="button"
            className="btn-ghost px-5 py-2 text-sm"
            disabled={!dirty || save.isPending}
            onClick={() => {
              if (window.confirm('Undo all changes since the last save?')) setDraft(toDraft(en, saved ?? {}));
            }}
          >
            Undo changes
          </button>
          <button
            type="button"
            className="btn-ghost px-5 py-2 text-sm"
            title={`Downloads src/data/${lang}/${fileName} with the texts as they are in the form`}
            onClick={() => download(fileName, translationFileSource(slug, lang, current))}
          >
            Download {lang}/{fileName}
          </button>
          <span className="text-sm text-plum/60">{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
        </div>
        {notice && !dirty && <p className="mt-3 text-sm text-emerald-700">{notice}</p>}
        {saveError && (
          <div role="alert" className="mt-3 text-sm text-red-600">
            <p>Could not save: {saveError.message}</p>
            {saveError instanceof AdminApiError && saveError.problems.length > 0 && (
              <ul className="mt-1 list-disc pl-5">
                {saveError.problems.map((pr) => (
                  <li key={pr}>{pr}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <p className="text-xs text-plum/50">
        Saving changes the live site right away (pages may take up to 10 minutes to refresh because of caching). The
        repository is not changed: put the downloaded file in <code>frontend/src/data/{lang}/</code> and commit it,
        otherwise the next <code>npm run seed:sql</code> replaces this translation with the old file.
      </p>
    </form>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-plum/50">{title}</p>
      <div className="mt-2 space-y-4">{children}</div>
    </div>
  );
}

function TextField({
  label,
  english,
  value,
  onChange,
  multiline = false,
  max,
}: {
  label: string;
  english: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  max?: number;
}) {
  const id = useId();
  const tooLong = max !== undefined && value.length > max;
  const common = {
    id,
    className: `input py-2 text-sm ${tooLong ? 'border-red-400' : ''}`,
    value,
    placeholder: 'Empty: shows the English text',
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  };
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <label className="label" htmlFor={id}>{label}</label>
        {!value.trim() && <span className="text-xs text-plum/40">English</span>}
      </div>
      {multiline ? <textarea rows={3} {...common} /> : <input {...common} />}
      <p className="mt-1 text-xs text-plum/50">
        <span className="font-semibold">EN:</span> {english || '-'}
      </p>
      {tooLong && <p className="mt-1 text-xs text-red-600">{value.length} characters, max {max}.</p>}
    </div>
  );
}
