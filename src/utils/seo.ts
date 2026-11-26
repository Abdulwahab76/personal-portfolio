import {
  BLOG_POSTS,
  PROJECTS,
  ROUTE_SEO,
  SECTION_SEO,
  SITE_INFO,
  type BlogPost,
} from '../data/data';

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  keywords?: string[];
  ogImage?: string;
  robots?: string;
  publishedAt?: string;
  updatedAt?: string;
  articleSection?: string;
  authorName?: string;
  jsonLd?: Record<string, unknown>;
}

export type SeoOverrides = Partial<Omit<SeoConfig, 'path'>>;

const SITE_URL = SITE_INFO.website.replace(/\/+$/, '');

function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function getCanonicalUrl(path: string): string {
  const normalizedPath =
    path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  return absoluteUrl(normalizedPath);
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (el) {
    el.remove();
  }
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLd(schema: Record<string, unknown>) {
  let script = document.head.querySelector<HTMLScriptElement>('script#seo-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'seo-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

export function buildBlogPostSchema(post: BlogPost, canonicalUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seo.metaDescription || post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    articleSection: post.category,
    timeRequired: `PT${post.readTimeMinutes}M`,
    image: absoluteUrl(post.seo.ogImage || SITE_INFO.seo.defaultImage),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Person',
      name: post.author.name,
      url: getCanonicalUrl('/'),
    },
    publisher: {
      '@type': 'Person',
      name: SITE_INFO.name,
      url: getCanonicalUrl('/'),
    },
  };
}

export function resolveRouteSeo(
  currentPath: string,
  sectionHash?: string,
  overrides?: SeoOverrides
): SeoConfig {
  const normalizedPath = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');
  const canonicalUrl = getCanonicalUrl(normalizedPath);

  let base: SeoConfig;

  if (normalizedPath === '/projects') {
    const meta = ROUTE_SEO['/projects'];
    base = {
      title: meta.title,
      description: meta.description,
      path: '/projects',
      type: meta.type,
      keywords: meta.keywords,
      ogImage: meta.ogImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url: canonicalUrl,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: PROJECTS.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: project.title,
            description: project.shortDescription,
            url: getCanonicalUrl(`/projects/${project.id}`),
          })),
        },
      },
    };
  } else if (normalizedPath === '/about') {
    const meta = ROUTE_SEO['/about'];
    base = {
      title: meta.title,
      description: meta.description,
      path: '/about',
      type: meta.type,
      keywords: meta.keywords,
      ogImage: meta.ogImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: canonicalUrl,
        mainEntity: {
          '@type': 'Person',
          name: SITE_INFO.name,
          jobTitle: SITE_INFO.role,
          email: `mailto:${SITE_INFO.email}`,
          image: absoluteUrl(SITE_INFO.portraitUrl),
          sameAs: [SITE_INFO.social.githubUrl, SITE_INFO.social.linkedinUrl],
        },
      },
    };
  } else if (normalizedPath === '/blog') {
    const meta = ROUTE_SEO['/blog'];
    base = {
      title: meta.title,
      description: meta.description,
      path: '/blog',
      type: meta.type,
      keywords: meta.keywords,
      ogImage: meta.ogImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: `${SITE_INFO.name} Blog`,
        description: meta.description,
        url: canonicalUrl,
        blogPost: BLOG_POSTS.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          datePublished: post.publishedAt,
          url: getCanonicalUrl(`/blog/${post.slug}`),
        })),
      },
    };
  } else if (normalizedPath.startsWith('/projects/')) {
    const slug = normalizedPath.slice('/projects/'.length);
    const project = PROJECTS.find((p) => p.id === slug) ?? PROJECTS[0];
    base = {
      title: `${project.title} Case Study | ${SITE_INFO.name}`,
      description: project.shortDescription,
      path: `/projects/${project.id}`,
      type: 'website',
      keywords: [...project.tags, SITE_INFO.name, 'Project', 'Web Development'],
      ogImage: project.imageUrl || SITE_INFO.seo.defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: project.title,
        description: project.shortDescription,
        url: canonicalUrl,
        mainEntity: {
          '@type': 'CreativeWork',
          name: project.title,
          url: canonicalUrl,
          image: absoluteUrl(project.imageUrl || SITE_INFO.seo.defaultImage),
          creator: {
            '@type': 'Person',
            name: SITE_INFO.name,
            url: getCanonicalUrl('/'),
          },
          ...(project.externalDemoUrl ? {sameAs: project.externalDemoUrl} : {}),
        },
      },
    };
  } else if (normalizedPath.startsWith('/blog/')) {
    const slug = normalizedPath.slice('/blog/'.length);
    const post = BLOG_POSTS.find((p) => p.slug === slug) ?? BLOG_POSTS[0];
    base = {
      title: post.seo.metaTitle || `${post.title} ${SITE_INFO.name}`,
      description: post.seo.metaDescription || post.excerpt,
      path: `/blog/${post.slug}`,
      type: 'article',
      keywords: [post.category, SITE_INFO.name, 'Frontend Development'],
      ogImage: post.seo.ogImage || SITE_INFO.seo.defaultImage,
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt || post.publishedAt,
      articleSection: post.category,
      authorName: post.author.name,
      jsonLd: buildBlogPostSchema(post, canonicalUrl),
    };
  } else if (normalizedPath === '/contact') {
    const meta = ROUTE_SEO['/contact'];
    base = {
      title: meta.title,
      description: meta.description,
      path: '/contact',
      type: meta.type,
      keywords: meta.keywords,
      ogImage: meta.ogImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: meta.title,
        description: meta.description,
        url: canonicalUrl,
      },
    };
  } else {
    const meta = ROUTE_SEO['/'];
    const cleanHash = sectionHash ? sectionHash.replace(/^#/, '') : '';
    const sectionMeta = cleanHash ? SECTION_SEO[cleanHash] : undefined;

    base = {
      title: sectionMeta?.title ?? meta.title,
      description: sectionMeta?.description ?? meta.description,
      path: '/',
      type: meta.type,
      keywords: meta.keywords,
      ogImage: meta.ogImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': `${canonicalUrl}#person`,
            name: SITE_INFO.name,
            jobTitle: SITE_INFO.role,
            url: canonicalUrl,
            email: `mailto:${SITE_INFO.email}`,
            image: absoluteUrl(SITE_INFO.portraitUrl),
            sameAs: [SITE_INFO.social.githubUrl, SITE_INFO.social.linkedinUrl],
          },
          {
            '@type': 'WebSite',
            '@id': `${canonicalUrl}#website`,
            name: SITE_INFO.seo.siteName,
            url: canonicalUrl,
            publisher: {'@id': `${canonicalUrl}#person`},
          },
        ],
      },
    };
  }

  return {
    ...base,
    ...overrides,
    path: base.path,
  };
}

