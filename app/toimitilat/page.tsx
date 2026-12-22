import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { breadcrumbLd, SITE_URL } from '@/lib/jsonld';
import OfficesClient from './client';

const title = 'Vapaat toimitilat Lutakossa, Jyväskylä';
const description =
  'Vuokrattavat toimistot ja toimitilat Jyväskylän Lutakossa: Innova 1, Innova 2 ja Innova 4. Koko, kerros ja linkki vuokranantajan ilmoitukseen.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/toimitilat/' },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/toimitilat/`,
    siteName: 'Lutakko.info',
    images: [{ url: `${SITE_URL}/images/featured/business-majoitus/innova-2.jpg`, alt: 'Innova 2, Lutakko' }],
    locale: 'fi_FI',
    type: 'website',
  },
};

export default function OfficesPage() {
  return (
    <>
      <JsonLd
        id="toimitilat"
        data={[
          breadcrumbLd([
            { name: 'Lutakko.info', url: '/' },
            { name: 'Vapaat toimitilat', url: '/toimitilat/' },
          ]),
        ]}
      />
      <OfficesClient />
    </>
  );
}
