import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { projects as projectList, type ProjectItem } from '../data/projects';
import {
  filterProjects,
  getProjectCategories,
  getStatusLabel,
  hasValidExternalUrl,
} from '../utils/projects';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onPlaceholderNotice: (message: string) => void;
}

function ProjectCard({
  project,
  onSelectProject,
  onPlaceholderNotice,
}: {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
  onPlaceholderNotice: (message: string) => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const statusMeta = getStatusLabel(project.status);
  const hasLive = hasValidExternalUrl(project.liveUrl);
  const hasGithub = hasValidExternalUrl(project.githubUrl);

  return (
    <article
      data-testid="project-card"
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0f16] transition-colors duration-200 hover:border-white/[0.16]"
    >
      {/* 4:3 Media Thumbnail with Resilient Fallback */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090b11]">
        {project.image && !imageFailed ? (
          <img
            src={project.image}
            alt={`${project.title} conceptual preview`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131625] via-[#0b0d14] to-[#1a142d] p-6 text-center">
            <Layers className="h-7 w-7 text-violet-400/80" aria-hidden="true" />
            <span className="mt-3 font-display text-base font-medium text-zinc-200">
              {project.title}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d0f16] to-transparent"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        {/* Quiet Unboxed Metadata Line (Zero Pill Enclosures) */}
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

        <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-white">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        {/* Unboxed Technology Stack */}
        {project.technologies.length > 0 && (
          <p className="mt-5 font-mono text-xs leading-relaxed text-zinc-400">
            {project.technologies.join(' · ')}
          </p>
        )}

        {/* Action Row */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-white/[0.07] pt-4 text-xs font-medium">
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            aria-label={`View details for ${project.title}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-white/[0.06] px-3 py-2 text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-violet-600 hover:text-white cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3.5">
            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${project.title}`}
                className="inline-flex min-h-[38px] items-center gap-1 text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onPlaceholderNotice(
                    `${project.title} (${project.status}) does not have a live deployment URL yet. Add liveUrl in src/data/projects.js when ready.`,
                  )
                }
                aria-label={`Live demo status for ${project.title}`}
                className="inline-flex min-h-[38px] items-center gap-1 text-zinc-400 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-200 cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </button>
            )}

            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open GitHub repository for ${project.title}`}
                className="inline-flex min-h-[38px] items-center gap-1 text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onPlaceholderNotice(
                    `${project.title} repository is not public yet. Add githubUrl in src/data/projects.js once published.`,
                  )
                }
                aria-label={`GitHub repository status for ${project.title}`}
                className="inline-flex min-h-[38px] items-center gap-1 text-zinc-400 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-200 cursor-pointer"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({
  onSelectProject,
  onPlaceholderNotice,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => getProjectCategories(projectList), []);
  const visibleProjects = useMemo(
    () => filterProjects(projectList, selectedCategory),
    [selectedCategory],
  );

  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-400">Projects</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Selected builds and product concepts.
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Ideas I am actively developing or shaping into software solutions. All entries load dynamically from{' '}
              <code className="font-mono text-xs text-zinc-300">src/data/projects.js</code>.
            </p>
          </div>

          <p
            data-testid="project-count"
            className="font-mono text-xs text-zinc-400 tabular-nums"
          >
            Showing {visibleProjects.length} of {projectList.length}{' '}
            {projectList.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        {/* Dynamic Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'border-violet-500 bg-violet-600 text-white'
                    : 'border-white/[0.09] bg-[#0d0f16] text-zinc-300 hover:border-white/20 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Dynamic Gallery Grid or Empty State */}
        {visibleProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelectProject={onSelectProject}
                onPlaceholderNotice={onPlaceholderNotice}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#0d0f16] p-10 text-center">
            <p className="font-display text-lg font-medium text-white">
              No projects in this category yet.
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Select another category or add an entry to{' '}
              <code className="font-mono text-xs text-zinc-300">src/data/projects.js</code>.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-violet-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-violet-500 cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
