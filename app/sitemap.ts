import type { MetadataRoute } from 'next';
import { VENUES } from '@/data/venues';
import { OFFICES_CHECKED } from '@/data/offices';
import { SITE_URL } from '@/lib/jsonld';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const root: MetadataRoute.Sitemap[number] = {
    url: `${SITE_URL}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 1.0,
  };

  const venues: MetadataRoute.Sitemap = VENUES.map((v) => ({
    url: `${SITE_URL}/venues/${v.slug}/`,
    lastModified: now,
    changeFrequency: v.kind === 'event' ? 'weekly' : 'monthly',
    priority: v.kind === 'event' ? 0.9 : 0.8,
  }));

  const info: MetadataRoute.Sitemap = ['tuki', 'tietosuoja'].map((path) => ({
    url: `${SITE_URL}/${path}/`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.3,
  }));

  const offices: MetadataRoute.Sitemap[number] = {
    url: `${SITE_URL}/toimitilat/`,
    lastModified: OFFICES_CHECKED,
    changeFrequency: 'weekly',
    priority: 0.8,
  };

  return [root, offices, ...venues, ...info];
}
