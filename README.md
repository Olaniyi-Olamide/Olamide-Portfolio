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
- Custom 404 page with animation
- SEO metadata, Open Graph tags, and structured Person schema

## Running Locally

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

## Project Structure

```text
.
├── public/                   # Project images and static assets
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles and design tokens
│   │   ├── layout.tsx        # Root layout — metadata, fonts, favicon
│   │   ├── not-found.tsx     # Custom 404 page
│   │   └── page.tsx          # Home page
│   ├── components/
│   │   ├── ui/               # Reusable UI primitives
│   │   ├── About.tsx
│   │   ├── BeyondTheCode.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioApp.tsx
│   │   ├── ProjectDetailModal.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── data/
│   │   └── portfolio.ts      # All portfolio content lives here
│   ├── lib/
│   │   └── motion.ts         # Framer Motion variants
│   └── types/
│       └── portfolio.ts      # TypeScript types
├── next.config.ts
├── package.json
└── tsconfig.json
```
