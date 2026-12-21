'use client';

import { APP_STORE_URL } from '@/lib/app';
import { useLang } from '@/context/LanguageContext';

const TEXT = {
  fi: {
    title: 'Lutakko taskussasi.',
    sub: 'Ilmainen iPhonelle',
    download: 'Lataa App Storesta',
    get: 'Lataa',
    scan: 'Skannaa iPhonen kameralla',
    qrAlt: 'QR-koodi: Lutakko App Storessa',
    homeAlt: 'Lutakko-sovelluksen etusivu iPhonessa',
    mapAlt: 'Lutakko-sovelluksen kartta iPhonessa',
  },
  en: {
    title: 'Lutakko in your pocket.',
    sub: 'Free for iPhone',
    download: 'Download on the App Store',
    get: 'Get',
    scan: 'Scan with your iPhone camera',
    qrAlt: 'QR code: Lutakko on the App Store',
    homeAlt: 'Home screen of the Lutakko app on an iPhone',
    mapAlt: 'Map in the Lutakko app on an iPhone',
  },
} as const;

/** Small screens: app icon, name and a download button that opens the App Store. */
export function AppPromoCard() {
  const { lang } = useLang();
  const t = TEXT[lang];
  return (
    <a
      href={APP_STORE_URL}
      aria-label={`${t.title} ${t.download}`}
      className="flex max-w-sm items-center gap-3 rounded-3xl border border-white/15 bg-black/55 p-3 backdrop-blur-xl"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/apple-touch-icon.png" alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-[0.85rem]" />
      <span className="min-w-0 flex-1">
        <span className="block text-base font-bold leading-tight text-white">{t.title}</span>
        <span className="mt-0.5 block text-sm text-white/75">{t.sub}</span>
      </span>
      <span className="inline-flex min-h-[44px] items-center rounded-full bg-white px-5 text-sm font-bold text-black">{t.get}</span>
    </a>
  );
}

/** Large screens: the app in an iPhone, next to a QR code for the visitor's phone. */
export function AppPromoStage() {
  const { lang } = useLang();
  const t = TEXT[lang];
  return (
    <div className="flex items-center gap-6">
      <div className="w-[13.5rem] rounded-3xl border border-white/15 bg-black/55 p-5 backdrop-blur-xl">
        <p className="font-display text-xl font-extrabold leading-tight tracking-tight text-white">{t.title}</p>
        <p className="mt-1 text-sm text-white/75">{t.sub}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/app/qr.svg" alt={t.qrAlt} loading="lazy" className="mt-4 aspect-square w-full rounded-2xl bg-white" />
        <p className="mt-3 text-center text-xs text-white/75">{t.scan}</p>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-[44px] items-center justify-center rounded-full bg-white px-3 text-center text-sm font-bold leading-tight text-black transition-transform hover:scale-[1.02]"
        >
          {t.download}
        </a>
      </div>
      <div className="relative xl:pr-24">
        <Phone src={`/images/app/map-${lang}.webp`} alt={t.mapAlt} className="absolute right-0 top-1/2 hidden h-[min(52vh,30rem)] -translate-y-1/2 rotate-[7deg] xl:block" />
        <Phone src={`/images/app/home-${lang}.webp`} alt={t.homeAlt} className="relative h-[min(60vh,35rem)]" />
      </div>
    </div>
  );
}

function Phone({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div
      className={`aspect-[1206/2622] rounded-[2.4rem] bg-[#0b0b0d] p-[0.4rem] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/30 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
        <span aria-hidden className="absolute left-1/2 top-[1.7%] h-[3.6%] w-[29%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}
