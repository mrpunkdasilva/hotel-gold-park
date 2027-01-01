import type { APIRoute } from 'astro';

const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://hotelgoldpark.com.br';

export const GET: APIRoute = () => {
  const routes = ['/', '/corporativo', '/avaliar', '/privacidade'];
  const urls = routes
    .map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
