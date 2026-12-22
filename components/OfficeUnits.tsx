'use client';

import { useEffect, useState } from 'react';
import type { Lang } from '@/data/content';
import { OFFICES_CHECKED, OFFICES_MAX_AGE_DAYS, type OfficeBuilding } from '@/data/offices';

const DAY = 24 * 60 * 60 * 1000;

const TEXT = {
  fi: {
    office: 'Toimisto',
    care: 'Hoivatila',
    now: 'Heti vapaa',
    soon: 'Vapautumassa',
    floor: (n: number) => `${n}. krs`,
    all: 'Kaikki talon vapaat tilat',
    opens: 'avautuu vuokranantajan sivulle',
  },
  en: {
    office: 'Office',
    care: 'Healthcare premises',
    now: 'Available now',
    soon: 'Available soon',
    floor: (n: number) => `Floor ${n}`,
    all: 'All vacancies in the building',
    opens: 'opens the landlord’s site',
  },
} as const;

export function checkedDate(lang: Lang) {
  const [y, m, d] = OFFICES_CHECKED.split('-').map(Number);
  return lang === 'fi'
    ? `${d}.${m}.${y}`
    : new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      });
}

/** True once the listing is too old to be shown as current. */
export function useOfficesStale() {
  const [stale, setStale] = useState(false);
  useEffect(() => {
    setStale(Date.now() - Date.parse(OFFICES_CHECKED) > OFFICES_MAX_AGE_DAYS * DAY);
  }, []);
  return stale;
}

/** Vacant units of one building; every row leads to the owner's own listing. */
export default function OfficeUnits({ building, lang }: { building: OfficeBuilding; lang: Lang }) {
  const t = TEXT[lang];
  const stale = useOfficesStale();
  const units = stale ? [] : building.units;

  return (
    <>
      {units.length > 0 && (
        <ul className="divide-y divide-white/10">
          {units.map((u) => (
            <li key={u.id}>
              <a
                href={u.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[64px] items-center gap-4 py-3"
              >
                <span className="w-[5.75rem] shrink-0 font-display text-xl font-bold text-white sm:text-2xl">
                  {u.size.toLocaleString(lang === 'fi' ? 'fi-FI' : 'en-GB')} m²
                </span>
                <span className="min-w-0 flex-1 text-base text-white/80">
                  {t[u.type]}, {t.floor(u.floor).toLowerCase()}
                  <span className={`block text-sm ${u.status === 'now' ? 'text-lime-300' : 'text-white/65'}`}>
                    {t[u.status]}
                  </span>
                </span>
                <span className="sr-only">({t.opens})</span>
                <Out />
              </a>
            </li>
          ))}
        </ul>
      )}
      <a
        href={building.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-violet-300 hover:text-white"
      >
        {t.all}
        <Out />
      </a>
    </>
  );
}

function Out() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 opacity-70 transition-transform group-hover:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}
