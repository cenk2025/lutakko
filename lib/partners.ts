/** Main partners shown in the strip under the hero. Paid visibility: the strip is always labelled. */
export interface Partner {
  name: string;
  /** Logo in public/images/partners/, used only with the company's permission. */
  logo: string;
  /** Opens when the logo is clicked. */
  url?: string;
  /** Logo height as a share of the row height, so that different shapes look equally large. */
  scale?: number;
}

/** At most four. While this is empty the strip is hidden. */
export const PARTNERS: Partner[] = [];

/** Made-up logos for sales meetings, shown only at lutakko.info/?sponsoridemo */
export const DEMO_PARTNERS: Partner[] = [
  { name: 'Sponsor 1', logo: '/images/partners/demo-1.svg', scale: 1 },
  { name: 'Sponsor 2', logo: '/images/partners/demo-2.svg', scale: 0.78 },
  { name: 'Sponsor 3', logo: '/images/partners/demo-3.svg', scale: 1.15 },
  { name: 'Sponsor 4', logo: '/images/partners/demo-4.svg', scale: 0.68 },
];
