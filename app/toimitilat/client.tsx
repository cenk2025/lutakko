'use client';

import Link from 'next/link';
import OfficeUnits, { checkedDate, useOfficesStale } from '@/components/OfficeUnits';
import SmartImage from '@/components/SmartImage';
import { useLang } from '@/context/LanguageContext';
import { OFFICE_BUILDINGS } from '@/data/offices';

const TEXT = {
  fi: {
    home: 'Etusivulle',
    title: 'Vapaat toimitilat Lutakossa.',
    lead: 'Toimistot järven, sataman ja Matkakeskuksen vieressä. Valitse tila ja jatka vuokranantajan ilmoitukseen.',
    checked: 'Tiedot tarkistettu',
    more: 'Tutustu taloon',
    nearby: 'Palvelut kävelymatkan päässä.',
    owner: 'Onko sinulla vapaa toimitila Lutakossa?',
    ownerText: 'Lähetä koko, osoite ja linkki ilmoitukseen, niin lisäämme sen tälle sivulle.',
    ownerCta: 'Ilmoita toimitila',
    subject: 'Toimitila Lutakossa',
    note: 'Tiedot perustuvat vuokranantajan julkisiin ilmoituksiin. Lutakko.info ei välitä toimitiloja. Varmista saatavuus ja hinta aina vuokranantajalta.',
  },
  en: {
    home: 'Home',
    title: 'Offices to rent in Lutakko.',
    lead: 'Offices next to the lake, the harbour and the travel centre. Pick a space and continue to the landlord’s listing.',
    checked: 'Last checked',
    more: 'About the building',
    nearby: 'Services within walking distance.',
    owner: 'Do you have premises to let in Lutakko?',
    ownerText: 'Send us the size, address and a link to the listing, and we will add it to this page.',
    ownerCta: 'Submit premises',
    subject: 'Premises in Lutakko',
    note: 'The details come from the landlord’s public listings. Lutakko.info is not a letting agent. Always confirm availability and price with the landlord.',
  },
} as const;

const NEARBY = [
  { slug: 'fiilu', fi: 'Lounas: Fiilu', en: 'Lunch: Fiilu' },
  { slug: 'k-supermarket-lutakko', fi: 'K-Supermarket Lutakko', en: 'K-Supermarket Lutakko' },
  { slug: 'reserved-gym', fi: 'Kuntosali: Reserved Gym', en: 'Gym: Reserved Gym' },
  { slug: 'paviljonki', fi: 'Kokoukset: Paviljonki', en: 'Meetings: Paviljonki' },
  { slug: 'solo-sokos-hotel-paviljonki', fi: 'Hotelli: Solo Sokos', en: 'Hotel: Solo Sokos' },
  { slug: 'viilu', fi: 'Sauna: Sataman Viilu', en: 'Sauna: Sataman Viilu' },
];

export default function OfficesClient() {
  const { lang, toggle } = useLang();
  const t = TEXT[lang];
  const stale = useOfficesStale();

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 pb-32 pt-8 sm:px-10 sm:pt-12 lg:px-14">
      <header className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/15"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          {t.home}
        </Link>
        <button
          type="button"
          onClick={toggle}
          aria-label={lang === 'fi' ? 'In English' : 'Suomeksi'}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-white/10 px-5 text-sm font-semibold hover:bg-white/15"
        >
          <span className={lang === 'fi' ? 'text-white' : 'text-white/60'}>FI</span>
          <span className="text-white/60">/</span>
          <span className={lang === 'en' ? 'text-white' : 'text-white/60'}>EN</span>
        </button>
      </header>

      <h1 className="mt-14 max-w-4xl font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[1] tracking-tightest text-white [text-wrap:balance] sm:mt-20">
        {t.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">{t.lead}</p>
      {!stale && (
        <p className="mt-3 text-base text-white/65">
          {t.checked} {checkedDate(lang)}
        </p>
      )}

      <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
        {OFFICE_BUILDINGS.map((b) => (
          <section key={b.slug} aria-labelledby={`${b.slug}-name`} className="overflow-hidden rounded-[28px] bg-white/[0.06]">
            <SmartImage src={b.image} alt={`${b.name}, ${b.address}`} fallbackRgb={[167, 139, 250]} className="aspect-[16/10] w-full" />
            <div className="p-6">
              <h2 id={`${b.slug}-name`} className="font-display text-3xl font-extrabold tracking-tight text-white">
                {b.name}
              </h2>
              <p className="mt-1 text-base text-white/80">
                {b.address} · {b.owner}
              </p>
              <p className="mt-1 text-base text-white/65">{b.facts[lang]}</p>
              <div className="mt-4">
                <OfficeUnits building={b} lang={lang} />
              </div>
              <Link href={`/venues/${b.slug}/`} className="flex min-h-[44px] items-center text-base text-white/80 hover:text-white">
                {t.more}
              </Link>
            </div>
          </section>
        ))}
      </div>

      <h2 className="mt-20 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{t.nearby}</h2>
      <ul className="mt-6 flex flex-wrap gap-3">
        {NEARBY.map((n) => (
          <li key={n.slug}>
            <Link
              href={`/venues/${n.slug}/`}
              className="inline-flex min-h-[44px] items-center rounded-full bg-white/10 px-5 text-base text-white hover:bg-white/15"
            >
              {n[lang]}
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-20 max-w-2xl">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{t.owner}</h2>
        <p className="mt-3 text-lg text-white/80">{t.ownerText}</p>
        <a
          href={`mailto:info@lutakko.info?subject=${encodeURIComponent(t.subject)}`}
          className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-white px-7 text-base font-semibold text-black hover:bg-white/90"
        >
          {t.ownerCta}
        </a>
      </section>

      <p className="mt-16 max-w-2xl text-base leading-relaxed text-white/65">{t.note}</p>
    </main>
  );
}
