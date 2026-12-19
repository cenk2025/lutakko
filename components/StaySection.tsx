import type { Lang } from '@/data/content';
import { HOTELS, RENTALS, STAY_PRICES } from '@/data/accommodation';

const CARD = 'rounded-2xl border border-white/10 bg-white/[0.04] p-4';

/** Where to stay: average prices, nearby hotels and rental sites. */
export default function StaySection({ lang }: { lang: Lang }) {
  const fi = lang === 'fi';
  const places = [
    ...HOTELS.map((h) => ({ name: h.name, detail: h.address, note: h.note[lang], url: h.url })),
    ...RENTALS.map((r) => ({ name: r.name, detail: fi ? 'Varaussivusto' : 'Booking site', note: r.note[lang], url: r.url })),
  ];

  return (
    <section id="majoitus" className="mx-auto mt-20 max-w-6xl px-6 sm:px-10 lg:px-14" aria-labelledby="stay-heading">
      <h2 id="stay-heading" className="font-display text-2xl font-extrabold text-white sm:text-3xl">
        {fi ? 'Majoitus ja keskihinnat' : 'Where to stay and average prices'}
      </h2>

      <dl className="mt-6 grid gap-3 sm:grid-cols-2">
        {STAY_PRICES.map((p) => (
          <div key={p.label.fi} className={CARD}>
            <dt className="text-sm text-white/70">{p.label[lang]}</dt>
            <dd className="mt-1 font-display text-3xl font-extrabold text-white">
              {fi ? 'noin' : 'about'} {p.value}
            </dd>
            <dd className="mt-2 text-sm font-light text-white/65">{p.note[lang]}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 max-w-3xl text-sm font-light leading-relaxed text-white/75 sm:text-base">
        {fi
          ? 'Luvut ovat koko kuukauden keskiarvoja. Festivaaliviikonloppuna hinnat voivat olla selvästi korkeampia, joten varaa ajoissa ja tarkista ajantasainen hinta majoituspaikasta.'
          : 'These are averages for the whole month. Prices can be clearly higher on the festival weekend, so book early and check the current price with the provider.'}
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((p) => (
          <li key={p.name}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CARD} block h-full transition-colors hover:border-white/25 hover:bg-white/[0.07]`}
            >
              <span className="block text-base font-medium text-white">{p.name}</span>
              <span className="mt-1 block text-sm font-light text-white/75">{p.detail}</span>
              <span className="mt-1 block text-sm font-light text-white/60">{p.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
