import {getBlogPostBySlug} from '../data/data';

interface BlogPostPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function BlogPostPage({slug, onNavigate}: BlogPostPageProps) {
  const post = getBlogPostBySlug(slug);

  return (
    <article className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl pt-12 pb-20 md:pt-16 md:pb-24">
      <div className="max-w-prose mx-auto">
        {/* Back link */}
        <div className="mb-10">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Blog</span>
          </a>
        </div>

        {/* Article Header */}
        <header className="flex flex-col gap-gutter-md pb-10 border-b border-border">
          <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-sm text-ink-muted tabular-nums">
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{post.dateLong}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="font-display text-display-lg text-ink text-balance">
            {post.title}
          </h1>

          <p className="font-body text-body-md text-ink-muted">
            By {post.author.name}
          </p>
        </header>

        {/* Article Body */}
        <div className="pt-10 flex flex-col gap-gutter-lg font-body text-body-md text-ink-muted">
          {post.blocks.map((block, index) => {
            if (block.type === 'lead') {
              return (
                <p key={index} className="text-body-lg text-ink text-pretty">
                  {block.text}
                </p>
              );
            }
            if (block.type === 'heading') {
              return (
                <h2
                  key={index}
                  className="font-headline text-headline-lg text-ink pt-gutter-md"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'code') {
              return (
                <pre
                  key={index}
                  className="overflow-x-auto rounded-md border border-border bg-muted p-gutter-md font-mono text-label-sm text-ink"
                >
                  <code>{block.text}</code>
                </pre>
              );
            }
            if (block.type === 'takeaway') {
              return (
                <aside
                  key={index}
                  className="rounded-md border border-border bg-card p-gutter-lg"
                >
                  <p className="font-title text-title-md text-ink mb-gutter-xs">
                    {block.title ?? 'Key takeaway'}
                  </p>
                  <p className="font-body text-body-sm text-ink-muted text-pretty">
                    {block.text}
                  </p>
                </aside>
              );
            }
            return (
              <p key={index} className="text-pretty">
                {block.text}
              </p>
            );
          })}
        </div>

        {/* Post Footer Navigation */}
        <nav
          aria-label="Article navigation"
          className="mt-16 pt-gutter-lg border-t border-border flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span>All articles</span>
          </a>

          <a
            href={`/blog/${post.nextSlug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/blog/${post.nextSlug}`);
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-primary transition-colors duration-state-change ease-state-change hover:underline whitespace-nowrap shrink-0"
          >
            <span>Next: {post.nextTitle}</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </nav>
      </div>
    </article>
  );
}
