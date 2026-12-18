import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { work } from '../data/work';

const pages = ['/', '/work/', '/wombat/', '/vision/', '/leadership/', '/speaking/', '/writing/', '/about/', '/cv/', '/contact/', '/credits/', '/imprint/', '/privacy/', '/de/', '/de/lebenslauf/', '/de/kontakt/'];

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => +b.data.date - +a.data.date
  );

  const urls = [
    ...pages.map(
      (path) => `  <url><loc>${site.url}${path}</loc></url>`
    ),
    ...posts.map(
      (post) =>
        `  <url><loc>${site.url}/writing/${post.id}/</loc><lastmod>${post.data.date.toISOString().slice(0, 10)}</lastmod></url>`
    ),
    ...work.map((study) => `  <url><loc>${site.url}/work/${study.slug}/</loc></url>`),
  ].join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
