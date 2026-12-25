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

export const PROJECTS: ProjectItem[] = [
    {
    id: 'myxellia-platform',
    indexLabel: '01',
    kind: 'website-project',
    title: 'Myxellia — Official Website Redesign',
    category: 'In Development',
    period: 'Live',
    summary:
      'Official Website for Myxellia’s digital infrastructure for property developers and real-estate businesses.',
    description:
      'The official Myxellia website explaining how Myxellia supports real-estate operations, including customer onboarding, subscriptions, payments, allocations, realtor management, and branded apps. Product articles, customer stories, partner information, and FAQs help visitors explore the platform.',
    features: [
      'Product information for real-estate development workflows',
      'Articles covering onboarding, payments, and branded apps',
      'Customer success stories and partner showcases',
      'FAQs about integrations and platform setup',
    ],
    technologies: ['Next.js', 'React', 'Chakra UI', 'Framer Motion', 'TypeScript'],
    repoUrl: null,
    liveUrl: 'https://new-myxellia-l6j5l6556-matador.vercel.app/',
    previewImage: '/Myxellia-Website.jpeg',
  },
   {
    id: 'matador-reception',
    indexLabel: '02',
    kind: 'website-project',
    title: 'Veerge Reception',
    category: 'Visitor Experience',
    period: 'Live',
    summary:
      'A digital front-desk portal for visitors to check in at Matador Trust, notify their contact, and check out when leaving.',
    description:
      'The branded reception experience greets visitors and starts a three-step check-in flow using a phone number and first and last name, with email optional. A separate check-out action supports visitors as they leave.',
    features: [
      'Three-step visitor check-in flow',
      'Collects visitor phone number and name, with optional email',
      'Lets arriving visitors notify the appropriate contact',
      'Provides a separate check-out action',
    ],
    technologies: ['Next.js', 'React', 'Chakra UI', 'TypeScript'],
    repoUrl: null,
    liveUrl: 'https://reception-matador-dev.6787878.com/',
    previewImage: '/Veerge-Reception.jpeg',
  },
  {
    id: 'sheltery-homecoming',
    indexLabel: '03',
    kind: 'website-project',
    title: 'The Sheltery — Homecoming 2026',
    category: 'Event Experience',
    period: '2026 · Lagos',
    summary:
      'A curated real-estate event experience connecting Nigerians at home and in the diaspora with property opportunities and market insight.',
    description:
      'The site introduces The Sheltery’s Homecoming event and its real-estate programming, then guides guests through registration with interest selection and a personalized pass preview. It also explains the property marketplace, event schedule, and 30-day attendee benefits.',
    features: [
      'Three-step attendee registration with an event-pass preview',
      'Interactive seating information for a limited-capacity event',
      'Event schedule, venue details, and attendee information',
      'Property marketplace and post-event purchase incentives',
    ],
    technologies: ['Next.js', 'React', 'Chakra UI', 'Framer Motion', 'TypeScript'],
    repoUrl: null,
    liveUrl: 'https://client-events-five.vercel.app/',
    previewImage: '/Homecoming-Website.jpeg',
  },
  {
    id: 'core-thirteen',
    indexLabel: '04',
    kind: 'website-project',
    title: 'Core 13 — Official Website',
    category: 'Property Development',
    period: 'Live',
    summary:
      'A brand and property showcase presenting Core 13’s residential developments and its focus on purposeful, community-centered living.',
    description:
      'The site introduces Core 13’s approach to residential living through a full-screen project carousel, property stories, company values, and leadership insights. Visitors can explore developments in Abuja and Lagos, view project information, and follow links to brochures or the company’s application.',
    features: [
      'Animated carousel featuring three residential developments',
      'Project information and brochure links',
      'Company values and leadership insights',
      'Calls to explore projects and get started',
    ],
    technologies: ['Next.js', 'React', 'Chakra UI', 'Framer Motion', 'TypeScript'],
    repoUrl: null,
    liveUrl: 'https://www.corethirteen.com/',
    previewImage: '/Core13.jpeg',
  },
  {
    id: 'sheltery-website',
    indexLabel: '05',
    kind: 'website-project',
    title: 'The Sheltery — Official Website',
    category: 'Real Estate Website',
    period: 'Live',
    summary:
      'A real-estate website helping buyers and renters explore premium homes, land, and off-plan properties and connect with advisors.',
    description:
      'The site introduces The Sheltery’s property services through an interactive homepage and property discovery organized by need and location. Visitors can review availability, ask about private viewings, pricing, and financing, and explore client wins and realtor information.',
    features: [
      'Property discovery organized by need and location',
      'Listings with property location and availability details',
      'Advisor inquiries for viewings, pricing, and financing',
      'Sections for client wins, realtors, and company information',
    ],
    technologies: ['Next.js', 'React', 'JavaScript', 'Chakra UI'],
    repoUrl: null,
    liveUrl: 'https://thesheltery.com/',
    previewImage: '/Sheltery-Website.jpeg',
  },
  {
    id: 'cmn',
    indexLabel: '06',
    kind: 'website-project',
    title: 'ChallengeMeNow',
    category: 'In Development',
    period: 'Live Preview',
    summary:
      'A timed skill-assessment platform designed to help developers measure and demonstrate their proficiency.',
    description:
      'ChallengeMeNow lets users test their knowledge across technology skills through timed, practical challenges. The platform provides granular scoring, identifies weaker areas, and tracks progress over time.',
    features: [
      'Timed, practical skill assessments',
      'Granular scoring to measure proficiency',
      'Identifies areas for improvement',
      'Progress tracking across assessments',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React'],
    repoUrl: null,
    liveUrl: 'https://challengemenow.xyz',
    previewImage: '/cmn.png',
  },
  {
    id: 'todo',
    indexLabel: '07',
    kind: 'website-project',
    title: 'Todo App',
    category: 'Completed',
    period: 'Live',
    summary:
      'An interactive task manager with a playful interface and light and dark themes.',
    description:
      'The Todo App helps users organize daily tasks through a highly interactive experience. It combines task-management tools with a playful authentication flow, custom styling, and a theme toggle.',
    features: [
      'Tools for organizing daily tasks',
      'Light and dark theme toggle',
      'Interactive authentication flow',
      'Responsive, custom-styled interface',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Lucide React',
      'Shadcn',
    ],
    repoUrl: 'https://github.com/Olaniyi-Olamide/personal-todo-list-app.git',
    liveUrl: 'https://personaltodolistapp.netlify.app',
    previewImage: '/Todo.jpg',
  },
  {
    id: 'advice-generator',
    indexLabel: '08',
    kind: 'website-project',
    title: 'Advice Generator App',
    category: 'Completed',
    period: 'Live',
    summary:
      'A minimalist, responsive app that serves a quick piece of advice at the click of a button.',
    description:
      'The Advice Generator presents short advice in a simple interface, offering users a quick dose of inspiration through a focused interaction.',
    features: [
      'Generates advice on demand',
      'Minimal, focused interface',
      'Responsive layout',
    ],
    technologies: ['HTML', 'JavaScript', 'CSS'],
    repoUrl: 'https://github.com/Olaniyi-Olamide/ADVICE-GENERATOR-APP.git',
    liveUrl: 'https://advicegeneratorappproject.netlify.app',
    previewImage: '/advisegenerator.jpg',
  },
  {
    id: 'age-calculator',
    indexLabel: '09',
    kind: 'website-project',
    title: 'Age Calculator App',
    category: 'Completed',
    period: 'Live',
    summary:
      'A date-of-birth calculator that displays a user’s age in detailed units.',
    description:
      'The Age Calculator determines a user’s age from their birthdate, with input validation and a responsive layout. Its results break age down into precise metrics.',
    features: [
      'Calculates age from a submitted birthdate',
      'Validates date input',
      'Displays age as detailed metrics',
      'Responsive interface',
    ],
    technologies: ['HTML', 'JavaScript', 'CSS'],
    repoUrl: 'https://github.com/Olaniyi-Olamide/AGE-CALCULATOR.git',
    liveUrl: 'https://agecalculatorprojectapp.netlify.app',
    previewImage: '/ageCalculator.jpg',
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
    companyUrl: 'https://www.myxellia.io/',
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
    companyUrl: 'https://www.challengemenow.xyz/',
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
