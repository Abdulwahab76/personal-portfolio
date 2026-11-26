import {useState} from 'react';
import {CONTACT_CONTENT, SITE_INFO} from '../data/data';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validateForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  }
  return errors;
}

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNote, setSubmittedNote] = useState<ContactFormValues | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmissionError('');
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Unable to send your message. Please try again.');
      }

      setSubmittedNote({...values});
      setValues({name: '', email: '', subject: '', message: ''});
    } catch (error) {
      setSubmissionError(
        error instanceof Error ? error.message : 'Unable to send your message. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailClick = (e: React.MouseEvent) => {
    if (navigator.clipboard) {
      e.preventDefault();
      navigator.clipboard.writeText(SITE_INFO.email).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl pt-16 pb-12 md:pt-20 md:pb-16 border-b border-border">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg text-ink text-balance">
            {CONTACT_CONTENT.pageTitle}
          </h1>
          <p className="font-body text-body-lg text-ink-muted max-w-prose text-pretty">
            {CONTACT_CONTENT.pageLead}
          </p>
        </div>
      </section>

      {/* Contact Details & Form */}
      <section className="max-w-[var(--theme-container-max)] mx-auto px-gutter-lg md:px-gutter-xl py-[var(--theme-section-y)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {/* Direct Channels */}
          <div className="md:col-span-5 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-ink">
                {CONTACT_CONTENT.directDetailsHeading}
              </h2>
              <p className="font-body text-body-sm text-ink-muted text-pretty">
                {CONTACT_CONTENT.directDetailsSubtext}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md border-t border-border pt-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-ink-muted">Email</span>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  onClick={handleEmailClick}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary transition-colors duration-state-change ease-state-change hover:underline w-fit"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    mail
                  </span>
                  <span>{copied ? `Copied ${SITE_INFO.email}` : SITE_INFO.email}</span>
                </a>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-ink-muted">Phone</span>
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary transition-colors duration-state-change ease-state-change hover:underline w-fit"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    phone
                  </span>
                  <span>{SITE_INFO.phone}</span>
                </a>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-ink-muted">Location</span>
                <p className="font-body text-body-sm text-ink">{SITE_INFO.location}</p>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-ink-muted">
                  Profiles
                </span>
                <div className="flex flex-wrap items-center gap-gutter-lg">
                  <a
                    href={SITE_INFO.social.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-ink transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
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
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-ink transition-colors duration-state-change ease-state-change hover:text-primary whitespace-nowrap shrink-0"
                  >
                    <span>{SITE_INFO.social.githubLabel}</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_outward
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-ink-muted">
                  Availability
                </span>
                <p className="font-body text-body-sm text-ink">
                  {SITE_INFO.availability}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7">
            {submittedNote ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-md border border-border bg-card p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-sm text-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    check_circle
                  </span>
                  <h2 className="font-headline text-headline-md text-ink">
                    Message received
                  </h2>
                </div>
                <p className="font-body text-body-md text-ink-muted text-pretty">
                  Thank you, <strong className="text-ink">{submittedNote.name}</strong>.
                  Your message regarding &ldquo;{submittedNote.subject}&rdquo; has been sent to{' '}
                  <span className="text-ink">{SITE_INFO.email}</span>.
                </p>
                <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => setSubmittedNote(null)}
                    className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded border border-border bg-canvas text-ink font-label text-label-md transition-colors duration-state-change hover:border-primary hover:text-primary whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Send Another Note
                  </button>
                  {/* <a
                    href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                      submittedNote.subject
                    )}&body=${encodeURIComponent(
                      `From: ${submittedNote.name} (${submittedNote.email})\n\n${submittedNote.message}`
                    )}`}
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Open in email client</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_outward
                    </span>
                  </a> */}
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-md border border-border bg-card p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
              >
                {submissionError && (
                  <p role="alert" className="font-label text-label-sm text-error">
                    {submissionError}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="contact-name"
                      className="font-label text-label-md text-ink"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => {
                        setValues((v) => ({...v, name: e.target.value}));
                        if (errors.name) setErrors((err) => ({...err, name: undefined}));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="w-full rounded border border-border bg-canvas text-ink font-body text-body-md px-3 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="font-label text-label-sm text-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label
                      htmlFor="contact-email"
                      className="font-label text-label-md text-ink"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({...v, email: e.target.value}));
                        if (errors.email) setErrors((err) => ({...err, email: undefined}));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className="w-full rounded border border-border bg-canvas text-ink font-body text-body-md px-3 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="font-label text-label-sm text-error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-subject"
                    className="font-label text-label-md text-ink"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => {
                      setValues((v) => ({...v, subject: e.target.value}));
                      if (errors.subject) setErrors((err) => ({...err, subject: undefined}));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Frontend role or project inquiry"
                    className="w-full rounded border border-border bg-canvas text-ink font-body text-body-md px-3 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="font-label text-label-sm text-error"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="contact-message"
                    className="font-label text-label-md text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({...v, message: e.target.value}));
                      if (errors.message) setErrors((err) => ({...err, message: undefined}));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share a brief note about your team, timeline, or what you're building."
                    className="w-full rounded border border-border bg-canvas text-ink font-body text-body-md px-3 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="font-label text-label-sm text-error"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-gutter-xs">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
