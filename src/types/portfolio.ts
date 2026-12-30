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
  valueLinkText?: string;
  valueLinkUrl?: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  kind: 'internship-highlight' | 'placeholder' | 'website-project';
  title: string;
  category: string;
  period: string;
  summary: string;
  description: string;
  contributions: string[];
  technologies: string[];
  /** Leave null until actual repository URL is provided */
  repoUrl: string | null;
  /** Leave null until actual live demo URL is provided */
  liveUrl: string | null;
  previewImage: string;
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
  companyUrl: string;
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

/** Strict union of the curated phrases rendered in Allura */
export type ScriptPhrase =
  | "Hello, I'm Olamide."
  | 'Beyond the code.'
  | 'Selected work.'
  | 'My journey.'
  | "Let's create something meaningful."
  | 'Things I think about.';
