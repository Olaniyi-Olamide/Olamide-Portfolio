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
- Blog with individual article content, featured posts, and category filtering that appears when multiple categories are active
- Reduced-motion support and keyboard-accessible interactions
- Custom 404 page with animation
- SEO metadata, Open Graph tags, and structured Person schema

## Blog

Blog articles are written as individual TSX files in `src/content/blog/`. Each article exports its
metadata and rendered content. To add an article:

1. Create `src/content/blog/<slug>.tsx` and export an `Article`.
2. Set `published` to `true` when the article is ready to appear publicly.
3. Import the article and add it to `ALL_ARTICLES` in `src/data/blog.ts`.

Published articles are sorted newest-first. The featured article is shown separately from the
remaining article cards. Category filters are shown only when published articles span more than
one category, and only categories with published articles are offered.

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
│   │   ├── blog/             # Blog listing and article routes
│   │   ├── not-found.tsx     # Custom 404 page
│   │   └── page.tsx          # Home page
│   ├── components/
│   │   ├── ui/               # Reusable UI primitives
│   │   ├── blog/             # Blog cards, article body, and navigation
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
│   ├── content/
│   │   └── blog/             # Individual blog article content
│   ├── data/
│   │   ├── blog.ts           # Article registry and blog queries
│   │   └── portfolio.ts      # Portfolio content
│   ├── lib/
│   │   └── motion.ts         # Framer Motion variants
│   └── types/
│       ├── blog.ts           # Blog article and category types
│       └── portfolio.ts      # TypeScript types
├── next.config.ts
├── package.json
└── tsconfig.json
```
