import { MetadataRoute } from 'next';
import { countries } from '@/lib/countries';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://avivaconsultants.com';
  const now  = new Date();

  const static_pages: MetadataRoute.Sitemap = [
    { url: base,                          lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/study-abroad`,        lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${base}/business-investment`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/immigration`,         lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/about`,               lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/stories`,             lastModified: now, changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${base}/contact`,             lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];

  const country_pages: MetadataRoute.Sitemap = countries.map((c) => ({
    url:             `${base}/study-abroad/${c.slug}`,
    lastModified:    now,
    changeFrequency: 'monthly',
    priority:        0.7,
  }));

  return [...static_pages, ...country_pages];
}
