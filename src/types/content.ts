export type ProjectCategory =
  | 'E-commerce / Fashion'
  | 'Client Website'
  | 'Personal Project'
  | 'Web Application'
  | 'UI/UX Experiment'
  | 'Programming'
  | 'AI / ML'
  | 'Software';

export type ProjectNature =
  | 'Client Work'
  | 'Personal Experiment'
  | 'Demonstration'
  | 'Academic / Learning';

export type ProjectStatus =
  | 'Completed'
  | 'In Progress'
  | 'Concept'
  | 'Archived'
  | 'Template';

export interface ProjectItem {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  nature: ProjectNature;
  status: ProjectStatus;
  year: string;
  technologies: string[];
  overview: string;
  intent: string;
  learnings: string[];
  highlights?: string[];
  imageSrc?: string;
  imageAlt?: string;
  /** Optional accent pattern label when no screenshot is attached yet */
  previewLabel?: string;
  /** Optional custom architectural preview template */
  previewVariant?: 'trendora-storefront';
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  /** Marks clearly identifiable editable placeholder entries */
  isPlaceholder?: boolean;
}

export interface SkillEntry {
  name: string;
  context?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: SkillEntry[];
}

export type ExperienceCategory =
  | 'Education'
  | 'Freelance'
  | 'Experience'
  | 'Internship'
  | 'Collaboration'
  | 'Certification'
  | 'Achievement';

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  period: string;
  description: string;
  location?: string;
  link?: string;
  isPlaceholder?: boolean;
}

export interface ExploringItem {
  id: string;
  topic: string;
  domain: string;
  description: string;
  started: string;
  notes?: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  displayValue: string;
  href?: string;
  note?: string;
  icon: 'mail' | 'linkedin' | 'github' | 'instagram' | 'globe';
  isPlaceholder?: boolean;
}

export interface AboutBlock {
  id: string;
  heading: string;
  body: string;
}

export interface SiteConfig {
  name: string;
  monogram: string;
  roleLine: string;
  heroHeadline: string;
  heroDescription: string;
  availabilityNote: string;
  identityLedger: {
    label: string;
    value: string;
    isPlaceholder?: boolean;
  }[];
  portraitSrc?: string;
  portraitAlt?: string;
  copyrightStartYear: number;
}
