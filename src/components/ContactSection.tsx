import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { profile, socialLinks, type SocialLink } from '../data/portfolio';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormValues,
} from '../utils/contactValidation';
import { hasValidExternalUrl } from '../utils/projects';

interface ContactSectionProps {
  onPlaceholderNotice: (message: string) => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() ??
  '';

export function ContactSection({ onPlaceholderNotice }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');
  const [lastSubmittedValues, setLastSubmittedValues] =
    useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onPlaceholderNotice(`Email address: ${profile.email}`);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setStatus('submitting');
    setSubmitFeedback('');

    if (hasValidExternalUrl(CONTACT_ENDPOINT)) {
      try {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error('Submission endpoint returned an error.');
        }

        setLastSubmittedValues(values);
        setValues(INITIAL_VALUES);
        setStatus('submitted');
        setSubmitFeedback(
          'Your message has been delivered via the configured contact endpoint.',
        );
        return;
      } catch {
        setStatus('error');
        setSubmitFeedback(
          'Could not reach the configured form endpoint. You can still send your message directly using the email option below.',
        );
        return;
      }
    }

    // No external endpoint configured yet: confirm validation cleanly and offer direct email handoff
    setLastSubmittedValues(values);
    setValues(INITIAL_VALUES);
    setStatus('submitted');
    setSubmitFeedback(
      'Your message is formatted and ready. Because no third-party form endpoint is connected yet, click "Open in Email App" below to send it directly to Yograj.',
    );
  };

  const renderSocialRow = (link: SocialLink) => {
    const iconMap = {
      email: Mail,
      github: Github,
      linkedin: Linkedin,
      instagram: Instagram,
    };
    const Icon = iconMap[link.id];
    const isMailto = link.href.startsWith('mailto:');
    const isConfigured = isMailto || hasValidExternalUrl(link.href);

    if (isConfigured) {
      return (
        <a
          key={link.id}
          href={link.href}
          target={isMailto ? undefined : '_blank'}
          rel={isMailto ? undefined : 'noopener noreferrer'}
          className="flex min-h-[52px] items-center justify-between gap-4 py-3 text-sm transition-colors hover:text-white"
        >
          <span className="inline-flex items-center gap-3 font-medium text-zinc-200">
            <Icon className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <span>{link.label}</span>
          </span>
          <span className="font-mono text-xs text-zinc-400 truncate">
            {link.displayValue}
          </span>
        </a>
      );
    }

    return (
      <button
        key={link.id}
        type="button"
        onClick={() =>
          onPlaceholderNotice(
            link.placeholderNote ?? `Add your ${link.label} link in src/data/portfolio.ts.`,
          )
        }
        className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3 text-left text-sm transition-colors hover:text-white cursor-pointer"
      >
        <span className="inline-flex items-center gap-3 font-medium text-zinc-200">
          <Icon className="h-4 w-4 text-zinc-400" aria-hidden="true" />
          <span>{link.label}</span>
        </span>
        <span className="font-mono text-xs text-zinc-500">
          {link.displayValue}
        </span>
      </button>
    );
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details & Social Links */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-violet-400">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let&apos;s connect and build something useful.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Open to software developer internships, collaborative student projects, and conversations around data science, AI, and startups.
            </p>

            {/* Quick Copy Email Row */}
            <div className="mt-8 flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0d0f16] px-4 py-3.5">
              <div className="min-w-0">
                <p className="text-xs text-zinc-500">Direct Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-0.5 block truncate font-mono text-sm text-zinc-100 hover:text-violet-300"
                >
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links List */}
            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {socialLinks.map((link) => renderSocialRow(link))}
            </div>
          </div>

          {/* Right Column: Functional Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d0f16] p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-white">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                All fields are required. Configure{' '}
                <code className="font-mono text-xs text-zinc-300">
                  VITE_CONTACT_FORM_ENDPOINT
                </code>{' '}
                for automated inbox delivery or use direct email handoff.
              </p>

              {status === 'submitted' && lastSubmittedValues ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 space-y-5 rounded-xl border border-violet-500/30 bg-violet-500/[0.06] p-6"
                >
                  <div className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-violet-300"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        Message Ready — Thank you, {lastSubmittedValues.name}.
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                        {submitFeedback}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {!hasValidExternalUrl(CONTACT_ENDPOINT) && (
                      <a
                        href={buildMailtoHref(profile.email, lastSubmittedValues)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setLastSubmittedValues(null);
                        setSubmitFeedback('');
                      }}
                      className="inline-flex min-h-[42px] items-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Aarav Sharma"
                        className="mt-2 block w-full rounded-lg border border-white/10 bg-[#07080d] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className="mt-2 block w-full rounded-lg border border-white/10 bg-[#07080d] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={values.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      placeholder="Internship opportunity or project collaboration"
                      className="mt-2 block w-full rounded-lg border border-white/10 bg-[#07080d] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Share details about the opportunity, project, or idea you'd like to discuss."
                      className="mt-2 block w-full resize-y rounded-lg border border-white/10 bg-[#07080d] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-violet-500 focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && submitFeedback && (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-200"
                    >
                      {submitFeedback}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-violet-500 disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                      </span>
                    </button>

                    <span className="text-xs text-zinc-500">
                      Usually replies within 1–2 days
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
