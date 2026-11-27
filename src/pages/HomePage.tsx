import { useState } from 'react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  EDUCATION,
  EXPERIENCES,
  getHomeProjects,
  HOME_CONTENT,
  SITE_INFO,
  SKILL_GROUPS,
} from '../data/data';

interface HomePageProps {
  onOpenProject?: (project: any, mode: string) => void;
  onNavigate: (path: string) => void;
  onSectionChange?: (hash: string) => void;
}

export function HomePage({ onOpenProject, onNavigate, onSectionChange }: HomePageProps) {
  const [emailCopied, setEmailCopied] = useState(false);
  const featuredProjects = getHomeProjects();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      onSectionChange?.(id);
    }
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    if (navigator.clipboard) {
      e.preventDefault();
      navigator.clipboard.writeText(SITE_INFO.email).catch(() => { });
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2500);
    }
  };

  return (
    <>
      {/* Hero Section */}
    <section
  id="home"
  className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl pt-16 pb-16 md:pt-24 md:pb-24 border-b border-border"
>
  {/* Content ko zyada space, image ko kam — 1.4fr : 1fr */}
  <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] items-center gap-gutter-lg lg:gap-gutter-xl">

    {/* Left — Content (wider) */}
    <div className="flex flex-col items-center gap-gutter-lg text-center lg:items-start lg:text-left">
      <p className="font-body text-body-lg text-primary font-semibold tracking-wider uppercase">
        {HOME_CONTENT.heroGreeting}
      </p>

      <h1 className="text-display-lg text-ink leading-wider">
        {HOME_CONTENT.heroHeading.split(' ')[0]}{' '}
        <span className=" pl-2">{HOME_CONTENT.heroHeading.split(' ')[1]}</span>{' '}
                <span className="text-primary pl-2">{HOME_CONTENT.heroHeading.split(' ')[2]}</span>{' '}
        <span className="text-primary">{HOME_CONTENT.heroHeading.split(' ')[3]}</span>
      </h1>

      <p className="font-body text-body-lg text-ink-muted max-w-prose text-pretty leading-relaxed">
        {HOME_CONTENT.heroLead}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-6 lg:justify-start">
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('projects');
          }}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
        >
          {HOME_CONTENT.primaryCtaLabel}
          <span className="material-symbols-outlined text-body-md align-middle">
            arrow_forward
          </span>
        </a>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('contact');
          }}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-border bg-card text-ink font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
        >
          {HOME_CONTENT.secondaryCtaLabel}
          <span className="material-symbols-outlined text-body-md align-middle">
            mail
          </span>
        </a>
      </div>
    </div>

 
{/* Right — Profile Image with Background Circle */}
<div className="w-full flex items-center justify-center">
  <div className="relative w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:max-w-[380px]">

    {/* Background Circle */}
    <div className="absolute w-[90%] aspect-square rounded-full bg-primary/10
      top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
    />

    {/* Profile Image */}
    <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
      <img
        src="/hero-profile-2.png"
        alt="Portfolio hero"
        className="w-full h-full object-cover"
        loading="eager"
      />
    </div>

  </div>
</div>


  </div>
</section>

      {/* Selected Projects Section */}
      <section
        id="projects"
        className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)] border-b border-border"
      >
        <div className="flex flex-col gap-gutter-sm mb-10">
          <h2 className="font-headline text-headline-lg text-ink">
            {HOME_CONTENT.projectsHeading}
          </h2>
          <p className="font-body text-body-md text-ink-muted max-w-prose">
            {HOME_CONTENT.projectsLead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="h-full flex flex-col justify-between rounded-md border border-border bg-card overflow-hidden transition-all duration-state-change ease-state-change hover:border-outline hover:shadow-sm"
            >

              <div className="group overflow-hidden">
                <div className="border-b border-border bg-muted overflow-hidden">
                  <ImageWithFallback
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full aspect-video object-contain
        transition-transform duration-500 ease-out
        group-hover:scale-[1.04]
        [image-rendering:auto]"
                  />
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <header>
                    <h3 className="font-title text-title-lg text-ink
        transition-colors duration-300
        group-hover:text-primary">
                      {project.title}
                    </h3>

                    <p className="font-body text-body-sm text-ink-muted
        mt-gutter-xs text-pretty">
                      {project.shortDescription}
                    </p>
                  </header>

                  <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-2 py-0.5
            rounded-sm bg-muted border border-border
            font-label text-label-sm text-ink-muted
            transition-all duration-300
            group-hover:border-primary/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm flex items-center gap-gutter-lg border-t border-border-subtle">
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
                    onClick={() => { }}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-primary transition-colors duration-state-change ease-state-change hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Live Demo</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_outward
                    </span>
                  </button>
                )}
                {/* {(project.tags.filter(tag => tag !== 'WordPress' && tag !== 'WooCommerce')  ) && project.externalRepoUrl ? (
                  <a
                    href={project.externalRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-ink whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => { }}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-ink-muted transition-colors duration-state-change ease-state-change hover:text-ink whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>GitHub</span>
                  </button>
                )} */}
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)] border-b border-border"
      >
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
              {HOME_CONTENT.aboutHeading}
            </h2>
            {HOME_CONTENT.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="font-body text-body-md text-ink-muted max-w-prose text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)] border-b border-border">
        <h2 className="font-headline text-headline-lg text-ink mb-10">
          {HOME_CONTENT.skillsHeading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-xl">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="flex flex-col gap-gutter-sm border-t border-border pt-gutter-md"
            >
              <h3 className="font-title text-title-md text-ink">{group.category}</h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-ink-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Education Section */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)] border-b border-border">
        <h2 className="font-headline text-headline-lg text-ink mb-10">
          Experience & Education
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {/* Experience */}
          <div className="flex flex-col gap-gutter-lg">
            <h3 className="font-title text-title-md text-ink border-b border-border pb-gutter-sm">
              Experience
            </h3>

            {EXPERIENCES.map((exp) => (
              <div
                key={`${exp.role}-${exp.company}`}
                className="flex flex-col gap-gutter-xs"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm">
                  <h4 className="font-title text-title-md text-ink">{exp.role}</h4>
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

          {/* Education */}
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

      {/* Contact Section */}
      <section id="contact" className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)]">
        <div className="max-w-2xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-ink">
            {HOME_CONTENT.contactHeading}
          </h2>
          <p className="font-body text-body-md text-ink-muted text-pretty">
            {HOME_CONTENT.contactLead}
          </p>

          <div className="flex flex-wrap items-center gap-gutter-xl pt-gutter-sm">
            <a
              href={`mailto:${SITE_INFO.email}`}
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary transition-colors duration-state-change ease-state-change hover:underline whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                mail
              </span>
              <span>{emailCopied ? `Copied ${SITE_INFO.email}` : SITE_INFO.email}</span>
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
            >
              <span>Send a Message</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <a
              href={SITE_INFO.social.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
            >
              <span>{SITE_INFO.social.linkedinLabel}</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_outward
              </span>
            </a>

            <a
              href={SITE_INFO.social.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-ink-muted transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
            >
              <span>{SITE_INFO.social.githubLabel}</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
