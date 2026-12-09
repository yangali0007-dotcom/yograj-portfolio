import { useEffect, useState } from 'react';
import { ExternalLink, Github, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { getStatusLabel, hasValidExternalUrl } from '../utils/projects';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const statusMeta = getStatusLabel(project.status);
  const hasLive = hasValidExternalUrl(project.liveUrl);
  const hasGithub = hasValidExternalUrl(project.githubUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0d0f16] shadow-2xl">
        {/* Header Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0d0f16]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
            <span>{project.category}</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span className={`font-medium ${statusMeta.textClass}`}>
              <span aria-hidden="true" className="mr-1">
                {statusMeta.indicatorChar}
              </span>
              {statusMeta.label}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cover Media */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#090b11]">
          {project.image && !imageFailed ? (
            <img
              src={project.image}
              alt={`${project.title} visual artwork`}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131625] via-[#0b0d14] to-[#1a142d] p-8 text-center">
              <Layers className="h-8 w-8 text-violet-400/80" aria-hidden="true" />
              <span className="mt-3 font-display text-lg font-medium text-zinc-200">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            {project.overview || project.description}
          </p>

          {project.focusAreas && project.focusAreas.length > 0 && (
            <div className="mt-7 border-t border-white/[0.08] pt-6">
              <h4 className="font-display text-sm font-semibold text-white">
                Key Focus Areas
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-400">
                {project.focusAreas.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-violet-400 tabular-nums mt-0.5">
                      0{index + 1}.
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="font-display text-sm font-semibold text-white">
              Technologies &amp; Direction
            </h4>
            <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-300">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {/* Links or Honest Placeholder Guidance */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-violet-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            ) : (
              <span className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-4 py-2 text-xs text-zinc-400">
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                <span>Live Demo — Placeholder (add liveUrl in src/data/projects.js)</span>
              </span>
            )}

            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            ) : (
              <span className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-4 py-2 text-xs text-zinc-400">
                <Github className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                <span>GitHub — Placeholder (add githubUrl in src/data/projects.js)</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
