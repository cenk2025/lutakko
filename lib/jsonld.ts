/**
 * Schema.org JSON-LD builders.
 *
 * Every builder returns a plain object that is safe to JSON.stringify and
 * embed into a <script type="application/ld+json"> tag. The shape follows
 * schema.org conventions (https://schema.org) and is tuned for what Google,
 * Bing, and modern AI crawlers (ChatGPT, Claude, Perplexity, Gemini) expect.
 */

import type { VenueEntry } from '@/data/venues';
import type { FaqItem } from '@/data/faq';

export const SITE_URL = 'https://lutakko.info';

const ORG_ID  = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

/* ----------------------------- Organization ----------------------------- */

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Voon IQ',
    legalName: 'Voon IQ',
    url: 'https://voon.fi',
    email: 'info@lutakko.info',
    logo: `${SITE_URL}/icon-512.png`,
    description:
      'Voon IQ is a Finnish destination-marketing studio behind Lutakko.info, the official visitor and partner platform for Lutakon Satama in Jyväskylä.',
    foundingLocation: 'Jyväskylä, Finland',
    areaServed: 'Finland',
    sameAs: ['https://lutakko.info', 'https://voon.fi'],
  };
}

/* ------------------------- Lutakko (the place) ------------------------- */

/**
 * The district + harbour as a schema.org Place, tied to Wikipedia/Wikidata so
 * search engines and AI assistants connect "Lutakko" queries to this site.
 * Coordinates: Wikidata Q5492764 (Lutakko) / Q15304526 (Jyväskylän satama).
 */
export function lutakkoPlaceLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Place', 'TouristDestination'],
    '@id': `${SITE_URL}/#lutakko`,
    name: 'Lutakko',
    alternateName: ['Lutakon Satama', 'Lutakon satama', 'Jyväskylän satama', 'Lutakko Jyväskylä'],
    description:
      'Lutakko on Jyväskylän keskustan kaupunginosa Jyväsjärven rannalla. Sen sydän on Lutakon satama – Päijänteen pohjoisin matkustajasatama – festivaaleineen, ravintoloineen, saunoineen ja vierasvenesatamineen.',
    url: SITE_URL,
    image: `${SITE_URL}/og-default.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jyväskylä',
      postalCode: '40100',
      addressRegion: 'Keski-Suomi',
      addressCountry: 'FI',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 62.2392, longitude: 25.7606 },
    containedInPlace: { '@type': 'City', name: 'Jyväskylä', sameAs: 'https://www.wikidata.org/wiki/Q134620' },
    sameAs: [
      'https://fi.wikipedia.org/wiki/Lutakko',
      'https://www.wikidata.org/wiki/Q5492764',
    ],
    touristType: ['Festivaalikävijät', 'Perheet', 'Veneilijät', 'Ruokamatkailijat'],
  };
}

/* --------------------------------- FAQ --------------------------------- */

export function faqLd(items: FaqItem[], path = '/', lang: 'fi' | 'en' = 'fi') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path}#faq`,
    inLanguage: lang,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/* ------------------------------- Website ------------------------------- */

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: 'Lutakko.info',
    alternateName: 'Lutakon Satama',
    url: SITE_URL,
    description:
      'Lutakko.info is the official visitor and partner site for Lutakon Satama — Päijänne’s northernmost passenger harbour at the heart of Jyväskylä, Finland. Bilingual (FI/EN).',
    inLanguage: ['fi', 'en'],
    publisher: { '@id': ORG_ID },
    about: { '@id': `${SITE_URL}/#lutakko` },
  };
}

/* ----------------------------- Breadcrumbs ----------------------------- */

export function breadcrumbLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url.startsWith('http') ? it.url : `${SITE_URL}${it.url}`,
    })),
  };
}

/* --------------------------- LocalBusiness ----------------------------- */

interface PlaceLike {
  address?: string | null;
  url?: string | null;
  phone?: string | null;
  email?: string | null;
  image?: string | null;
}

