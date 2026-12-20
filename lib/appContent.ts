/**
 * Content feed for the iOS app, served as /app-content.json.
 *
 * Same source as the website, so a change in data/*.ts reaches the app on the
 * next deploy without an App Store release. The app also bundles a copy for
 * offline use (ios/sync-content.sh).
 *
 * Sponsor, booking and ticket content is never mixed into the normal copy:
 * it sits in `commerce`, which the app ignores until its feature flags
 * (ios/Lutakko/Commerce/Features.swift) are switched on.
 */
import { NAV_MENU, type Lang } from '@/data/content';
import { VENUES, type VenueEntry } from '@/data/venues';
import { HOTELS, RENTALS, STAY_PRICES } from '@/data/accommodation';
import { FAQ } from '@/data/faq';
import { EVENT_DATES } from '@/lib/jsonld';

type Text = Record<Lang, string>;

/** Bump only for breaking changes; older apps then keep their last good copy. */
const SCHEMA_VERSION = 1;

/** Pages that are only a booking placeholder on the web. */
const HIDDEN = new Set(['saunalautta']);

/** Location photos for entries without a photo of their own. */
const FALLBACK_IMAGE: Record<string, string> = {
  suomipop: 'festivals-culture/gallery-1',
  olutsatama: 'festivals-culture/hero',
  'finlandia-marathon': 'food-sauna/gallery-3',
  'musta-magia': 'marina-recreation/hero',
  morton: 'marina-recreation/gallery-3',
  waves: 'marina-recreation/gallery-1',
  hiisi: 'festivals-culture/tanssisali-lutakko',
  'lutakko-ravintola': 'festivals-culture/gallery-1',
  fiilu: 'business-majoitus/innova-1',
  'ravintola-cube': 'festivals-culture/hero',
  'lutakon-teeleidi': 'marina-recreation/gallery-3',
  kavaljeeri: 'marina-recreation/gallery-1',
  'reserved-gym': 'business-majoitus/innova-1',
};

/** OpenStreetMap coordinates. Entries without a verified point get no map pin. */
const COORDINATES: Record<string, [number, number]> = {
  viilu: [62.2353072, 25.7595582],
  gaia: [62.2364096, 25.7568283],
  'musta-magia': [62.2369609, 25.7540964],
  morton: [62.2379444, 25.7509943],
  'tanssisali-lutakko': [62.239272, 25.7546243],
  hiisi: [62.239272, 25.7546243],
  'lutakko-ravintola': [62.2416785, 25.7614058],
  fiilu: [62.2408683, 25.7577592],
  'ravintola-cube': [62.2415535, 25.7592533],
  'lutakon-teeleidi': [62.2429596, 25.760433],
  kavaljeeri: [62.2368837, 25.7544541],
  'trattoria-aukio': [62.2393999, 25.7570621],
  'solo-sokos-hotel-paviljonki': [62.2393999, 25.7570621],
  paviljonki: [62.2393531, 25.7588205],
  'reserved-gym': [62.2391076, 25.7535406],
  'innova-4': [62.2391076, 25.7535406],
  'innova-2': [62.2399649, 25.7555646],
  'innova-1': [62.241009, 25.7572899],
};

/** Event dates that are not in EVENT_DATES (which drives the web's JSON-LD). */
const EXTRA_DATES: Record<string, { startISO: string; endISO: string }> = {
  'kansainvaliset-suurmarkkinat': { startISO: '2027-06-10', endISO: '2027-06-13' },
};

/** The web page is still a placeholder; the app states only what is known. */
const COPY_OVERRIDE: Record<string, { subtitle: Text; about: Text }> = {
  'finlandia-marathon': {
    subtitle: { fi: 'Jyväskylän maratonklassikko syyskuussa.', en: 'Jyväskylä’s marathon classic in September.' },
    about: {
      fi: 'Finlandia Marathon juostaan Jyväskylässä 17.–18.9.2027. Reitit ja aikataulut löydät tapahtuman omalta sivustolta.',
      en: 'The Finlandia Marathon takes place in Jyväskylä on 17–18 September 2027. See the event’s own website for routes and schedules.',
    },
  },
};

