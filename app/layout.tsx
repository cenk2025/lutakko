import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import JsonLd from '@/components/seo/JsonLd';
import { APP_STORE_ID } from '@/lib/app';
import { lutakkoPlaceLd, organizationLd, websiteLd } from '@/lib/jsonld';
import './globals.css';

const display = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const SITE_URL = 'https://lutakko.info';

const PRIMARY_DESCRIPTION_FI =
  'Lutakko.info on Lutakon Sataman virallinen kävijä- ja kumppanisivusto. Päijänteen pohjoisin matkustajasatama Jyväskylän sydämessä — 46 vierasvenepaikkaa, ravintolalaivoja, Saunaravintola Sataman Viilu, Tanssisali Lutakko, SuomiPop, Secto Rally Finland, OlutSatama ja 13 km Rantaraitti.';


// ~155 chars: what Google shows in results. The long texts stay for OG/Twitter.
const SHORT_DESCRIPTION_FI =
  'Lutakko ja Lutakon satama Jyväskylässä: SuomiPop, Secto Rally, OlutSatama, ravintolalaivat, saunat ja 46 vierasvenepaikkaa – kaikki yhdellä sivulla.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Lutakko.info',
  title: {
    default: 'Lutakko – Lutakon Satama, Jyväskylä | Lutakko.info',
    template: '%s · Lutakko.info',
  },
  description: SHORT_DESCRIPTION_FI,
  keywords: [
    'Lutakko.info',
    'Lutakko',
    'Jyväskylä',
    'Lutakon Satama',
    'Suomen elämyksellisin satama',
    'Päijänteen pohjoisin matkustajasatama',
    'SuomiPop',
    'SuomiPop Festival',
    'Secto Rally Finland',
    'WRC',
    'OlutSatama',
    'beer festival',
    'Finlandia Marathon',
    'Saunaravintola Sataman Viilu',
    'Sataman Viilu',
    'Tanssisali Lutakko',
    'Jelmu',
    'Konttiravintola Morton',
    'Morton',
    'M/S Musta Magia',
    'Limanda',
    'Sataman Kahvila',
    'MatkaRhea',
    'Ravintolalaiva Gaia',
    'HIISI-panimo',
    'Saunalautta',
    'Lutakonaukio',
    'Jyväskylän Rantaraitti',
    'Kuokkalan silta',
    'Alvar Aalto',
    'Paviljonki',
    'marina',
    'guest berths',
    'restaurants',
    'Päijänne',
    'culture',
    'events',
    'Finland',
  ],
  authors: [{ name: 'Voon IQ', url: 'https://voon.fi' }],
  creator: 'Voon IQ',
  publisher: 'Voon IQ',
  // FI and EN share one URL (client-side toggle), so no hreflang pairs.
  alternates: {
    canonical: '/',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  openGraph: {
    title: 'Lutakko – Lutakon Satama, Jyväskylä',
    description: PRIMARY_DESCRIPTION_FI,
    url: SITE_URL,
    siteName: 'Lutakko.info',
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Lutakko.info — Lutakon Satama, Jyväskylä',
      },
    ],
    locale: 'fi_FI',
    alternateLocale: ['en_US'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lutakko – Lutakon Satama, Jyväskylä',
    description: PRIMARY_DESCRIPTION_FI,
    images: ['/og-default.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  // Safari on iPhone shows Apple's own "open in the App Store" banner.
  itunes: { appId: APP_STORE_ID },
  category: 'travel',
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: '#05070d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fi" className={display.variable}>
      <body className="min-h-screen bg-ink text-white antialiased">
        {/* Global structured data — applies to every route */}
        <JsonLd data={[organizationLd(), websiteLd(), lutakkoPlaceLd()]} />
        <LanguageProvider>
          <AuthProvider>{children}</AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
