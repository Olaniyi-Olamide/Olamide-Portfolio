# Olaniyi Olamide — Frontend Developer Portfolio

A responsive single-page portfolio for Olaniyi Olamide, a Frontend Developer and Computer Science student at the University of Ilorin. The site presents his profile, selected projects, technical skills, experience, interests, and contact information.

## Tech Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Lucide React
- Google Fonts: Plus Jakarta Sans, Inter, and Allura

## Features

- Responsive navigation with mobile menu and active-section tracking
- Project gallery with detailed project modals
- Skills and experience sections
- Personal principles and interests
- Direct email and social links
- Reduced-motion support and keyboard-accessible interactions
- Cream-and-chocolate editorial design system
- SEO metadata and structured Person data

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The development server runs at `http://localhost:3000`.

### Production

```bash
npm run build
npm run preview
```

`npm run build` creates the production bundle in `dist/`. `npm run preview` serves the built application locally.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript validation with `tsc --noEmit` |
| `npm run clean` | Remove `dist/` and `server.js` |

## Project Structure

```text
.
├── public/                 # Project images and static assets
├── src/
│   ├── components/
│   │   ├── ui/             # Reusable UI components
│   │   ├── About.tsx
│   │   ├── BeyondTheCode.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectDetailModal.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolio.ts    # Profile, navigation, projects, skills, experience, and social data
│   ├── lib/
│   │   └── motion.ts       # Shared animation configuration
│   ├── types/
│   │   └── portfolio.ts    # Portfolio data types
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Customization

Portfolio content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- Update profile details in `PROFILE`
- Update navigation in `NAV_ITEMS`
- Update social and email links in `SOCIAL_LINKS`
- Add or edit projects in `PROJECTS`
- Add or edit skills in `SKILL_GROUPS`
- Add or edit work experience in `EXPERENCES`
- Update personal principles in `PRINCIPLES`

Project preview images live in [`public/`](public/). Add a new image there and reference it with a root-relative path, such as `/project-name.png`, in the project data.

Global styles and design tokens are in [`src/index.css`](src/index.css). Page metadata and schema data are in [`index.html`](index.html).

## Deployment

Build the site and deploy the generated `dist/` directory to a static hosting provider such as Netlify, Vercel, or GitHub Pages.

```bash
npm run build
```

The Vite configuration includes React and Tailwind CSS plugins and supports host and HMR settings for local development.
