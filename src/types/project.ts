export type ProjectCategory =
  | "All"
  | "AI & LLMOps"
  | "Autonomous Systems & Robotics"
  | "High-Performance Systems"
  | "Enterprise Web & Healthcare";

export interface ProjectArchitecture {
  overview: string;
  components: Array<{
    title: string;
    description: string;
  }>;
}

export interface Project {
  slug: string;
  name: string;
  displayName: string;
  tagline: string;
  summary: string;
  description: string;
  role: string;
  impact: string;
  htmlUrl: string;
  homepageUrl: string | null;
  previewImage?: string | null;
  previewImageAlt?: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  updatedAt: string;
  createdAt: string;
  topics: string[];
  isArchived: boolean;
  isPinned: boolean;
  category: ProjectCategory;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  architecture: ProjectArchitecture;
  techStack: string[];
  highlights: string[];
}
