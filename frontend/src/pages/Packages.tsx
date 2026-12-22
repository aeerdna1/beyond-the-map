import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTitle } from '../hooks/useData';
import { FEATURES, PACKAGE_GROUPS } from '../data/packages';
import { useLang, useT } from '../i18n';

export default function Packages() {
  const { packages: p } = useT();
  const { lang } = useLang();
  useTitle(p.title);
  // Euro in the visitor's language: "€99.99" in English, "99,99 €" in Romanian.
  // Whole prices without decimals ("119 €"), the others with two ("149,99 €").
  const price = (value: number) =>
    new Intl.NumberFormat(lang, {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <div className="container-page py-14">
      <div className="max-w-2xl">
        <p className="font-medium uppercase tracking-widest text-coral">{p.kicker}</p>
        <h1 className="mt-2 text-5xl font-bold">{p.title}</h1>
        <p className="mt-3 text-lg text-plum/75">{p.intro}</p>
      </div>

      {PACKAGE_GROUPS.map((group) => (
        <section key={group.id} className="mt-12">
          <h2 className="text-3xl font-bold">{p.groups[group.id].title}</h2>
          <p className="mt-1 text-plum/70">{p.groups[group.id].duration}</p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {group.packages.map((pkg, i) => (
              <motion.div
                key={pkg.tier}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative flex flex-col rounded-card border-2 bg-white p-8 shadow-soft ${pkg.featured ? 'border-sunset' : 'border-plum/10'}`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-sunset px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    {p.featured}
                  </span>
                )}
                <h3 className="text-2xl font-bold">{p.names[pkg.tier]}</h3>
                <p className="mt-4">
                  <span className="bg-sunset bg-clip-text font-serif text-5xl font-bold text-transparent">{price(pkg.price)}</span>
                </p>
                <p className="mt-1 text-sm text-plum/60">{p.estimated}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {FEATURES.map((f) => {
                    const included = pkg.includes.includes(f);
                    return (
                      <li key={f} className={`flex items-start gap-3 ${included ? 'text-plum' : 'text-plum/40'}`}>
                        {included ? <CheckIcon /> : <CrossIcon />}
                        <span className={included ? '' : 'line-through'}>
                          <span className="sr-only">{included ? p.included : p.notIncluded}: </span>
                          {p.features[f]}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <Link to="/plan-my-trip" className={`mt-8 text-center ${pkg.featured ? 'btn-primary' : 'btn-primary opacity-90'}`}>
                  {p.choose}
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      ))}

      <p className="mt-10 max-w-3xl text-sm text-plum/70">{p.note}</p>
    </div>
  );
}

/** Green tick for an included service. */
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5 10 17.5 19 7" />
    </svg>
  );
}

/** Grey cross for a service that is not included. */
function CrossIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
