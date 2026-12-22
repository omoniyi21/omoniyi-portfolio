import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { pageMetadata, unlistedPages, getPageMetadata, metadataTags, faviconFor } from '../src/data/pageMetadata.js';
import { insertStaticContent } from './static-content.mjs';
import { renderRoute } from '../dist-ssr/entry-server.js';

const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const template = (await readFile('dist/index.html', 'utf8'))
  .replace(/<title>[\s\S]*?<\/title>/g, '')
  .replace(/<meta\s+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>/g, '')
  .replace(/<link\s+rel="canonical"[^>]*>/g, '');
const prerenderRoutes = [...Object.keys(pageMetadata), ...Object.keys(unlistedPages), '/uikits'];
for (const route of prerenderRoutes) {
  const metadata = getPageMetadata(route);
  await access(`dist${metadata.image}`);
  const head = `<title>${escape(metadata.title)}</title>\n<link rel="canonical" href="${escape(metadata.canonical)}" />\n` + metadataTags(metadata).map(([attribute, key, content]) => `<meta ${attribute}="${key}" content="${escape(content)}" />`).join('\n');
  const preload = route === '/work' ? '<link rel="preload" as="image" href="/case-studies/house-votes-by-meeting.webp" fetchpriority="high" />' : '';
  const directory = `dist${route === '/' ? '' : route}`;
  await mkdir(directory, { recursive: true });
  const html = template.replaceAll('/favicons/portfolio.svg', faviconFor(route)).replaceAll('/favicons/portfolio-apple.png', faviconFor(route).replace('.svg', '-apple.png'));
  const page = html.replace('</head>', () => `${head}\n${preload}\n</head>`);
  // Unlisted pages keep an empty shell: their content is shared by link only.
  await writeFile(`${directory}/index.html`, route in unlistedPages ? page : insertStaticContent(page, await renderRoute(route === '/uikits' ? '/uikit' : route)));
}
// Unknown URLs get their own page, so a wrong link never carries the homepage's text.
const notFound = getPageMetadata('/404');
await writeFile('dist/404.html', insertStaticContent(template.replace('</head>', () => `<title>${escape(notFound.title)}</title>\n<meta name="description" content="${escape(notFound.description)}" />\n<meta name="robots" content="noindex" />\n</head>`), await renderRoute('/404')));
console.log(`Generated metadata for ${prerenderRoutes.length} routes.`);

// Sitemap: one <url> per canonical route, reusing the same metadata used
// for prerendering so it can never drift out of sync with the real routes.
const sitemapRoutes = Object.keys(pageMetadata);
const sitemapUrls = sitemapRoutes.map(route => getPageMetadata(route).canonical);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile('dist/sitemap.xml', sitemap);
console.log(`Generated sitemap.xml with ${sitemapUrls.length} URLs.`);
// Exact rewrites precede Netlify's SPA fallback, including links without a trailing slash.
await writeFile('dist/_redirects', prerenderRoutes.filter(route => route !== '/').map(route => `${route} ${route}/index.html 200`).join('\n') + '\n' + await readFile('public/_redirects', 'utf8'));