/**
 * Framework-agnostic utility that updates document.title, standard meta tags,
 * canonical URL, OpenGraph, Twitter cards, and Schema.org JSON-LD.
 */
export function updateDocumentSeo(
  currentPath: string,
  sectionHash?: string,
  overrides?: SeoOverrides
): SeoConfig {
  const seo = resolveRouteSeo(currentPath, sectionHash, overrides);
  const canonicalUrl = getCanonicalUrl(seo.path);
  const ogImage = absoluteUrl(seo.ogImage || SITE_INFO.seo.defaultImage);
  const keywords = (seo.keywords && seo.keywords.length > 0
    ? seo.keywords
    : SITE_INFO.seo.keywords
  ).join(', ');

  document.title = seo.title;

  // Standard Meta
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'author', seo.authorName || SITE_INFO.name);
  upsertMeta('name', 'keywords', keywords);
  upsertMeta('name', 'robots', seo.robots || 'index, follow');

  // OpenGraph
  upsertMeta('property', 'og:site_name', SITE_INFO.seo.siteName);
  upsertMeta('property', 'og:locale', SITE_INFO.seo.locale);
  upsertMeta('property', 'og:type', seo.type ?? 'website');
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', ogImage);
  upsertMeta('property', 'og:image:alt', seo.title);

  // Article-specific OpenGraph tags
  if (seo.type === 'article' && seo.publishedAt) {
    upsertMeta('property', 'article:published_time', seo.publishedAt);
    upsertMeta('property', 'article:modified_time', seo.updatedAt || seo.publishedAt);
    if (seo.articleSection) {
      upsertMeta('property', 'article:section', seo.articleSection);
    }
    upsertMeta('property', 'article:author', seo.authorName || SITE_INFO.name);
  } else {
    removeMeta('property', 'article:published_time');
    removeMeta('property', 'article:modified_time');
    removeMeta('property', 'article:section');
    removeMeta('property', 'article:author');
  }

  // Twitter / X Card
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', ogImage);

  // Canonical Link
  upsertCanonical(canonicalUrl);

  // Schema.org JSON-LD
  if (seo.jsonLd) {
    upsertJsonLd(seo.jsonLd);
  }

  return seo;
}

/** Backwards-compatible alias */
export const applyRouteSeo = updateDocumentSeo;
