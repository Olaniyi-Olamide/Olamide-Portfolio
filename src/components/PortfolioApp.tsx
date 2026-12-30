'use client';

import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { About } from './About';
import { BeyondTheCode } from './BeyondTheCode';
import { BlogPreview } from './BlogPreview';
import { Contact } from './Contact';
import { Experience } from './Experience';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Navbar } from './Navbar';
import { ProjectDetailModal } from './ProjectDetailModal';
import { Projects } from './Projects';
import { Skills } from './Skills';
import { NAV_ITEMS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';

export function PortfolioApp() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Track active section in navigation bar while scrolling
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F3EA] text-[#302016]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#795033] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF]"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <Hero />
          <About />
          <Projects onSelectProject={setSelectedProject} />
          <Skills />
          <Experience />
          <BeyondTheCode />
          <BlogPreview />
          <Contact />
        </main>

        <Footer />

        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
