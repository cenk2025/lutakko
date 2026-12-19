'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/context/LanguageContext';

const TEXT = {
  ok: {
    fi: 'Kiitos! Uutiskirjeen tilaus on vahvistettu.',
    en: 'Thank you! Your newsletter subscription is confirmed.',
  },
  invalid: {
    fi: 'Vahvistuslinkki on vanhentunut tai virheellinen. Tilaa uutiskirje uudelleen sivun alaosasta.',
    en: 'The confirmation link has expired or is not valid. Please subscribe again at the bottom of the page.',
  },
  error: {
    fi: 'Tilauksen vahvistus epäonnistui. Yritä hetken päästä uudelleen.',
    en: 'We could not confirm your subscription. Please try again in a moment.',
  },
} as const;

/** The confirmation link in the email returns here with ?uutiskirje=ok|invalid|error. */
export default function NewsletterNotice() {
  const { lang } = useLang();
  const [state, setState] = useState<keyof typeof TEXT | null>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const value = url.searchParams.get('uutiskirje');
    if (value !== 'ok' && value !== 'invalid' && value !== 'error') return;
    url.searchParams.delete('uutiskirje');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    setState(value);
  }, []);

  if (!state) return null;
  return (
    <div className="fixed inset-x-4 top-24 z-[110] mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-white py-2 pl-5 pr-2 text-[#1d1d1f] shadow-2xl">
      <p role="status" className="flex-1 py-2 text-base leading-snug">{TEXT[state][lang]}</p>
      <button
        type="button"
        onClick={() => setState(null)}
        aria-label={lang === 'fi' ? 'Sulje' : 'Close'}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-2xl text-[#6e6e73] hover:bg-black/5"
      >
        ×
      </button>
    </div>
  );
}
