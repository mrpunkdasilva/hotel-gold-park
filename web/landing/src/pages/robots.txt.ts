import type { APIRoute } from 'astro';

const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://hotelgoldpark.com.br';

export const GET: APIRoute = () => {
  const body = `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
};
