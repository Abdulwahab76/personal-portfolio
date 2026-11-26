import {ImageWithFallback} from '../components/ImageWithFallback';
import {getProjectBySlug} from '../data/data';

interface ProjectPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ProjectPage({slug, onNavigate}: ProjectPageProps) {
  const project = getProjectBySlug(slug);

  return (
    <article className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl pt-12 pb-20 md:pt-16 md:pb-24">
      <div className="max-w-prose mx-auto">
        <div className="mb-10">
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Projects</span>
          </a>
        </div>

        <section className="flex flex-col gap-gutter-md pb-10 border-b border-border">
          <div className="overflow-hidden rounded-md border border-border bg-muted aspect-video">
            <ImageWithFallback
              src={project.imageUrl}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md font-label text-label-sm text-ink-muted tabular-nums">
            <span>{project.yearRole}</span>
            <span aria-hidden="true">·</span>
            <span>{project.tags.join(' · ')}</span>
          </div>

          <h1 className="font-display text-display-lg text-ink text-balance">
            {project.title}
          </h1>

          <p className="font-body text-body-lg text-ink-muted text-pretty">
            {project.shortDescription}
          </p>
        </section>
        {/* Project Body */}
        <section className="pt-10 flex flex-col gap-gutter-lg font-body text-body-md text-ink-muted">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-ink mb-gutter-xs">
                Problem
              </h3>
              <p className="text-pretty">{project.problem}</p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-ink mb-gutter-xs">
                Approach
              </h3>
              <p className="text-pretty">{project.approach}</p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-ink mb-gutter-xs">
                Outcome
              </h3>
              <p className="text-pretty">{project.outcome}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-0.5 rounded-sm bg-muted border border-border font-label text-label-sm text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
        {/* Project Footer Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-16 pt-gutter-lg border-t border-border flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span>All projects</span>
          </a>

          {project.externalDemoUrl ? (
            <a
              href={project.externalDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-primary transition-colors duration-state-change ease-state-change hover:underline whitespace-nowrap shrink-0"
            >
              <span>Live Demo</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          ) : (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0 cursor-not-allowed"
              disabled
            >
              <span>Live Demo</span>
            </button>
          )}

          <a
            href={`https://github.com/${project.repoName}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
          >
            <span>GitHub</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_outward
            </span>
          </a>
        </nav>
      </div>
    </article>
  );
}
