export type ProjectCategory = "web" | "mobile";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  longDescription: string;
  techStack: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  description?: string;
  current?: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  note?: string;
}

export interface LifeMilestone {
  id: string;
  milestone: string;
  period: string;
  location?: string;
  description?: string;
  /** Optional date used only for timeline ordering (display uses `period`) */
  sortPeriod?: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: "github" | "linkedin";
}

export type StoryCategory = "Education" | "Work" | "Education & Work" | "Milestone" | "Life";

/** One entry in the story-style Experiences timeline (oldest first) */
export interface StoryEntry {
  id: string;
  category: StoryCategory;
  period: string;
  title: string;
  /** Organization, place, or short context line */
  context: string;
  story: string;
  current?: boolean;
}
