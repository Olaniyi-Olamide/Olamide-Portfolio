export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'x' | 'email';
  label: string;
  handle: string;
  /** Leave null when profile URL has not been provided yet */
  url: string | null;
  statusNote: string;
}

export interface FactualHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  kind: 'internship-highlight' | 'placeholder';
  title: string;
  category: string;
  period: string;
  summary: string;
  description: string;
  features: string[];
  technologies: string[];
  /** Leave null until actual repository URL is provided */
  repoUrl: string | null;
  /** Leave null until actual live demo URL is provided */
  liveUrl: string | null;
  previewStyle: 'editorial' | 'grid' | 'dots' | 'minimal';
  previewLabel: string;
  previewCaption: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  industry: string;
  location: string;
  summary: string;
  responsibilities: string[];
}

export interface PrincipleItem {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
}

/** Strict union of the 5 curated phrases rendered in Allura */
export type ScriptPhrase =
  | "Hello, I'm Olaniyi."
  | 'Beyond the code.'
  | 'Selected work.'
  | 'My journey.'
  | "Let's create something meaningful.";
