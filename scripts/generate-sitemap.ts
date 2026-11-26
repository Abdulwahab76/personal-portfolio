import {writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {BLOG_POSTS, PROJECTS} from '../src/data/data.ts';
import {getCanonicalUrl} from '../src/utils/seo.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

interface SitemapPage {
  path: string;
  changefreq: string;
  priority: string;
  lastmod?: string;
}

const pages: SitemapPage[] = [
  {path: '/', changefreq: 'monthly', priority: '1.0'},
  {path: '/about', changefreq: 'yearly', priority: '0.7'},
  {path: '/projects', changefreq: 'monthly', priority: '0.9'},
  {path: '/blog', changefreq: 'weekly', priority: '0.9'},
  {path: '/contact', changefreq: 'yearly', priority: '0.6'},
  ...PROJECTS.map((project) => ({
    path: `/projects/${project.id}`,
    changefreq: 'monthly',
    priority: '0.8',
  })),
  ...BLOG_POSTS.map((post) => ({
    path: `/blog/${post.slug}`,
    changefreq: 'yearly',
    priority: '0.8',
    lastmod: post.updatedAt || post.publishedAt,
  })),
];

const escapeXml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const entries = pages
  .map(({path: pagePath, changefreq, priority, lastmod}) => {
    const url = escapeXml(getCanonicalUrl(pagePath));
    const lastModified = lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : '';
    return `  <url>\n    <loc>${url}</loc>${lastModified}\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

await writeFile(path.join(root, 'public/sitemap.xml'), sitemap);
console.log(`Generated sitemap with ${pages.length} canonical URLs.`);
