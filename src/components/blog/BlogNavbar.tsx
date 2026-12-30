'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PROFILE } from '../../data/portfolio';
import { EASE_SETTLE } from '../../lib/motion';
import { OAMonogram } from '../ui/OAMonogram';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];

export function BlogNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const isBlogActive = pathname === '/blog' || pathname.startsWith('/blog/');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#F8F3EA]/96 border-b border-[#E5D7C6]'
          : 'bg-[#F8F3EA] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-6 sm:px-8 lg:px-10">
        {/* Monogram → home */}
        <Link
          href="/"
          aria-label={`${PROFILE.fullName} — Home`}
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full transition-transform duration-200 hover:scale-[1.03]"
          onClick={() => setIsMobileOpen(false)}
        >
          <OAMonogram size="md" />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/blog'
                ? isBlogActive
                : item.href === '/'
                  ? pathname === '/'
                  : false;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-[#302016]' : 'text-[#665448] hover:text-[#302016]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="blog-nav-underline"
                    transition={{ duration: 0.25, ease: EASE_SETTLE }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#795033]"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/#contact"
            className="hidden lg:inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-[#795033] bg-[#795033] px-4 py-2 text-[14px] font-medium text-white transition-all duration-200 hover:bg-[#623f27] hover:border-[#623f27] active:translate-y-px whitespace-nowrap shrink-0"
          >
            Let&apos;s Talk
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileOpen((p) => !p)}
            aria-expanded={isMobileOpen}
            aria-controls="blog-mobile-nav"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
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

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileOpen ? (
          <motion.nav
            id="blog-mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_SETTLE }}
            className="border-t border-[#E5D7C6] bg-[#F8F3EA] px-6 pb-6 pt-4 shadow-sm lg:hidden"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col">
              {NAV_LINKS.map((item) => {
                const isActive = item.href === '/blog' ? isBlogActive : false;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`flex min-h-[46px] items-center justify-between border-b border-[#E5D7C6]/70 text-[15.5px] font-medium transition-colors duration-150 ${
                      isActive ? 'text-[#795033]' : 'text-[#302016] hover:text-[#795033]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#795033]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                );
              })}

              <div className="pt-5">
                <Link
                  href="/#contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#795033] bg-[#795033] px-6 py-2.5 text-[14.5px] font-medium text-white transition-all duration-200 hover:bg-[#623f27]"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