function placeAddress(addr: string | null | undefined) {
  if (!addr) return undefined;
  // Heuristic: handle the "Street 8, 40100 Jyväskylä" pattern.
  const m = addr.match(/^([^,]+),\s*(\d{5})\s+([^,]+)/);
  return {
    '@type': 'PostalAddress',
    streetAddress: m ? m[1].trim() : addr,
    postalCode: m ? m[2] : undefined,
    addressLocality: m ? m[3].trim() : 'Jyväskylä',
    addressCountry: 'FI',
  };
}

export function localBusinessLd(
  venue: VenueEntry,
  lang: 'fi' | 'en' = 'fi',
  type:
    | 'LocalBusiness'
    | 'Restaurant'
    | 'BarOrPub'
    | 'GroceryStore'
    | 'CafeOrCoffeeShop'
    | 'HealthAndBeautyBusiness'
    | 'NightClub'
    | 'TouristAttraction'
    | 'Hotel'
    | 'LodgingBusiness'
    | 'ConventionCenter' = 'LocalBusiness',
) {
  const t = venue[lang];
  const id = `${SITE_URL}/venues/${venue.slug}/#${type.toLowerCase()}`;
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': id,
    name: t.hero.title,
    description: t.about,
    url: venue.url ?? `${SITE_URL}/venues/${venue.slug}/`,
    image: venue.image ? `${SITE_URL}${venue.image}` : undefined,
    address: placeAddress(venue.address),
    telephone: venue.phone ?? undefined,
    email: venue.email ?? undefined,
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': SITE_ID },
    sameAs: venue.url ? [venue.url] : undefined,
  };
}

/* ------------------------------- Event -------------------------------- */

interface EventMeta {
  startISO?: string;
  endISO?: string;
  /** Who actually runs the event (not Voon IQ – we only list it). */
  organizer?: { name: string; url: string };
  /** Who appears at the event. Google recommends `performer` for Event rich results. */
  performer?: { type: 'PerformingGroup' | 'Organization' | 'Person'; name: string };
  /** Free entry for everyone. */
  free?: boolean;
}

/** Fallback when a venue has no own photo: Google wants an `image` on every Event. */
const DEFAULT_IMAGE = `${SITE_URL}/og-default.jpg`;

export function eventLd(venue: VenueEntry, lang: 'fi' | 'en', meta: EventMeta = {}) {
  const t = venue[lang];
  const pageUrl = `${SITE_URL}/venues/${venue.slug}/`;
  const officialUrl = venue.url ?? pageUrl;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    '@id': `${pageUrl}#event`,
    name: t.hero.title,
    description: t.about,
    url: pageUrl,
    sameAs: venue.url ? [venue.url] : undefined,
    image: [venue.image ? `${SITE_URL}${venue.image}` : DEFAULT_IMAGE],
    startDate: meta.startISO,
    endDate: meta.endISO,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Lutakon Satama, Jyväskylä',
      address: placeAddress(venue.address ?? 'Lutakko, Jyväskylä'),
    },
    // Tickets are sold on the organiser's own site; we point there.
    offers: {
      '@type': 'Offer',
      url: officialUrl,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
    },
    performer: venue.lineup
      ? venue.lineup.map((name) => ({ '@type': 'MusicGroup', name }))
      : meta.performer
      ? { '@type': meta.performer.type, name: meta.performer.name }
      : { '@type': 'PerformingGroup', name: t.hero.title },
    organizer: meta.organizer
      ? { '@type': 'Organization', name: meta.organizer.name, url: meta.organizer.url }
      : { '@type': 'Organization', name: t.hero.title, url: officialUrl },
    isAccessibleForFree: meta.free ?? false,
  };
}

/** Known event windows (kept here so the SEO layer doesn't depend on the
 *  bullet copy in data/content.ts). All times in Europe/Helsinki, ISO-8601.
 *  An event without a startDate is not emitted as schema.org/Event (Google
 *  treats a missing startDate as a critical error). */
