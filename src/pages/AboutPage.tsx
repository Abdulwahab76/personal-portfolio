import {ImageWithFallback} from '../components/ImageWithFallback';
import {
  ABOUT_CONTENT,
  EDUCATION,
  EXPERIENCES,
  SITE_INFO,
  WORKING_PRINCIPLES,
} from '../data/data';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl pt-16 pb-12 md:pt-20 md:pb-16 border-b border-border">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg text-ink text-balance">
            {ABOUT_CONTENT.pageTitle}
          </h1>
          <p className="font-body text-body-lg text-ink-muted max-w-prose text-pretty">
            {ABOUT_CONTENT.pageLead}
          </p>
        </div>
      </section>

      {/* Portrait & Narrative */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)] border-b border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-4">
            <div className="overflow-hidden rounded-md border border-border bg-muted max-w-xs">
              <ImageWithFallback
                src={SITE_INFO.portraitUrl}
                alt={SITE_INFO.portraitAlt}
                fallbackTitle={SITE_INFO.name}
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-8 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-ink">
              {ABOUT_CONTENT.narrativeHeading}
            </h2>
            {ABOUT_CONTENT.narrativeParagraphs.map((paragraph, index) => (
              <p key={index} className="font-body text-body-md text-ink-muted max-w-prose text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Working Principles */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)] border-b border-border">
        <h2 className="font-headline text-headline-lg text-ink mb-10">
          {ABOUT_CONTENT.principlesHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {WORKING_PRINCIPLES.map((principle) => (
            <div
              key={principle.title}
              className="flex flex-col gap-gutter-sm border-t border-border pt-gutter-md"
            >
              <h3 className="font-title text-title-md text-ink">{principle.title}</h3>
              <p className="font-body text-body-sm text-ink-muted text-pretty">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

     {/* Experience & Education */}
<section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)] border-b border-border">
  <h2 className="font-headline text-headline-lg text-ink mb-10">
    Experience &amp; Education
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
    {/* --- Experience Column --- */}
    <div className="flex flex-col gap-gutter-lg">
      <h3 className="font-title text-title-md text-ink border-b border-border pb-gutter-sm">
        Experience
      </h3>

      {EXPERIENCES.map((exp) => (
        <div
          key={`${exp.role}-${exp.tag ?? exp.company}`}
          className="flex flex-col gap-gutter-xs"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-title text-title-md text-ink">{exp.role}</h4>
              {exp.tag && (
                <span className="font-label text-label-sm text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full leading-none">
                  {exp.tag}
                </span>
              )}
            </div>
            <span className="font-label text-label-sm text-ink-muted tabular-nums">
              {exp.period}
            </span>
          </div>
          <p className="font-label text-label-md text-primary">{exp.company}</p>
          <p className="font-body text-body-sm text-ink-muted text-pretty">
            {exp.summary}
          </p>
        </div>
      ))}
    </div>

    {/* --- Education Column --- */}
    <div className="flex flex-col gap-gutter-lg">
      <h3 className="font-title text-title-md text-ink border-b border-border pb-gutter-sm">
        Education
      </h3>

      {EDUCATION.map((edu) => (
        <div
          key={`${edu.degree}-${edu.institution}`}
          className="flex flex-col gap-gutter-xs"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
            <h4 className="font-title text-title-md text-ink">{edu.degree}</h4>
            <span className="font-label text-label-sm text-ink-muted tabular-nums">
              {edu.period}
            </span>
          </div>
          <p className="font-label text-label-md text-primary">{edu.institution}</p>
          <p className="font-body text-body-sm text-ink-muted text-pretty">
            {edu.summary}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Call to Action */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg text-ink">
              {ABOUT_CONTENT.ctaHeading}
            </h2>
            <p className="font-body text-body-md text-ink-muted">
              {ABOUT_CONTENT.ctaLead}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              {ABOUT_CONTENT.ctaPrimaryLabel}
            </a>
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="inline-flex items-center justify-center px-gutter-lg py-3 rounded border border-border bg-card text-ink font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              {ABOUT_CONTENT.ctaSecondaryLabel}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
