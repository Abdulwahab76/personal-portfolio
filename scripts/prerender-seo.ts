import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {BLOG_POSTS, PROJECTS, SITE_INFO} from '../src/data/data.ts';
import {getCanonicalUrl, resolveRouteSeo} from '../src/utils/seo.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const routes = [
  '/',
  '/about',
  '/projects',
  '/blog',
  '/contact',
  ...PROJECTS.map((project) => `/projects/${project.id}`),
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
];

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function setMeta(
  html: string,
  attribute: 'name' | 'property',
  key: string,
  content: string
): string {
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${escapeRegExp(key)}"\\s+content="[^"]*"\\s*\\/?>`,
    'i'
  );
  return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function renderRouteHtml(route: string): string {
  const seo = resolveRouteSeo(route);
  const canonicalUrl = getCanonicalUrl(seo.path);
  const imageUrl = new URL(
    seo.ogImage || SITE_INFO.seo.defaultImage,
    `${SITE_INFO.website.replace(/\/+$/, '')}/`
  ).toString();
  const keywords = (seo.keywords?.length ? seo.keywords : SITE_INFO.seo.keywords).join(', ');

  let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
  html = setMeta(html, 'name', 'description', seo.description);
  html = setMeta(html, 'name', 'author', seo.authorName || SITE_INFO.name);
  html = setMeta(html, 'name', 'keywords', keywords);
  html = setMeta(html, 'name', 'robots', seo.robots || 'index, follow');
  html = setMeta(html, 'property', 'og:site_name', SITE_INFO.seo.siteName);
  html = setMeta(html, 'property', 'og:locale', SITE_INFO.seo.locale);
  html = setMeta(html, 'property', 'og:type', seo.type || 'website');
  html = setMeta(html, 'property', 'og:title', seo.title);
  html = setMeta(html, 'property', 'og:description', seo.description);
  html = setMeta(html, 'property', 'og:url', canonicalUrl);
  html = setMeta(html, 'property', 'og:image', imageUrl);
  html = setMeta(html, 'property', 'og:image:alt', seo.title);
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = setMeta(html, 'name', 'twitter:title', seo.title);
  html = setMeta(html, 'name', 'twitter:description', seo.description);
  html = setMeta(html, 'name', 'twitter:image', imageUrl);

  const articleMeta: Record<string, string> = {};
  if (seo.type === 'article' && seo.publishedAt) {
    articleMeta['article:published_time'] = seo.publishedAt;
    articleMeta['article:modified_time'] = seo.updatedAt || seo.publishedAt;
    if (seo.articleSection) articleMeta['article:section'] = seo.articleSection;
    articleMeta['article:author'] = seo.authorName || SITE_INFO.name;
  }
  for (const key of [
    'article:published_time',
    'article:modified_time',
    'article:section',
    'article:author',
  ]) {
    const pattern = new RegExp(
      `<meta\\s+property="${escapeRegExp(key)}"\\s+content="[^"]*"\\s*\\/?>`,
      'i'
    );
    html = articleMeta[key]
      ? setMeta(html, 'property', key, articleMeta[key])
      : html.replace(pattern, '');
  }

  const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;
  const canonicalPattern = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i;
  html = canonicalPattern.test(html)
    ? html.replace(canonicalPattern, () => canonicalTag)
    : html.replace('</head>', `    ${canonicalTag}\n  </head>`);

  if (seo.jsonLd) {
    const jsonLd = JSON.stringify(seo.jsonLd).replaceAll('<', '\\u003c');
    const script = `<script id="seo-jsonld" type="application/ld+json">${jsonLd}</script>`;
    const scriptPattern =
      /<script\s+id="seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i;
    html = scriptPattern.test(html)
      ? html.replace(scriptPattern, () => script)
      : html.replace('</head>', `    ${script}\n  </head>`);
  }

  return html;
}

for (const route of routes) {
  const html = renderRouteHtml(route);
  const routeDirectory = route === '/' ? dist : path.join(dist, route.slice(1));
  await mkdir(routeDirectory, {recursive: true});
  await writeFile(path.join(routeDirectory, 'index.html'), html);
}

console.log(`Prerendered SEO metadata for ${routes.length} routes.`);
