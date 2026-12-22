/**
 * Vacant business premises in Lutakko, shown on /toimitilat/ and on the Innova
 * pages. Website only: the iOS app does not read this file.
 *
 * Only plain facts (size, floor, status) and a link to the owner's listing.
 * Do not copy listing texts, photos or floor plans without the owner's
 * permission, and do not fetch the listings automatically.
 *
 * Source: the "Kiinteistön vapaat toimitilat" list on each building's page at
 * kielotoimitilat.fi. To update, check every building, edit `units`, and set
 * OFFICES_CHECKED to the day you checked.
 */
import type { Lang } from './content';

type Text = Record<Lang, string>;

/** ISO date. After OFFICES_MAX_AGE_DAYS the units are hidden, the links stay. */
export const OFFICES_CHECKED = '2026-12-22';
export const OFFICES_MAX_AGE_DAYS = 45;

export type OfficeStatus = 'now' | 'soon';

export interface OfficeUnit {
  id: string;
  type: 'office' | 'care';
  size: number;
  floor: number;
  status: OfficeStatus;
  url: string;
}

export interface OfficeBuilding {
  /** Page under /venues/. */
  slug: string;
  name: string;
  address: string;
  owner: string;
  /** The owner's page for the building, with the current vacancies. */
  url: string;
  image: string;
  facts: Text;
  units: OfficeUnit[];
}

const unit = (
  building: string,
  id: string,
  size: number,
  floor: number,
  status: OfficeStatus,
  type: OfficeUnit['type'] = 'office',
): OfficeUnit => ({
  id,
  type,
  size,
  floor,
  status,
  url: `https://www.kielotoimitilat.fi/tila/jyvaskyla/${building}/${id}/`,
});

export const OFFICE_BUILDINGS: OfficeBuilding[] = [
  {
    slug: 'innova-1',
    name: 'Innova 1',
    address: 'Piippukatu 11',
    owner: 'Kielo Toimitilat',
    url: 'https://www.kielotoimitilat.fi/property/piippukatu-11/',
    image: '/images/featured/business-majoitus/innova-1.jpg',
    facts: {
      fi: 'Lounasravintola talossa, juna-asema 400 m',
      en: 'Lunch restaurant in the building, railway station 400 m',
    },
    units: [
      unit('innova-1', '301023111', 36, 5, 'soon'),
      unit('innova-1', '301023215', 70, 10, 'now'),
      unit('innova-1', '301023216', 82, 13, 'now'),
      unit('innova-1', '301023591', 123, 7, 'now'),
    ],
  },
  {
    slug: 'innova-2',
    name: 'Innova 2',
    address: 'Lutakonaukio 7',
    owner: 'Kielo Toimitilat',
    url: 'https://www.kielotoimitilat.fi/property/lutakonaukio-7/',
    image: '/images/featured/business-majoitus/innova-2.jpg',
    facts: {
      fi: 'Kuntosali talossa, juna-asema 550 m',
      en: 'Gym in the building, railway station 550 m',
    },
    units: [
      unit('innova-2', '301023716', 35.5, 4, 'now'),
      unit('innova-2', '301023213', 166, 6, 'now'),
    ],
  },
  {
    slug: 'innova-4',
    name: 'Innova 4',
    address: 'Lutakonaukio 1',
    owner: 'Kielo Toimitilat',
    url: 'https://www.kielotoimitilat.fi/property/lutakonaukio-1/',
    image: '/images/featured/business-majoitus/innova-4.jpg',
    facts: {
      fi: 'Ruokakauppa ja kuntosali talossa, juna-asema 750 m',
      en: 'Grocery store and gym in the building, railway station 750 m',
    },
    units: [
      unit('innova-4', '301023209', 32.5, 2, 'now'),
      unit('innova-4', '301023211', 79, 5, 'soon'),
      unit('innova-4', '301023470', 358, 6, 'soon', 'care'),
    ],
  },
];

export const getOfficeBuilding = (slug: string) => OFFICE_BUILDINGS.find((b) => b.slug === slug);
