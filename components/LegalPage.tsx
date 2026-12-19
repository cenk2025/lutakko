import Link from 'next/link';
import type { ReactNode } from 'react';
import BrandLogo from '@/components/BrandLogo';
import { COMPANY } from '@/lib/company';

interface Props {
  title: string;
  fi: ReactNode;
  en: ReactNode;
}

/**
 * Plain text page. Both languages are in the HTML, Finnish first, so the app
 * and the App Store can link straight to either one (`#en`).
 */
export default function LegalPage({ title, fi, en }: Props) {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7]">
      <div className="mx-auto max-w-[760px] px-6 pb-24 pt-8">
        <nav className="flex items-center justify-between gap-4 text-[17px]">
          <Link href="/" className="inline-flex min-h-[44px] items-center gap-3 font-semibold">
            <BrandLogo size={36} /> Lutakko.info
          </Link>
          <a href="#en" lang="en" className="inline-flex min-h-[44px] items-center text-[#ff5a7f]">
            In English
          </a>
        </nav>

        <h1 className="mt-14 text-[clamp(2.25rem,8vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          {title}
        </h1>
        <div className={PROSE}>{fi}</div>
        <div id="en" lang="en" className={`${PROSE} mt-24 scroll-mt-8`}>
          {en}
        </div>

        <footer className="mt-24 flex flex-wrap items-center gap-x-6 text-[15px] text-[#a1a1a6]">
          <span>
            © {new Date().getFullYear()} {COMPANY.name}
          </span>
          <Link href="/tietosuoja/" className="inline-flex min-h-[44px] items-center hover:text-white">Tietosuoja</Link>
          <Link href="/tuki/" className="inline-flex min-h-[44px] items-center hover:text-white">Tuki</Link>
        </footer>
      </div>
    </main>
  );
}

const PROSE = [
  'mt-8 text-[17px] leading-[1.55] text-[#d2d2d7]',
  '[&_h2]:mt-12 [&_h2]:text-[28px] [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h2]:text-[#f5f5f7]',
  '[&_h3]:mt-8 [&_h3]:font-semibold [&_h3]:text-[#f5f5f7]',
  '[&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5',
  '[&_strong]:font-semibold [&_strong]:text-[#f5f5f7]',
  '[&_a]:text-[#ff5a7f] [&_a]:underline-offset-4 hover:[&_a]:underline',
].join(' ');

export function CompanyDetails({ idLabel }: { idLabel: string }) {
  return (
    <p>
      {COMPANY.name}, {idLabel} <span className="whitespace-nowrap">{COMPANY.businessId}</span>
      <br />
      {COMPANY.address}
      <br />
      <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
    </p>
  );
}
