import type {
  ExperienceItem,
  FactualHighlight,
  NavItem,
  PrincipleItem,
  ProjectItem,
  SkillGroup,
  SocialLink,
} from '../types/portfolio';

/**
 * Centralized portfolio data module.
 * Update social URLs, project details, and links here without editing UI components.
 * Next.js App Router mapping: keep this file as a plain TypeScript module imported by Server Components.
 */

export const PROFILE = {
  fullName: 'Olaniyi Olamide',
  initials: 'OA',
  roleLabel: 'Frontend Developer',
  heroHeadline: 'Building thoughtful digital experiences.',
  heroIntro:
    "I'm a Frontend Developer passionate about building modern, responsive and user-friendly web applications. I enjoy turning ideas and designs into functional digital experiences using modern web technologies.",
  footerDescriptor: 'Frontend Developer building thoughtful digital experiences.',
  institution: 'University of Ilorin',
  degree: 'Computer Science',
  email: 'olamideolaniyi616@gmail.com',
  location: 'Nigeria',
  contactPrompt: 'Have something interesting in mind?',
  contactDescription:
    "I'm always open to meaningful conversations, interesting projects and opportunities to collaborate. Let's connect.",
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'olamideolaniyi616@gmail.com',
    url: 'mailto:olamideolaniyi616@gmail.com',
    statusNote: 'Direct email',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'Olaniyi-Olamide',
    url: "https://github.com/Olaniyi-Olamide",
    statusNote: 'Add GitHub URL in portfolio data',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Olaniyi Olamide',
    url: "https://www.linkedin.com/in/olaniyi-olamide-264557366/",
    statusNote: 'Add LinkedIn URL in portfolio data',
  },
  {
    id: 'x',
    label: 'X',
    handle: '@notbadthoo',
    url: "https://x.com/notbadthoo",
    statusNote: 'Add X URL in portfolio data',
  },
];

