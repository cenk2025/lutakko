'use client';

import { useLang } from '@/context/LanguageContext';
import { FAQ } from '@/data/faq';
import JsonLd from '@/components/seo/JsonLd';
import { faqLd } from '@/lib/jsonld';

/**
 * Homepage FAQ. Uses native <details> so every answer is in the static HTML
 * (crawlers and AI assistants read it without running JS) while staying
 * collapsible for visitors.
 */
export default function FaqSection() {
  const { lang } = useLang();
  const items = FAQ[lang];

  return (
    <section id="ukk" className="relative border-t border-white/5 py-24 sm:py-28">
      <JsonLd data={faqLd('fi')} id="faq" />
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
          {lang === 'fi' ? 'Usein kysyttyä' : 'FAQ'}
        </span>
        <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.05] tracking-tightest text-white">
          {lang === 'fi' ? 'Lutakko lyhyesti' : 'Lutakko in brief'}
        </h2>

        <div className="mt-10 space-y-3">
          {items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur transition-colors open:border-white/20 open:bg-white/[0.06] sm:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-white sm:text-lg [&::-webkit-details-marker]:hidden">
                <h3 className="font-medium">{item.q}</h3>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-white/60 transition-transform group-open:rotate-45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="mt-3 text-sm font-light leading-relaxed text-white/75 sm:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
