import { Link } from 'react-router-dom';
import { useTitle } from '../hooks/useData';
import { useT } from '../i18n';

// NOTE: have this policy reviewed by someone qualified before launch (GDPR, EU personal data).
// The policy text lives in src/i18n/en.ts and ro.ts (privacy.*). It deliberately names no
// person and lists no direct contact details; questions go through the Plan my trip page.
export default function Privacy() {
  const { privacy: p } = useT();
  useTitle(p.title);
  return (
    <article className="container-page max-w-3xl py-14 leading-relaxed text-plum/85">
      <h1 className="text-5xl font-bold text-plum">{p.title}</h1>

      <h2 className="mt-10 text-2xl font-bold text-plum">{p.introTitle}</h2>
      <p className="mt-2">{p.intro}</p>

      <h2 className="mt-8 text-2xl font-bold text-plum">{p.collectTitle}</h2>
      <p className="mt-2">{p.collect}</p>

      <h2 className="mt-8 text-2xl font-bold text-plum">{p.whyTitle}</h2>
      <p className="mt-2">{p.why}</p>

      <h2 className="mt-8 text-2xl font-bold text-plum">{p.howLongTitle}</h2>
      <p className="mt-2">{p.howLong}</p>

      <h2 className="mt-8 text-2xl font-bold text-plum">{p.rightsTitle}</h2>
      <p className="mt-2">{p.rights}</p>

      <h2 className="mt-8 text-2xl font-bold text-plum">{p.contactTitle}</h2>
      <p className="mt-2">
        {p.contactBefore}
        <Link to="/plan-my-trip" className="text-sunset underline">
          {p.contactLink}
        </Link>
        {p.contactAfter}
      </p>
    </article>
  );
}
