export type ProjectStatus = 'Completed' | 'In Progress' | 'Concept';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  overview?: string;
  focusAreas?: string[];
}

export declare const projects: ProjectItem[];
