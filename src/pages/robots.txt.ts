import type { APIRoute } from 'astro';
import site from '../config/site.config';

/** robots.txt follows the allowIndexing switch in site.config.ts. */
export const GET: APIRoute = () => {
  const body = site.allowIndexing
    ? `User-agent: *\nAllow: /\nDisallow: /thank-you/\nDisallow: /es/gracias/\nDisallow: /booking-confirmed/\nDisallow: /es/cita-confirmada/\n\nSitemap: ${site.siteUrl}/sitemap-index.xml\n`
    : `# Demo or staging site: indexing disabled in site.config.ts\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
