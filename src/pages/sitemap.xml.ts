import type { APIRoute } from 'astro';
import { site, sitemapRoutes } from '../data/site';
import { frontmatter as gamePolicy } from '../content/simplyloop-privacy.md';

/**
 * Static XML sitemap: routes in sitemapRoutes (src/data/site.ts), plus the
 * SimplyLoop privacy policy once its Markdown status is "final".
 */
export const GET: APIRoute = () => {
  const routes = gamePolicy.status === 'final' ? [...sitemapRoutes, '/games/simplyloop/privacy/'] : sitemapRoutes;
  const urls = routes
    .map((path) => `  <url><loc>${new URL(path, site.origin).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