const COMMERCE_LABEL = /^(liput|varau)/i;
const COMMERCE_LINE = /^(liput|lipunmyynti|varau|pöytävarau|tickets|booking|reservation|table reservation)/i;
const TICKET_QUESTION = /lippu|liput|lipun|ticket|rallipass/i;

const both = (v: VenueEntry, pick: (c: VenueEntry['fi']) => string): Text => ({ fi: pick(v.fi), en: pick(v.en) });

function groupOf(v: VenueEntry): string {
  if (v.kind === 'event') return 'events';
  return NAV_MENU.find((g) => g.items.some((i) => i.slug === v.slug))?.key ?? v.category;
}

function appVenue(v: VenueEntry) {
  const override = COPY_OVERRIDE[v.slug];
  const dates = EVENT_DATES[v.slug]?.startISO ? EVENT_DATES[v.slug] : EXTRA_DATES[v.slug];
  const at = COORDINATES[v.slug];
  const fallback = FALLBACK_IMAGE[v.slug];
  const faq = (v.faq?.fi ?? []).map((item, i) => ({
    q: { fi: item.q, en: v.faq!.en[i].q },
    a: { fi: item.a, en: v.faq!.en[i].a },
  }));
  const highlights = (lang: Lang) => (override ? [] : v[lang].highlights.filter((h) => !COMMERCE_LINE.test(h)));

  return {
    slug: v.slug,
    group: groupOf(v),
    title: both(v, (c) => c.hero.title),
    eyebrow: both(v, (c) => c.hero.eyebrow),
    subtitle: override?.subtitle ?? both(v, (c) => c.hero.subtitle),
    about: override?.about ?? both(v, (c) => c.about),
    highlights: { fi: highlights('fi'), en: highlights('en') },
    image: v.image ?? (fallback ? `/images/featured/${fallback}.jpg` : '/images/featured/marina-recreation/hero.jpg'),
    url: v.url,
    email: v.email,
    phone: v.phone,
    address: v.address,
    latitude: at?.[0] ?? null,
    longitude: at?.[1] ?? null,
    startDate: dates?.startISO ?? null,
    endDate: dates?.endISO ?? null,
    facts: v.facts
      .filter((f) => !COMMERCE_LABEL.test(f.fi.label))
      .map((f) => ({ label: { fi: f.fi.label, en: f.en.label }, value: { fi: f.fi.value, en: f.en.value } })),
    lineup: v.lineup ?? [],
    faq: faq.filter((f) => !TICKET_QUESTION.test(f.q.fi)),
    showsStay: v.stay ?? false,
    commerce: {
      ticketInfo: v.facts.find((f) => /^liput/i.test(f.fi.label))?.fi.value ?? null,
      ticketFaq: faq.filter((f) => TICKET_QUESTION.test(f.q.fi)),
    },
  };
}

/** The app has no bookings yet, so drop the sentence that offers them. */
const withoutBookingLine = (text: string) =>
  text.replace(/ (Lutakko\.infon kautta voi|Sauna and activity bookings can)[^.]*(?:\.info)?\.$/, '');

export function buildAppContent() {
  return {
    schemaVersion: SCHEMA_VERSION,
    groups: NAV_MENU.map((g) => ({ id: g.key, title: { fi: g.fi, en: g.en } })),
    venues: VENUES.filter((v) => !HIDDEN.has(v.slug)).map(appVenue),
    stay: {
      prices: STAY_PRICES,
      hotels: HOTELS,
      rentals: RENTALS,
    },
    faq: FAQ.fi.map((item, i) => ({
      q: { fi: item.q, en: FAQ.en[i].q },
      a: { fi: withoutBookingLine(item.a), en: withoutBookingLine(FAQ.en[i].a) },
    })),
  };
}
