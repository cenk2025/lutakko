/**
 * Places to stay for event visitors, shown on event pages with `stay: true`.
 *
 * Price sources (checked 19 Dec 2026), refresh once a year:
 * - Hotels: Statistics Finland, table 11lm, Jyväskylä, July, "Huoneen keskihinta"
 *   https://pxdata.stat.fi/PXWeb/pxweb/fi/StatFin/StatFin__matk/11lm.px
 * - Rentals: AirROI, Jyväskylä Airbnb data, July 2026 nightly rate
 *   https://airroi.com/airbnb-data/finland/mainland-finland/jyväskylä
 * No per-hotel prices on purpose: they change daily and go stale.
 */
import type { Lang } from './content';

type Text = Record<Lang, string>;

export const STAY_PRICES: { value: string; label: Text; note: Text }[] = [
  {
    value: '139 €',
    label: { fi: 'Hotellihuone / yö', en: 'Hotel room / night' },
    note: {
      fi: 'Jyväskylän hotellien keskihinta heinäkuussa 2026 (Tilastokeskus, ennakkotieto).',
      en: 'Average for Jyväskylä hotels in July 2026 (Statistics Finland, preliminary).',
    },
  },
  {
    value: '142 €',
    label: { fi: 'Airbnb / yö', en: 'Airbnb / night' },
    note: {
      fi: 'Jyväskylän Airbnb-kohteiden keskihinta heinäkuussa 2026 (AirROI), koko asunto tai huone.',
      en: 'Average for Jyväskylä Airbnb listings in July 2026 (AirROI), whole homes and rooms.',
    },
  },
];

export const HOTELS: { name: string; address: string; note: Text; url: string }[] = [
  {
    name: 'Solo Sokos Hotel Paviljonki',
    address: 'Lutakonaukio 10',
    note: { fi: 'Lutakossa, festivaalialueen vieressä', en: 'In Lutakko, next to the festival area' },
    url: 'https://www.sokoshotels.fi/hotellit/jyvaskyla/solo-sokos-hotel-paviljonki',
  },
  {
    name: 'Original Sokos Hotel Alexandra',
    address: 'Hannikaisenkatu 35',
    note: { fi: 'Matkakeskusta vastapäätä', en: 'Opposite the travel centre' },
    url: 'https://www.sokoshotels.fi/hotellit/jyvaskyla/original-sokos-hotel-alexandra',
  },
  {
    name: 'Scandic Jyväskylä City',
    address: 'Väinönkatu 3',
    note: { fi: 'Keskustassa, rautatieaseman lähellä', en: 'City centre, near the railway station' },
    url: 'https://www.scandichotels.com/fi/hotellit/scandic-jyvaskyla-city',
  },
  {
    name: 'Scandic Jyväskylä Station',
    address: 'Vapaudenkatu 73',
    note: { fi: 'Keskustassa, rautatieaseman lähellä', en: 'City centre, near the railway station' },
    url: 'https://www.scandichotels.com/fi/hotellit/scandic-jyvaskyla-station',
  },
  {
    name: 'Hotel Verso',
    address: 'Kauppakatu 35',
    note: { fi: 'Keskustassa, oma pysäköintihalli', en: 'City centre, own parking garage' },
    url: 'https://hotelliverso.fi/',
  },
  {
    name: 'Hotelli Yöpuu',
    address: 'Yliopistonkatu 23',
    note: { fi: 'Keskustan boutique-hotelli, 26 huonetta', en: 'Boutique hotel in the centre, 26 rooms' },
    url: 'https://www.hotelliyopuu.fi/',
  },
  {
    name: 'GreenStar Hotel',
    address: 'Heikinkatu 3',
    note: { fi: 'Edullisempi, enintään 3 hengen huoneet', en: 'Budget-friendly, rooms for up to 3' },
    url: 'https://www.greenstar.fi/hotellit/jyvaskyla/',
  },
  {
    name: 'Hotelli Alba',
    address: 'Ahlmaninkatu 4',
    note: { fi: 'Jyväsjärven rannalla, yliopiston kampuksella', en: 'By Lake Jyväsjärvi, on the university campus' },
    url: 'https://www.hotellialba.fi/',
  },
];

export const RENTALS: { name: string; note: Text; url: string }[] = [
  {
    name: 'Airbnb',
    note: { fi: 'Asunnot ja huoneet Jyväskylässä', en: 'Homes and rooms in Jyväskylä' },
    url: 'https://www.airbnb.fi/jyvaskyla-finland/stays',
  },
  {
    name: 'Booking.com',
    note: { fi: 'Hotellit, huoneistot ja hostellit', en: 'Hotels, apartments and hostels' },
    url: 'https://www.booking.com/city/fi/jyvaskyla.fi.html',
  },
];
