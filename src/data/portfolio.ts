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
  heroHeadline: 'I build. I break. I make things better.',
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
    valueLinkText: 'Myxellia',
    valueLinkUrl: 'https://www.myxellia.io/',
  },
];

export type AboutParagraph =
  | { text: string }
  | {
      beforeLink: string;
      linkText: string;
      linkUrl: string;
      afterLink: string;
    };

export const ABOUT_PARAGRAPHS: AboutParagraph[] = [
  {
    text:
      'I am a Computer Science student with a strong interest in building clean, responsive and intuitive web interfaces. I enjoy taking ideas and design concepts and turning them into functional experiences that feel calm and straightforward to use.',
  },
  {
    text:
      'My approach to frontend work focuses on clarity, thoughtful spacing, responsive structure and writing maintainable, reusable code. Whether implementing a layout from Figma, refining an existing interface or collaborating with teammates on a shared codebase, I care about getting the details right.',
  },
  {
    beforeLink: 'Working as a Frontend Engineer Intern at ',
    linkText: 'Myxellia',
    linkUrl: 'https://www.myxellia.io/',
    afterLink:
      ' gave me practical exposure to real-world engineering workflows; from working alongside frontend, backend and QA teammates to shipping improvements through code reviews and version control.',
  },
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
    category: 'Frontend Development',
    period: 'Live',
    summary:
      'The official website for Myxellia, a digital platform supporting property developers and real-estate businesses.',
    description:
      'Contributed to the frontend development and improvement of Myxellia’s official website, working on product pages, article pages, responsive layouts, and interface refinements. Also worked on improving existing components and ensuring pages aligned with their designs.',
    contributions: [
      'Implemented and updated product and article pages.',
      'Translated Figma designs into responsive frontend interfaces.',
      'Worked on UI improvements, layout adjustments, and responsiveness.',
      'Fixed visual issues and refined existing components.',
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
    category: 'Frontend Development',
    period: 'Live',
    summary:
      'A digital reception platform that simplifies visitor check-in and check-out at Matador Trust.',
    description:
      'Worked on the frontend redesign of the reception website, helping create a more polished visitor-facing experience. The project involved refining the interface and implementing the reception experience across different screen sizes.',
    contributions: [
      'Contributed to the reception website redesign.',
      'Implemented and refined visitor-facing interface components.',
      'Worked on responsive layouts and UI improvements.',
      'Improved the presentation and usability of the reception experience.',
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
    category: 'Event Website',
    period: '2026 · Lagos',
    summary:
      'An interactive event website for The Sheltery’s Homecoming 2026, featuring attendee registration, event information, and property opportunities.',
    description:
      'Handled the frontend development of the event website, translating design files into a fully functional web experience. Built and managed the website, including the attendee registration flow, sign-up functionality, and interactive sections that bring the event experience together.',
    contributions: [
      'Translated Figma designs into a fully responsive website.',
      'Built and managed the overall frontend implementation.',
      'Developed the attendee registration form and sign-up functionality.',
      'Implemented interactive sections and event-related experiences.',
      'Worked on responsive layouts and interface refinements.',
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
    category: 'Real Estate Website',
    period: 'Live',
    summary:
      'A corporate website showcasing Core 13’s residential developments, property projects, and company information.',
    description:
      'Contributed to the ongoing improvement of the Core 13 website, expanding its property content and refining key parts of the user experience. Worked on adding property data, improving the initial loading experience, and updating the website’s logo presentation.',
    contributions: [
      'Added and updated property data across the website.',
      'Improved the initial loading state and loading experience.',
      'Worked on logo updates and presentation.',
      'Made general website improvements and UI refinements.',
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
      'A real-estate website showcasing property listings, resources, and services for prospective buyers and renters.',
    description:
      'Worked on the frontend development and ongoing improvement of The Sheltery website, expanding its property pages and building out the Resource Hub. Also implemented a MailerLite-powered subscription form to support newsletter sign-ups and audience engagement.',
    contributions: [
      'Added new property pages to expand the website’s listings.',
      'Built the Resource Hub for publishing and accessing useful content.',
      'Integrated a MailerLite subscription form.',
      'Worked on general website improvements and responsive UI.',
    ],
    technologies: ['Next.js', 'React', 'JavaScript', 'Chakra UI', 'MailerLite'],
    repoUrl: null,
    liveUrl: 'https://thesheltery.com/',
    previewImage: '/Sheltery-Website.jpeg',
  },
  {
    id: 'cmn',
    indexLabel: '06',
    kind: 'website-project',
    title: 'ChallengeMeNow',
    category: 'Skill Assessment Platform',
    period: 'Live Preview',
    summary:
      'A skill-assessment platform that allows developers to take challenges and evaluate their technical proficiency.',
    description:
      'Contributed to the frontend development of the platform, building reusable interface components and implementing key parts of the assessment experience, including quiz and score pages.',
    contributions: [
      'Built reusable frontend components.',
      'Implemented quiz pages and assessment interfaces.',
      'Developed score pages for presenting assessment results.',
      'Worked on interactive UI elements and responsive layouts.',
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Lucide React',
    ],
    repoUrl: null,
    liveUrl: 'https://challengemenow.xyz',
    previewImage: '/cmn.png',
  },
  {
    id: 'todo',
    indexLabel: '07',
    kind: 'website-project',
    title: 'Todo App',
    category: 'Personal Project',
    period: 'Live',
    summary:
      'A responsive task management application for organising and tracking everyday tasks.',
    description:
      'Built a task management application with an interactive interface, reusable components, and theme customisation. The project provided an opportunity to practise React, TypeScript, and frontend state management.',
    contributions: [
      'Built the application interface and reusable components.',
      'Implemented task creation and organisation interactions.',
      'Added light and dark theme switching.',
      'Developed an interactive authentication interface.',
      'Implemented responsive layouts and UI animations.',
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
    category: 'Personal Project',
    period: 'Live',
    summary:
      'A minimalist application that generates random pieces of advice through a simple interactive interface.',
    description:
      'Built a responsive application that retrieves and displays random advice when users interact with the generate button.',
    contributions: [
      'Implemented the application interface from a design reference.',
      'Integrated the advice-generation functionality.',
      'Handled dynamic content updates.',
      'Created a responsive layout for different screen sizes.',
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
    category: 'Personal Project',
    period: 'Live',
    summary:
      'A date-of-birth calculator that determines a user’s age in years, months, and days.',
    description:
      'Built an interactive age calculator that processes user-submitted birthdates, validates input, and displays the calculated age in a clear results interface.',
    contributions: [
      'Implemented the date-of-birth input interface.',
      'Developed the age calculation functionality.',
      'Added input validation and error handling.',
      'Created a responsive results layout.',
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
