import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL;
  if (
    !configuredSiteUrl ||
    (!configuredSiteUrl.startsWith('https://') && !configuredSiteUrl.startsWith('http://'))
  ) {
    return [];
  }

  const baseUrl = configuredSiteUrl.replace(/\/$/, '');
  return [{ url: baseUrl, changeFrequency: 'monthly', priority: 1 }];
}
