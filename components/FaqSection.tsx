'use client';

import { useLang } from '@/context/LanguageContext';
import { FAQ } from '@/data/faq';
import FaqList from '@/components/FaqList';
import JsonLd from '@/components/seo/JsonLd';
import { faqLd } from '@/lib/jsonld';

/** Homepage FAQ. */
export default function FaqSection() {
  const { lang } = useLang();
  const items = FAQ[lang];

  return (
    <section id="ukk" className="relative border-t border-white/5 py-24 sm:py-28">
      <JsonLd data={faqLd(FAQ.fi)} id="faq" />
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
          {lang === 'fi' ? 'Usein kysyttyä' : 'FAQ'}
        </span>
        <h2 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.05] tracking-tightest text-white">
          {lang === 'fi' ? 'Lutakko lyhyesti' : 'Lutakko in brief'}
        </h2>

        <FaqList items={items} />
      </div>
    </section>
  );
}
