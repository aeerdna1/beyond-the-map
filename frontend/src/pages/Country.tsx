import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import { Loading, NotFoundBlock } from '../components/Status';
import { useDestination, useTitle } from '../hooks/useData';
import { travelConditionsUrl } from '../data/travelConditions';
import { currencyName, localCurrency } from '../data/currencies';
import { localInfo } from '../data/localInfo';
import { thumb } from '../data/img';
import { useLang, useT } from '../i18n';

export default function Country() {
  const { country: c } = useT();
  const { lang } = useLang();
  const { slug = '' } = useParams();
  const { data: d, isLoading, isError } = useDestination(slug);
  useTitle(d?.name);

  if (isLoading) return <Loading />;
  if (isError || !d) return <NotFoundBlock what="destination" />;
  const maeUrl = travelConditionsUrl(d.slug);
  const currency = localCurrency(d.slug);
  const curName = currency ? currencyName(currency, lang) : '';
  const info = localInfo(d.slug);

  return (
    <>
      <PageHero image={d.heroImageUrl} title={<>{d.flag} {d.name}</>} subtitle={d.tagline}>
        <Link to="/destinations" className="mb-4 inline-block text-sm text-white/80 hover:text-white">{c.back}</Link>
      </PageHero>

      <section className="container-page py-14">
        {/* Description on the left, MAE button on the right (under it on phones). */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
          <p className="max-w-3xl text-lg leading-relaxed text-plum/80">{d.description}</p>
          {maeUrl && (
            <a
              href={maeUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={c.travelConditionsHint(d.name)}
              aria-label={c.travelConditionsHint(d.name)}
              className="btn-primary shrink-0 text-center text-sm"
            >
              🇷🇴 {c.travelConditions} ↗
            </a>
          )}
        </div>

        {/* Practical info side by side: 1 column on phones, 2 on tablets, up to 4 on desktop. */}
        <div className={`mt-10 grid gap-4 sm:grid-cols-2 ${info ? 'lg:grid-cols-4' : 'lg:grid-cols-2'}`}>
          <InfoCard title={c.bestTime}>
            <p className="font-medium text-plum">{d.bestTimeToVisit}</p>
          </InfoCard>
          {currency && (
            <InfoCard title={c.currency}>
              <p className="font-medium text-plum">{curName.charAt(0).toUpperCase() + curName.slice(1)}</p>
              <p className="mt-1 text-sm text-plum/70">{currency.code} · {currency.symbol}</p>
            </InfoCard>
          )}
          {info && (
            <InfoCard title={c.food}>
              <dl className="space-y-2">
                <div>
                  <dt className="text-xs font-semibold text-plum/60">{c.dish}</dt>
                  <dd className="font-medium text-plum">{info.dish[lang]}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-plum/60">{c.spices}</dt>
                  <dd className="text-sm text-plum/80">{info.spices[lang]}</dd>
                </div>
              </dl>
            </InfoCard>
          )}
          {info && (
            <InfoCard title={c.driving}>
              <p className="font-medium text-plum">{c.drivingSide[info.driving]}</p>
              <p className="mt-1 text-sm text-plum/70">{c.drivingHint[info.driving]}</p>
            </InfoCard>
          )}
        </div>

        {/* Shown only where an International Driving Permit may be needed (see localInfo.ts). */}
        {info?.permit && (
          <div role="note" className="mt-4 flex items-start gap-4 rounded-card border-2 border-red-500 bg-red-50 p-5">
            <WarningIcon />
            <div>
              <p className="font-semibold text-red-700">{c.permitTitle}</p>
              <p className="mt-1 text-sm text-red-900/80">{info.permit[lang]}</p>
            </div>
          </div>
        )}
      </section>

      <section className="container-page pb-20">
        <h2 className="text-3xl font-bold">{c.placesIn(d.name)}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {d.places.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.08 }}
            >
              <Link to={`/destinations/${d.slug}/${p.slug}`} className="card group block h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={thumb(p.heroImageUrl)} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-plum/75 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">{p.name}</h3>
                  {!p.activities.length && (
                    <span className="absolute right-3 top-3 rounded-full bg-amber px-3 py-1 text-xs font-semibold text-plum">{c.comingSoon}</span>
                  )}
                </div>
                <div className="p-5">
                  {p.description && <p className="text-plum/75">{p.description}</p>}
                  <p className="mt-2 font-medium text-sunset">{c.top5}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link to={`/plan-my-trip?destination=${d.slug}`} className="btn-primary text-lg">{c.planTo(d.name)}</Link>
        </div>
      </section>
    </>
  );
}

/** Red warning triangle with an exclamation mark, drawn as SVG so it looks the same everywhere. */
function WarningIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0 text-red-600" aria-hidden="true">
      <path d="M12 2.5 1.5 21h21L12 2.5Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="11" y="8.5" width="2" height="7" rx="1" fill="white" />
      <circle cx="12" cy="18" r="1.2" fill="white" />
    </svg>
  );
}

/** One box of practical info on the destination page; boxes in a row get the same height. */
function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card flex h-full flex-col bg-amber-soft p-6 shadow-none">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-plum/70">{title}</p>
      {children}
    </div>
  );
}
