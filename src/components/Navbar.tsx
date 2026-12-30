'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { EASE_SETTLE } from '../lib/motion';
import { ActionLink } from './ui/ActionButton';
import { OAMonogram } from './ui/OAMonogram';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileOpen]);

  const handleLinkClick = () => {
    setIsMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#F8F3EA]/96 border-b border-[#E5D7C6]'
          : 'bg-[#F8F3EA] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-6 sm:px-8 lg:px-10">
        {/* Zone 1: OA Monogram */}
        <a
          href="#home"
          onClick={handleLinkClick}
          aria-label={`${PROFILE.fullName} — Home`}
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full transition-transform duration-200 hover:scale-[1.03]"
        >
          <OAMonogram size="md" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-2 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-[#302016]' : 'text-[#665448] hover:text-[#302016]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.25, ease: EASE_SETTLE }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#795033]"
                  />
                ) : null}
              </a>
            );
          })}
          {/* Blog — separate route link */}
          <Link
            href="/blog"
            className="relative py-2 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 text-[#665448] hover:text-[#302016]"
          >
            Blog
          </Link>
        </nav>

        {/* Zone 3: Primary CTA + Mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <ActionLink href="#contact" variant="primary" size="sm" className="hidden lg:inline-flex">
            Let&apos;s Talk
          </ActionLink>

          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E5D7C6] bg-[#FFFFFF]/70 text-[#302016] transition-colors duration-200 hover:border-[#795033] hover:text-[#795033] lg:hidden cursor-pointer"
          >
            {isMobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Panel */}
      <AnimatePresence>
        {isMobileOpen ? (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_SETTLE }}
            className="border-t border-[#E5D7C6] bg-[#F8F3EA] px-6 pb-6 pt-4 shadow-sm lg:hidden"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`flex min-h-[46px] items-center justify-between border-b border-[#E5D7C6]/70 text-[15.5px] font-medium transition-colors duration-150 ${
                      isActive ? 'text-[#795033]' : 'text-[#302016] hover:text-[#795033]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#795033]" aria-hidden="true" />
                    ) : null}
                  </a>
                );
              })}

              {/* Blog — separate route */}
              <Link
                href="/blog"
                onClick={handleLinkClick}
                className="flex min-h-[46px] items-center justify-between border-b border-[#E5D7C6]/70 text-[15.5px] font-medium transition-colors duration-150 text-[#302016] hover:text-[#795033]"
              >
                <span>Blog</span>
              </Link>

              <div className="pt-5">
                <ActionLink
                  href="#contact"
                  variant="primary"
                  size="md"
                  onClick={handleLinkClick}
                  className="w-full"
                >
                  Let&apos;s Talk
                </ActionLink>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
