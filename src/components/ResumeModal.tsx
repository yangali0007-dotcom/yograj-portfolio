import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { educationList, profile, skillCategories } from '../data/portfolio';
import { projects } from '../data/projects';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function buildResumePlainText(): string {
  const lines: string[] = [
    profile.name.toUpperCase(),
    `${profile.roleSummary}`,
    `${profile.location} | ${profile.email}`,
    '',
    'SUMMARY',
    profile.description,
    '',
    'EDUCATION',
    ...educationList.map(
      (edu) => `${edu.degree} — ${edu.institution}, ${edu.location} (${edu.period})`,
    ),
    '',
    'SKILLS',
    ...skillCategories.map((cat) => {
      const items = cat.skills
        .map((s) => (s.level === 'learning' ? `${s.name} (Learning)` : s.name))
        .join(', ');
      return `- ${cat.title}: ${items}`;
    }),
    '',
    'PROJECTS & CONCEPTS',
    ...projects.map(
      (p) => `- ${p.title} [${p.status}] (${p.technologies.join(', ')}): ${p.description}`,
    ),
  ];

  return lines.join('\n');
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadSummary = () => {
    if (profile.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = profile.resumePdfUrl;
      link.download = 'Yograj_Yangali_Resume.pdf';
      link.click();
      return;
    }

    const blob = new Blob([buildResumePlainText()], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yograj_Yangali_Resume_Summary.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0d0f16] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0d0f16]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-lg font-semibold text-white"
            >
              Resume Overview
            </h3>
            <p className="text-xs text-zinc-400">
              {profile.name} · {profile.location}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="border-b border-white/[0.08] pb-5">
            <p className="font-display text-2xl font-semibold text-white">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-zinc-300">{profile.roleSummary}</p>
            <p className="mt-2 font-mono text-xs text-zinc-400">
              {profile.location} · {profile.email}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-violet-300">
              Education
            </h4>
            {educationList.map((edu) => (
              <div key={edu.degree} className="mt-2">
                <p className="text-sm font-medium text-white">
                  {edu.degree} — {edu.institution}, {edu.location}
                </p>
                <p className="text-xs text-zinc-400">{edu.period}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-violet-300">
              Skills
            </h4>
            <dl className="mt-2.5 space-y-2 text-sm">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="font-medium text-zinc-200 sm:min-w-[140px]">
                    {cat.title}:
                  </dt>
                  <dd className="text-zinc-400">
                    {cat.skills
                      .map((s) =>
                        s.level === 'learning' ? `${s.name} (learning)` : s.name,
                      )
                      .join(', ')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-violet-300">
              Projects &amp; Concepts
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-zinc-300">
              {projects.map((item) => (
                <li key={item.id}>
                  <span className="font-medium text-white">{item.title}</span>
                  <span className="mx-1.5 text-zinc-600">·</span>
                  <span className="text-xs text-zinc-400">{item.status}</span>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-xs leading-relaxed text-zinc-400">
            To serve a custom PDF resume directly, place your file at{' '}
            <code className="font-mono text-zinc-200">public/resume.pdf</code> and
            set <code className="font-mono text-zinc-200">resumePdfUrl: &apos;/resume.pdf&apos;</code>{' '}
            in <code className="font-mono text-zinc-200">src/data/portfolio.ts</code>.
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>
                {profile.resumePdfUrl
                  ? 'Download PDF Resume'
                  : 'Download Resume Summary (.txt)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
