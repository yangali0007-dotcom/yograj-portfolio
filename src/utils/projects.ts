import type { ProjectItem, ProjectStatus } from '../data/projects';

export function getProjectCategories(projectList: ProjectItem[]): string[] {
  const unique = new Set<string>();
  for (const project of projectList) {
    if (project.category && project.category.trim()) {
      unique.add(project.category.trim());
    }
  }
  return ['All', ...Array.from(unique)];
}

export function filterProjects(
  projectList: ProjectItem[],
  selectedCategory: string,
): ProjectItem[] {
  const normalized = selectedCategory.trim();
  const matching =
    !normalized || normalized === 'All'
      ? [...projectList]
      : projectList.filter(
          (project) =>
            project.category.trim().toLowerCase() === normalized.toLowerCase(),
        );

  return matching.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

export function hasValidExternalUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getStatusLabel(status: ProjectStatus): {
  label: string;
  textClass: string;
  indicatorChar: string;
} {
  switch (status) {
    case 'Completed':
      return {
        label: 'Completed',
        textClass: 'text-emerald-400',
        indicatorChar: '●',
      };
    case 'In Progress':
      return {
        label: 'In Progress',
        textClass: 'text-violet-300',
        indicatorChar: '◐',
      };
    case 'Concept':
    default:
      return {
        label: 'Concept',
        textClass: 'text-sky-300',
        indicatorChar: '○',
      };
  }
}
