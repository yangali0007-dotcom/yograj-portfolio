import { ExternalLink } from 'lucide-react';
import { activities, certifications, educationList } from '../data/portfolio';
import { hasValidExternalUrl } from '../utils/projects';

interface CredentialsSectionProps {
  onPlaceholderNotice: (message: string) => void;
}

export function CredentialsSection({
  onPlaceholderNotice,
}: CredentialsSectionProps) {
  return (
    <>
      {/* Education & Certifications */}
      <section
        id="education"
        className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Education Column */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-violet-400">Education</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">
                Academic foundation.
              </h2>

              <div className="mt-8 space-y-6">
                {educationList.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-white/[0.08] bg-[#0d0f16] p-6 sm:p-7"
                  >
                    <p className="font-mono text-xs text-violet-300 tabular-nums">
                      {edu.period}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      {edu.institution} · {edu.location}
                    </p>

                    <ul className="mt-5 space-y-3 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-zinc-400">
                      {edu.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/70"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Column */}
            <div id="certifications" className="lg:col-span-7">
              <p className="text-sm font-medium text-violet-400">
                Certifications
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">
                Courses and credentials.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Structured to record verified certificates as I complete them. Update entries anytime inside{' '}
                <code className="font-mono text-xs text-zinc-300">
                  src/data/portfolio.ts
                </code>
                .
              </p>

              <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {certifications.map((cert) => {
                  const hasUrl = hasValidExternalUrl(cert.credentialUrl);
                  return (
                    <div
                      key={cert.id}
                      className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-white">
                          {cert.name}
                        </h3>
                        <p className="mt-1 text-sm text-zinc-400">
                          {cert.issuer}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="font-mono text-xs text-zinc-400 tabular-nums whitespace-nowrap">
                          {cert.date}
                        </span>
                        {hasUrl ? (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Verify ${cert.name}`}
                            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-violet-300 transition-colors hover:text-white whitespace-nowrap"
                          >
                            <span>Credential</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onPlaceholderNotice(
                                `"${cert.name}" is currently a placeholder slot. Replace its issuer, date, and credentialUrl in src/data/portfolio.ts once completed.`,
                              )
                            }
                            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-300 whitespace-nowrap cursor-pointer"
                          >
                            <span>Placeholder</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Activities */}
      <section
        id="experience"
        className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-400">
              Experience &amp; Activities
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Entrepreneurial programmes, college projects, and active learning.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {activities.map((activity, idx) => (
              <div
                key={activity.id}
                className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs text-zinc-400 tabular-nums">
                    0{idx + 1} · {activity.period}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-violet-300">
                    {activity.category}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {activity.role}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {activity.context}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-zinc-300">
                    {activity.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
