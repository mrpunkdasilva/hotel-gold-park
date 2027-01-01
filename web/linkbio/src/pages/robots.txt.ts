import type { APIRoute } from 'astro';
import { siteConfig } from '../config/site.config';

export const GET: APIRoute = () => {
  const sitemapUrl = new URL('/sitemap.xml', siteConfig.seo.domain).toString();
  const body = siteConfig.seo.indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`
    : 'User-agent: *\nDisallow: /\n';

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
