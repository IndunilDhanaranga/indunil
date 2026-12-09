import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL;
  const siteUrl = configuredSiteUrl && (configuredSiteUrl.startsWith('https://') || configuredSiteUrl.startsWith('http://'))
    ? configuredSiteUrl.replace(/\/$/, '')
    : undefined;

  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl } : {}),
  };
}
