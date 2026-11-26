import {ImageWithFallback} from '../components/ImageWithFallback';
import {PROJECTS_CONTENT, getAllProjects, type ProjectItem} from '../data/data';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

export function ProjectsPage({onNavigate}: ProjectsPageProps) {
  const projects = getAllProjects();

  return (
    <>
      {/* Page Header */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl pt-16 pb-12 md:pt-20 md:pb-16 border-b border-border">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg text-ink text-balance">
            {PROJECTS_CONTENT.pageTitle}
          </h1>
          <p className="font-body text-body-lg text-ink-muted max-w-prose text-pretty">
            {PROJECTS_CONTENT.pageLead}
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl divide-y divide-border">
        {projects.map((project) => (
          <article
            key={project.id}
            className="py-[var(--theme-section-y)] grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start"
          >
            <div className="md:col-span-5 overflow-hidden rounded-md border border-border bg-muted">
              <ImageWithFallback
                src={project.imageUrl}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                className="w-full aspect-video object-cover"
              />
            </div>

            <div className="md:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h2 className="font-headline text-headline-lg text-ink">
                  {project.title}
                </h2>
                <span className="font-label text-label-sm text-ink-muted tabular-nums">
                  {project.yearRole}
                </span>
              </div>

              <p className="font-body text-body-md text-ink-muted text-pretty">
                <strong className="text-ink font-semibold">Problem:</strong>{' '}
                {project.problem}
              </p>
              <p className="font-body text-body-md text-ink-muted text-pretty">
                <strong className="text-ink font-semibold">Approach:</strong>{' '}
                {project.approach}
              </p>
              <p className="font-body text-body-sm text-ink-muted">
                <strong className="text-ink font-semibold">Outcome:</strong>{' '}
                {project.outcome}
              </p>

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

              <div className="flex items-center gap-gutter-lg pt-gutter-xs">
                <a
                  href={`/projects/${project.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects/${project.id}`);
                  }}
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-primary transition-colors duration-state-change ease-state-change hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Project</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
                <a
                  href={project.externalDemoUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-ink transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Live Demo</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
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
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
