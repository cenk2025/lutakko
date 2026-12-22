'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/context/LanguageContext';
import { DEMO_PARTNERS, PARTNERS, type Partner } from '@/lib/partners';

/**
 * Main partners, still and always visible. Place it right after the hero in the same wrapper:
 * it stays at the bottom of the screen while the hero scrolls, then rests under it.
 * On short phones there is no room for both, so there it only rests under the hero.
 * `--partner-h` tells the hero stage how much room to leave, `--deck-lift` moves the section deck above it.
 */
export default function PartnerStrip() {
  const { lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const [demo, setDemo] = useState(false);
  const partners = demo ? DEMO_PARTNERS : PARTNERS;
  const visible = partners.length > 0;

  useEffect(() => {
    setDemo(new URLSearchParams(window.location.search).has('sponsoridemo'));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!visible || !el) return;
    const root = document.documentElement.style;
    const sticky = () => getComputedStyle(el).position === 'sticky';
    const onScroll = () => {
      const pinned = sticky() && el.getBoundingClientRect().bottom >= window.innerHeight - 1;
      root.setProperty('--deck-lift', pinned ? `${el.offsetHeight}px` : '0px');
    };
    const measure = () => {
      root.setProperty('--partner-h', sticky() ? `${el.offsetHeight}px` : '0px');
      onScroll();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      root.removeProperty('--partner-h');
      root.removeProperty('--deck-lift');
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <section
      ref={ref}
      aria-label={lang === 'fi' ? 'Pääkumppanit' : 'Main partners'}
      className="relative z-20 bg-white lg:sticky lg:bottom-0 [@media(min-height:740px)]:sticky [@media(min-height:740px)]:bottom-0 text-[#1d1d1f]"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 sm:px-10 lg:flex-row lg:items-center lg:gap-10 lg:px-16 lg:py-6">
        <p className="flex shrink-0 flex-wrap items-baseline gap-x-2 lg:block">
          <span className="text-base font-bold tracking-tight lg:block lg:text-lg">{lang === 'fi' ? 'Pääkumppanit' : 'Main partners'}</span>
          <span className="text-sm text-[#6e6e73]">
            {lang === 'fi' ? 'Kaupallinen yhteistyö' : 'Paid partnership'}
            {demo && ' · demo'}
          </span>
        </p>
        <ul className="grid flex-1 grid-cols-2 items-center gap-x-8 gap-y-3 sm:grid-cols-4 lg:gap-x-12">
          {partners.map((p) => (
            <li key={p.name} className="h-12 sm:h-14 lg:h-[4.5rem]">
              <Logo partner={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Logo({ partner }: { partner: Partner }) {
  const box = 'flex h-full w-full items-center justify-center';
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src={partner.logo} alt={partner.name} className="max-w-full object-contain" style={{ height: `${(partner.scale ?? 1) * 100}%` }} />;
  if (!partner.url) return <span className={box}>{img}</span>;
  return (
    <a href={partner.url} target="_blank" rel="sponsored noopener noreferrer" className={box}>
      {img}
    </a>
  );
}
