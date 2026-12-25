/**
 * Sitemap: the homepage plus finished, public case studies only.
 * Drafts, sample case studies and placeholder projects are left out.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = astroSite ?? new URL(site.url);

  const caseStudies = await getCollection(
    'projects',
    ({ data }) => !data.draft && data.caseStudy !== undefined && !data.caseStudy.sample,
  );

  const urls = [
    new URL('/', base).href,
    new URL('/enquiry', base).href,
    new URL('/privacy', base).href,
    ...caseStudies.map((project) => new URL(`/work/${project.id}`, base).href),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
