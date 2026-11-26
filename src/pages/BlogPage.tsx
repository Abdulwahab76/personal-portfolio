import {useState} from 'react';
import {BLOG_CONTENT, getBlogCategories, getBlogPosts} from '../data/data';

interface BlogPageProps {
  onNavigate: (path: string) => void;
}

export function BlogPage({onNavigate}: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = getBlogCategories();
  const posts = getBlogPosts(selectedCategory);

  return (
    <>
      {/* Page Header */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl pt-16 pb-12 md:pt-20 md:pb-16 border-b border-border">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg text-ink text-balance">
            {BLOG_CONTENT.pageTitle}
          </h1>
          <p className="font-body text-body-lg text-ink-muted max-w-prose text-pretty">
            {BLOG_CONTENT.pageLead}
          </p>

          {/* Interactive Category Filter (CMS-ready) */}
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded border font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-card text-ink-muted border-border hover:text-ink hover:border-outline'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Index */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-8 md:py-12">
        <div className="divide-y divide-border">
          {posts.map((post) => (
            <article
              key={post.id}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-baseline"
            >
              <div className="md:col-span-3 flex flex-wrap md:flex-col gap-gutter-xs">
                <time
                  dateTime={post.publishedAt}
                  className="font-label text-label-sm text-ink-muted tabular-nums"
                >
                  {post.dateShort}
                </time>
                <span className="font-label text-label-sm text-ink-muted tabular-nums">
                  {post.readTime} · {post.category}
                </span>
              </div>

              <div className="md:col-span-9 flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-ink">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="transition-colors duration-state-change ease-state-change hover:text-primary"
                  >
                    {post.title}
                  </a>
                </h2>
                <p className="font-body text-body-md text-ink-muted max-w-prose text-pretty">
                  {post.excerpt}
                </p>
                <div className="pt-gutter-xs">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-primary transition-colors duration-state-change ease-state-change hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Read article</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
