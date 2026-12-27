# Hi, I'm Olamide, a Frontend Developer.

My personal portfolio; a space where I document the work I've done, the things I've learned, and how I approach building for the web. I'm a Frontend Developer and Computer Science student, and I built this to share my projects, experience, and a bit of how I think about frontend development.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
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
- SEO metadata, Open Graph tags, and structured Person schema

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
npm run start
```

`npm run build` creates the optimised production build in `.next/`. `npm run start` serves it locally.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server on port 3000 |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run Next.js ESLint checks |

## Project Structure

```text
.
├── public/                   # Project images and static assets
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles and Tailwind v4 design tokens
│   │   ├── layout.tsx        # Root layout — metadata, fonts, favicon, JSON-LD
│   │   └── page.tsx          # Home page (Server Component entry point)
│   ├── components/
│   │   ├── ui/               # Reusable UI primitives
│   │   │   ├── ActionButton.tsx
│   │   │   ├── OAMonogram.tsx
│   │   │   ├── ScriptAccent.tsx
│   │   │   ├── SectionHeader.tsx
│   │   │   └── SocialIcon.tsx
│   │   ├── About.tsx
│   │   ├── BeyondTheCode.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioApp.tsx  # Client Component shell — layout and state
│   │   ├── ProjectDetailModal.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolio.ts      # Profile, navigation, projects, skills, experience, and social data
│   ├── lib/
│   │   └── motion.ts         # Shared Framer Motion variant configuration
│   └── types/
│       └── portfolio.ts      # Portfolio data types
├── next.config.ts
├── postcss.config.mjs
├── package.json
└── tsconfig.json
```

## Customization

All portfolio content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- Update profile details in `PROFILE`
- Update navigation in `NAV_ITEMS`
- Update social and email links in `SOCIAL_LINKS`
- Add or edit projects in `PROJECTS`
- Add or edit skills in `SKILL_GROUPS`
- Add or edit work experience in `EXPERIENCES`
- Update personal principles in `PRINCIPLES`

Project preview images live in [`public/`](public/). Add a new image there and reference it with a root-relative path, such as `/project-name.png`, in the project data.

Global styles and design tokens (colours, fonts) are in [`src/app/globals.css`](src/app/globals.css). Page metadata, Open Graph tags, and JSON-LD schema are configured in [`src/app/layout.tsx`](src/app/layout.tsx).

## Deployment

The project is a standard Next.js application and deploys to any Node.js-capable host.

**Vercel (recommended):**

Push the repository to GitHub and import it into Vercel. No additional configuration is required.

**Other platforms:**

```bash
npm run build
npm run start
```

Deploy the project directory (including the generated `.next/` folder) to any platform that supports Next.js, such as Netlify, Railway, or a self-hosted Node server.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values before running locally.

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `GEMINI_API_KEY` | Gemini AI API key — server-side only, never exposed to the browser |
| `APP_URL` | The URL where the application is hosted |