export const ABOUT_HIGHLIGHTS: FactualHighlight[] = [
  {
    id: 'education',
    label: 'Education',
    value: 'B.Sc Computer Science',
    detail: 'University of Ilorin',
  },
  {
    id: 'focus',
    label: 'Focus',
    value: 'Frontend development',
    detail: 'Responsive, maintainable web interfaces',
  },
  {
    id: 'experience',
    label: 'Experience',
    value: 'Frontend Engineer Intern at Myxellia',
    detail: 'Collaborated with frontend, backend, and QA teams',
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a Computer Science student with a strong interest in building clean, responsive and intuitive web interfaces. I enjoy taking ideas and design concepts and turning them into functional experiences that feel calm and straightforward to use.',
  'My approach to frontend work focuses on clarity, thoughtful spacing, responsive structure and writing maintainable, reusable code. Whether implementing a layout from Figma, refining an existing interface or collaborating with teammates on a shared codebase, I care about getting the details right.',
  'Working as a Frontend Engineer Intern at Myxellia gave me practical exposure to real-world engineering workflows; from working alongside frontend, backend and QA teammates to shipping improvements through code reviews and version control.',
];

export const INTERESTS: string[] = [
  'Frontend development',
  'Clean and intuitive user interfaces',
  'Responsive web experiences',
  'Maintainable and reusable code',
  'Continuous learning',
  'Product collaboration',
];

/**
 * 1 real internship highlight + 3 clearly labeled editable project slots.
 * No fabricated projects, screenshots, or URLs are included.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'myxellia-internship',
    indexLabel: '01',
    kind: 'internship-highlight',
    title: 'Myxellia — SIWES Engineering Highlights',
    category: 'Internship Highlight',
    period: '12 Weeks · Lagos',
    summary:
      'Selected frontend contributions completed during my SIWES placement at a property technology company in Lagos.',
    description:
      'During my 12-week internship at Myxellia, I contributed within an active production frontend codebase, translating Figma designs into responsive user interfaces, connecting frontend views to backend endpoints, crafting reusable email templates and resolving UI issues through collaborative GitHub pull requests and code reviews.',
    features: [
      'Responsive interfaces implemented directly from Figma designs',
      'Reusable email templates built for product communication',
      'Frontend integration with backend API endpoints',
      'UI refinements and bug fixes across existing features',
    ],
    technologies: ['React', 'Next.js', 'Chakra UI', 'Git', 'GitHub'],
    repoUrl: null,
    liveUrl: null,
    previewStyle: 'editorial',
    previewLabel: 'Internship Work Summary',
    previewCaption: 'Private company codebase — summary reflects non-confidential responsibilities.',
  },
  {
    id: 'project-slot-01',
    indexLabel: '02',
    kind: 'placeholder',
    title: 'Project Slot 01 — Featured Web App',
    category: 'Editable Placeholder',
    period: 'Upcoming Entry',
    summary:
      'Reserved space for a completed personal or collaborative frontend project with full screenshot, technical breakdown and live links.',
    description:
      'Replace this slot in src/data/portfolio.ts with your project name, real description, key user-facing features, technology stack, screenshot path, GitHub repository link and live deployment URL.',
    features: [
      'Replace with primary feature implemented in the application',
      'Replace with responsive layout or state management detail',
      'Replace with accessibility or performance focus area',
    ],
    technologies: ['Add technologies', 'React', 'TypeScript'],
    repoUrl: null,
    liveUrl: null,
    previewStyle: 'grid',
    previewLabel: 'Add Project Screenshot',
    previewCaption: 'Recommended ratio: 16:10 or 4:3 interface preview.',
  },
  {
    id: 'project-slot-02',
    indexLabel: '03',
    kind: 'placeholder',
    title: 'Project Slot 02 — Interface Build',
    category: 'Editable Placeholder',
    period: 'Upcoming Entry',
    summary:
      'Reserved space for a UI-focused build showcasing component design, typography, responsive layout and clean code structure.',
    description:
      'Update this entry in src/data/portfolio.ts when you are ready to showcase your next project. Include a clear overview of the problem solved, design decisions and real links to the repository or live demo.',
    features: [
      'Replace with key UI workflow or component system detail',
      'Replace with design-to-code implementation highlight',
      'Replace with responsive adaptation notes',
    ],
    technologies: ['Add technologies', 'Next.js', 'Tailwind CSS'],
    repoUrl: null,
    liveUrl: null,
    previewStyle: 'dots',
    previewLabel: 'Add Project Screenshot',
    previewCaption: 'Replace placeholder frame with real app capture.',
  },
  {
    id: 'project-slot-03',
    indexLabel: '04',
    kind: 'placeholder',
    title: 'Project Slot 03 — API & Data Project',
    category: 'Editable Placeholder',
    period: 'Upcoming Entry',
    summary:
      'Reserved space for a data-driven frontend application demonstrating state management, API integration or backend connectivity.',
    description:
      'Populate this slot in src/data/portfolio.ts with details of an application that integrates external APIs, TanStack Query or Supabase, along with verified repository and live demo links.',
    features: [
      'Replace with data fetching or caching workflow',
      'Replace with loading, empty and error state handling',
      'Replace with authentication or persistence detail',
    ],
    technologies: ['Add technologies', 'TanStack Query', 'Supabase'],
    repoUrl: null,
    liveUrl: null,
    previewStyle: 'minimal',
    previewLabel: 'Add Project Screenshot',
    previewCaption: 'Square or landscape preview supported cleanly.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'core-frontend',
    category: 'Core Frontend',
    description: 'Languages and frameworks for building structured, interactive web applications.',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
  },
  {
    id: 'styling-ui',
    category: 'Styling and UI',
    description: 'Systems and component libraries for consistent, responsive interfaces.',
    items: ['Tailwind CSS', 'Chakra UI', 'shadcn/ui'],
  },
  {
    id: 'data-state',
    category: 'Data and State Management',
    description: 'Tools for handling asynchronous server state and backend data flows.',
    items: ['TanStack Query / React Query', 'Supabase'],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Everyday development environment, collaboration and version control.',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'myxellia',
    company: 'Myxellia',
    role: 'Frontend Engineer Intern',
    duration: '',
    industry: 'Property Technology',
    location: 'Lagos, Nigeria',
    summary:
      'During my internship, I worked within an existing frontend codebase, collaborating with product, backend and QA teammates to deliver responsive interfaces and maintainable improvements.',
    responsibilities: [
      'Working within an existing frontend codebase.',
      'Implementing designs from Figma.',
      'Building and improving responsive interfaces.',
      'Working with React and Next.js.',
      'Integrating frontend interfaces with backend endpoints.',
      'Creating reusable email templates.',
      'Working with Chakra UI and other frontend tools.',
      'Using Git and GitHub for version control and collaboration.',
      'Creating pull requests and responding to code reviews.',
      'Collaborating with frontend, backend and QA team members.',
      'Fixing UI issues and improving existing features.',
    ],
  },
   {
    id: 'ChallengeMeNow',
    company: 'ChallengeMeNow',
    role: 'Frontend Developer',
    duration: '',
    industry: 'Education Technology',
    location: 'Ilorin, Nigeria',
    summary:
      'Frontend Developer at ChallengeMeNow, contributing to the development of responsive and interactive web interfaces.',
    responsibilities: [
  "Developed reusable and maintainable UI components.",
  "Built quiz pages and interactive quiz interfaces.",
  "Developed score pages for displaying quiz results.",
  "Implemented responsive layouts across different screen sizes.",
  "Used TypeScript to write structured and type-safe code.",
  "Styled application interfaces using Tailwind CSS.",
  "Implemented animations and interactive transitions with Framer Motion.",
  "Integrated components into the existing application architecture.",
  "Worked on improving user experience and interface consistency.",
    ],
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    id: 'continuous-learning',
    indexLabel: '01',
    title: 'Continuous learning',
    description:
      'Staying curious about how the web works, strengthening fundamentals and picking up new tools as projects call for them.',
  },
  {
    id: 'problem-solving',
    indexLabel: '02',
    title: 'Problem-solving',
    description:
      'Breaking complex interface tasks into clear, manageable steps and choosing straightforward solutions that remain easy to maintain.',
  },
  {
    id: 'collaboration',
    indexLabel: '03',
    title: 'Collaboration',
    description:
      'Communicating clearly with developers, designers and QA teammates, and treating code reviews as a practical way to improve together.',
  },
  {
    id: 'attention-to-detail',
    indexLabel: '04',
    title: 'Attention to detail',
    description:
      'Caring about alignment, spacing, typography, edge cases and how an interface behaves across screen sizes and input methods.',
  },
  {
    id: 'taking-ownership',
    indexLabel: '05',
    title: 'Taking ownership',
    description:
      'Following features through from initial implementation to final UI polish, checking work carefully before opening a pull request.',
  },
  {
    id: 'professional-growth',
    indexLabel: '06',
    title: 'Professional growth',
    description:
      'Building steady engineering habits through real feedback, practical project work and a consistent focus on writing better code.',
  },
];
