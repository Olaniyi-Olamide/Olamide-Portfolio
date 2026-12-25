# Olaniyi Olamide — Personal Portfolio

A polished, minimal and responsive personal portfolio website built with **Next.js 14 (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Chakra UI**, **Framer Motion**, and **Lucide React**.

---

## Visual Identity & Design System

- **Primary Background:** `#F8F3EA` (Warm cream)
- **Secondary Background:** `#EFE5D7` (Subtle distinction for sections)
- **Primary Text:** `#302016` (Deep warm ink)
- **Secondary Text:** `#665448` (Soft cocoa)
- **Chocolate Accent:** `#795033` (Buttons, highlights, badges, Allura script)
- **Muted Caramel:** `#B58A62` (Accent borders, dividers, subtle dots)
- **Borders:** `#E5D7C6` (Clean hairline borders)

### Typography Hierarchy

1. **Plus Jakarta Sans** (`--font-jakarta`) — Main headings, section titles, hero headline, page headers.
2. **Inter** (`--font-inter`) — Body text, navigation, buttons, labels, project descriptions.
3. **Allura** (`--font-allura`) — Selectively applied **only** to the 5 requested expressive phrases in chocolate brown (`#795033`):
   - Hero: *"Hello, I'm Olaniyi."*
   - About: *"Beyond the code."*
   - Projects: *"Selected work."*
   - Experience: *"My journey."*
   - Contact: *"Let's create something meaningful."*

---

## Project Structure

```
portfolio/
├── app/
│   ├── globals.css         # Cream & chocolate design tokens, typography rules
│   ├── layout.tsx          # Google fonts (Jakarta, Inter, Allura), SEO metadata
│   ├── page.tsx            # Single-page layout integrating all sections
│   └── providers.tsx       # Chakra UI + Emotion cache provider for Next App Router
├── components/
│   ├── About.tsx           # Story, problem-solving mindset & 3 factual highlights
│   ├── Contact.tsx         # Direct email, copyable address, active social links
│   ├── Experience.tsx      # 12-week SIWES at Myxellia (Property Tech, Lagos)
│   ├── Footer.tsx          # Monogram, copyright with dynamic year, social links
│   ├── Hero.tsx            # Split layout, OA monogram, portrait placeholder, CTAs
│   ├── Navbar.tsx          # Sticky bar, active section spy, mobile drawer
│   ├── ProjectCard.tsx     # Reusable showcase card with tech badges & links
│   ├── Projects.tsx        # Centralized project grid with placeholder notice
│   ├── Reveal.tsx          # Framer Motion fade-up wrapper with reduced-motion support
│   ├── SectionHeading.tsx  # Allura cursive highlight + Plus Jakarta Sans heading
│   ├── Skills.tsx          # 4 categorized toolkits (Core, Styling, Data, Tools)
│   └── Values.tsx          # "How I work" — continuous learning, collaboration
├── data/
│   ├── experience.ts       # Factual SIWES role, duration, responsibilities
│   ├── projects.ts         # Centralized project data structure (easy to edit)
│   ├── skills.ts           # Grouped technical proficiencies
│   └── socials.ts          # Email and social media profiles
├── lib/
│   ├── motion.ts           # Shared Framer Motion variants
│   └── theme.ts            # Chakra UI theme aligned with Tailwind tokens
└── public/
    ├── favicon.svg         # OA monogram favicon
    ├── og-image.svg        # 1200x630 OpenGraph preview card
    └── portrait-placeholder.svg # Clean placeholder ready for real photo
```

---

## How to Customize

### 1. Add Your Photograph
Drop your photo into `/public/portrait.jpg`, then in `components/Hero.tsx` update:
```tsx
src="/portrait.jpg"
```

### 2. Add Real Projects
Open `data/projects.ts` and replace the placeholder items with your real project names, descriptions, GitHub repos, and live demo links.

### 3. Update Social Links & Email
Open `data/socials.ts` and set your actual GitHub, LinkedIn, X handles, and personal email.

---

## Commands

```bash
npm run dev    # Start local development server on port 3000
npm run build  # Production build (TypeScript validation + static generation)
npm run start  # Start production server
```