export const EVENT_DATES: Record<string, EventMeta> = {
  'kansainvaliset-suurmarkkinat': {
    startISO: '2027-06-10', endISO: '2027-06-13',
    organizer: { name: 'TMK Tori- ja markkinakaupan palvelukeskus Oy', url: 'https://www.eurooppamarkkinat.fi/' },
    performer: { type: 'Organization', name: 'Kansainväliset Suurmarkkinat' },
    free: true,
  },
  olutsatama: {
    startISO: '2027-06-17', endISO: '2027-06-19',
    organizer: { name: 'OlutSatama', url: 'https://www.olutsatama.fi/' },
  },
  suomipop: {
    startISO: '2027-07-15', endISO: '2027-07-17',
    organizer: { name: 'Nelonen Media Live', url: 'https://suomipopfestivaali.fi/jyvaskyla/' },
  },
  'secto-rally': {
    startISO: '2027-07-29', endISO: '2027-08-01',
    organizer: { name: 'AKK Sports Oy', url: 'https://sectorallyfinland.fi/' },
    performer: { type: 'Organization', name: 'FIA World Rally Championship' },
  },
  'finlandia-marathon': {
    startISO: '2027-09-17', endISO: '2027-09-18',
    organizer: { name: 'Keski-Suomen Liikunta ry', url: 'https://finlandiamarathon.fi/' },
    performer: { type: 'PerformingGroup', name: 'Finlandia-maratonin juoksijat' },
  },
  // 'little-italy' is left out until the organiser confirms its 2027 dates.
  'vauhti-kiihtyy': {
    startISO: '2027-08-27', endISO: '2027-08-28',
    organizer: { name: 'Rauhala Events Oy', url: 'https://vauhtikiihtyyfestival.fi/' },
  },
  wemmi: {
    startISO: '2027-09-18', endISO: '2027-09-19',
    organizer: { name: 'ProAgria Tapahtumat Oy', url: 'https://www.wemmi.fi/' },
    performer: { type: 'Organization', name: 'Wemmi-sadonkorjuumarkkinat' },
    free: true,
  },
};

/* ----------------------------- VenueAuto ------------------------------ */

const VENUE_TYPE_MAP: Record<string, Parameters<typeof localBusinessLd>[2]> = {
  viilu:              'Restaurant',
  gaia:               'Restaurant',
  'musta-magia':      'Restaurant',
  morton:             'Restaurant',
  waves:              'Restaurant',
  'sataman-kahvila':  'CafeOrCoffeeShop',
  'trattoria-aukio':  'Restaurant',
  hiisi:              'BarOrPub',
  'lutakko-ravintola': 'Restaurant',
  fiilu:              'Restaurant',
  'ravintola-cube':   'Restaurant',
  'lutakon-teeleidi': 'CafeOrCoffeeShop',
  kavaljeeri:         'Restaurant',
  'k-supermarket-lutakko': 'GroceryStore',
  'alvar-aalto-vene': 'TouristAttraction',
  saunalautta:        'HealthAndBeautyBusiness',
  'tanssisali-lutakko': 'NightClub',
  paviljonki:         'ConventionCenter',
  'solo-sokos-hotel-paviljonki': 'Hotel',
};

/** Pick the most specific schema.org type and emit the right JSON-LD for a
 *  venue or event, based on its `kind` and `slug`. */
export function venueLd(venue: VenueEntry, lang: 'fi' | 'en' = 'fi') {
  if (venue.kind === 'event') {
    const meta = EVENT_DATES[venue.slug] ?? {};
    if (meta.startISO) return eventLd(venue, lang, meta);
    // Dates not announced: describe it as an attraction instead of a dateless Event.
    return localBusinessLd(venue, lang, 'TouristAttraction');
  }
  const type = VENUE_TYPE_MAP[venue.slug] ?? 'LocalBusiness';
  return localBusinessLd(venue, lang, type);
}
