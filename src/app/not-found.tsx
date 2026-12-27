'use client';

import { motion, useReducedMotion, type TargetAndTransition } from 'framer-motion';
import { ArrowLeft, Layers } from 'lucide-react';
import Link from 'next/link';
import { EASE_SETTLE } from '../lib/motion';
import { OAMonogram } from '../components/ui/OAMonogram';

/* ─── Animation variants ────────────────────────────────────────────────── */

const containerVariant = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_SETTLE },
  },
};

const illustrationVariant = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_SETTLE },
  },
};

/* ─── Tiny Character SVG illustration ───────────────────────────────────── */

function TinyCharacter() {
  const shouldReduceMotion = useReducedMotion();

  /* Whole character bobs gently */
  const bobAnimation: TargetAndTransition = shouldReduceMotion
    ? {}
    : {
        y: [0, -7, 0],
        transition: {
          duration: 3.6,
          ease: 'easeInOut' as const,
          repeat: Infinity,
          repeatType: 'loop' as const,
        },
      };

  /* Scratch arm rocks slightly */
  const armAnimation: TargetAndTransition = shouldReduceMotion
    ? {}
    : {
        rotate: [0, -8, 2, -8, 0],
        transition: {
          duration: 2.2,
          ease: 'easeInOut' as const,
          repeat: Infinity,
          repeatType: 'loop' as const,
        },
      };

  /* Question mark floats up and fades in a slow loop */
  const questionAnimation: TargetAndTransition = shouldReduceMotion
    ? {}
    : {
        y: [0, -6, 0],
        opacity: [0.5, 1, 0.5],
        transition: {
          duration: 2.8,
          ease: 'easeInOut' as const,
          repeat: Infinity,
          repeatType: 'loop' as const,
        },
      };

  return (
    <motion.div
      variants={illustrationVariant}
      className="relative mx-auto mb-2 flex h-[200px] w-[220px] items-center justify-center sm:h-[220px] sm:w-[240px]"
      aria-hidden="true"
    >
      {/* Warm ambient glow beneath the character */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="h-[60px] w-[100px] rounded-full bg-[#B58A62]/15 blur-2xl" />
      </div>

      {/* Ambient dots */}
      <svg
        viewBox="0 0 220 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 h-full w-full pointer-events-none"
      >
        <circle cx="24"  cy="38"  r="1.5" fill="#795033" opacity="0.3"  />
        <circle cx="196" cy="52"  r="1.25" fill="#B58A62" opacity="0.4" />
        <circle cx="205" cy="148" r="1.5" fill="#795033" opacity="0.25" />
        <circle cx="18"  cy="155" r="1"   fill="#B58A62" opacity="0.35" />
        <circle cx="110" cy="22"  r="1"   fill="#795033" opacity="0.3"  />
        {/* Small cross bottom-left */}
        <line x1="34" y1="128" x2="34" y2="136" stroke="#B58A62" strokeWidth="1.2" strokeLinecap="round" opacity="0.38" />
        <line x1="30" y1="132" x2="38" y2="132" stroke="#B58A62" strokeWidth="1.2" strokeLinecap="round" opacity="0.38" />
        {/* Small cross top-right */}
        <line x1="192" y1="82" x2="192" y2="90" stroke="#795033" strokeWidth="1.2" strokeLinecap="round" opacity="0.32" />
        <line x1="188" y1="86" x2="196" y2="86" stroke="#795033" strokeWidth="1.2" strokeLinecap="round" opacity="0.32" />
      </svg>

      {/* Character — bobs as a whole */}
      <motion.div animate={bobAnimation} className="relative z-10 flex flex-col items-center">
        <svg
          width="110"
          height="148"
          viewBox="0 0 110 148"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ── Shadow ellipse on ground ── */}
          <ellipse cx="55" cy="143" rx="22" ry="4.5" fill="#302016" opacity="0.08" />

          {/* ── Legs ── */}
          {/* Left leg */}
          <path d="M 44 112 Q 40 128 36 138" stroke="#302016" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Left foot */}
          <ellipse cx="34" cy="139" rx="7" ry="3.5" fill="#302016" opacity="0.85" transform="rotate(-8 34 139)" />
          {/* Right leg */}
          <path d="M 60 112 Q 62 128 66 138" stroke="#302016" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Right foot */}
          <ellipse cx="68" cy="139" rx="7" ry="3.5" fill="#302016" opacity="0.85" transform="rotate(8 68 139)" />

          {/* ── Body ── */}
          <rect x="34" y="80" width="42" height="36" rx="14" fill="#EFE5D7" stroke="#302016" strokeWidth="2" />
          {/* Shirt detail — small collar line */}
          <path d="M 46 80 Q 55 86 64 80" stroke="#C4A882" strokeWidth="1.25" strokeLinecap="round" fill="none" opacity="0.7" />

          {/* ── Left arm — hangs loosely ── */}
          <path d="M 36 88 Q 22 96 20 108" stroke="#302016" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Left hand */}
          <circle cx="20" cy="110" r="5" fill="#EFE5D7" stroke="#302016" strokeWidth="1.75" />

          {/* ── Right arm — raised to scratch head; animated ── */}
          <motion.g
            animate={armAnimation}
            style={{ originX: '74px', originY: '88px' }}
          >
            <path d="M 74 88 Q 86 78 88 68" stroke="#302016" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            {/* Right hand */}
            <circle cx="89" cy="66" r="5" fill="#EFE5D7" stroke="#302016" strokeWidth="1.75" />
          </motion.g>

          {/* ── Head ── */}
          {/* Head shadow */}
          <circle cx="57" cy="57" r="25" fill="#302016" opacity="0.06" />
          {/* Head */}
          <circle cx="55" cy="55" r="25" fill="#EFE5D7" stroke="#302016" strokeWidth="2" />
          {/* Highlight */}
          <circle cx="47" cy="46" r="10" fill="#F8F3EA" opacity="0.6" />

          {/* ── Face ── */}
          {/* Left eye — wide/surprised dot */}
          <circle cx="47" cy="52" r="3.25" fill="#302016" />
          <circle cx="48.2" cy="50.8" r="1" fill="#F8F3EA" />
          {/* Right eye — wide/surprised dot */}
          <circle cx="63" cy="52" r="3.25" fill="#302016" />
          <circle cx="64.2" cy="50.8" r="1" fill="#F8F3EA" />
          {/* Mouth — small open "o" of confusion */}
          <ellipse cx="55" cy="62" rx="4" ry="3" fill="#302016" opacity="0.75" />
          <ellipse cx="55" cy="62" rx="2.5" ry="1.75" fill="#C4A882" opacity="0.6" />
          {/* Left eyebrow — raised/worried */}
          <path d="M 43 46 Q 47 43 51 45" stroke="#302016" strokeWidth="1.75" strokeLinecap="round" fill="none" />
          {/* Right eyebrow — raised other way */}
          <path d="M 59 45 Q 63 43 67 46" stroke="#302016" strokeWidth="1.75" strokeLinecap="round" fill="none" />

          {/* ── Hair tufts ── */}
          <path d="M 46 31 Q 44 24 48 28" stroke="#302016" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 55 29 Q 55 22 57 27" stroke="#302016" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 64 31 Q 67 24 63 28" stroke="#302016" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>

        {/* Floating question mark — independent animation, positioned above head */}
        <motion.span
          animate={questionAnimation}
          className="absolute font-[family-name:var(--font-heading)] font-bold text-[#795033] select-none"
          style={{ top: '-4px', right: '10px', fontSize: '22px' }}
        >
          ?
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

/* ─── 404 typographic treatment ─────────────────────────────────────────── */

function ErrorCode() {
  return (
    <motion.div
      variants={itemVariant}
      className="flex items-center justify-center gap-0 select-none"
      aria-label="Error 404"
    >
      {/* First 4 */}
      <span
        className="font-[family-name:var(--font-heading)] text-[6.5rem] font-extrabold leading-none tracking-[-0.055em] text-[#302016] sm:text-[8rem] lg:text-[9.5rem]"
        aria-hidden="true"
      >
        4
      </span>

      {/* The 0 — rendered in script Allura as an editorial contrast */}
      <span
        className="font-script-accent mx-[-0.04em] text-[6.25rem] leading-none sm:text-[7.75rem] lg:text-[9.25rem]"
        style={{ transform: 'translateY(0.06em)' }}
        aria-hidden="true"
      >
        0
      </span>

      {/* Second 4 */}
      <span
        className="font-[family-name:var(--font-heading)] text-[6.5rem] font-extrabold leading-none tracking-[-0.055em] text-[#302016] sm:text-[8rem] lg:text-[9.5rem]"
        aria-hidden="true"
      >
        4
      </span>
    </motion.div>
  );
}

/* ─── Minimal 404 header bar ─────────────────────────────────────────────── */

function NotFoundHeader() {
  return (
    <header className="absolute left-0 right-0 top-0 z-10 flex h-[72px] items-center justify-between border-b border-[#E5D7C6]/70 bg-[#F8F3EA] px-6 sm:px-8 lg:px-10">
      <Link
        href="/"
        aria-label="Olaniyi Olamide — Back to home"
        className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full transition-transform duration-200 hover:scale-[1.03]"
      >
        <OAMonogram size="md" />
      </Link>

      {/* A small breadcrumb-style label so context is clear */}
      <span className="text-[12.5px] font-medium tracking-[0.12em] uppercase text-[#B58A62] hidden sm:block">
        Page not found
      </span>
    </header>
  );
}

/* ─── Main 404 page ──────────────────────────────────────────────────────── */

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#F8F3EA] text-[#302016] overflow-x-hidden">
      <NotFoundHeader />

      {/* Subtle background texture — matches preview-blueprint-dots pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(rgba(121, 80, 51, 0.15) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Faint warm vignette at page edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(239, 229, 215, 0.55) 100%)',
        }}
      />

      {/* Centre-aligned content */}
      <main
        id="main-content"
        className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-24 pt-[calc(72px+2rem)] sm:px-8 sm:pb-28 lg:px-10"
      >
        <motion.div
          variants={containerVariant}
          initial="hidden"
          animate="visible"
          className="flex w-full max-w-[520px] flex-col items-center text-center"
        >
          {/* Illustration */}
          <TinyCharacter />

          {/* Main heading */}
          <motion.h1
            variants={itemVariant}
            className="mt-4 font-script-accent text-[2.8rem] sm:text-[3.4rem]"
          >
            Oops, you&apos;ve gone off track.
          </motion.h1>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariant}
            className="mt-22 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
          >
            {/* Primary — Take me home */}
            <motion.div
              whileHover={{ scale: 1.025, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: EASE_SETTLE }}
            >
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#795033] bg-[#795033] px-6 py-2.5 text-[14.5px] font-medium whitespace-nowrap text-[#FFFFFF] transition-colors duration-200 hover:bg-[#623f27] hover:border-[#623f27]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Take me home
              </Link>
            </motion.div>

            {/* Secondary — Explore my work */}
            <motion.div
              whileHover={{ scale: 1.025, y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: EASE_SETTLE }}
            >
              <Link
                href="/#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#D4C3AE] bg-transparent px-6 py-2.5 text-[14.5px] font-medium whitespace-nowrap text-[#302016] transition-colors duration-200 hover:border-[#795033] hover:text-[#795033]"
              >
                <Layers className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Explore my work
              </Link>
            </motion.div>
          </motion.div>

          {/* Subtle footer note */}
          <motion.p
            variants={itemVariant}
            className="mt-10 text-[13px] text-[#B58A62]"
          >
            If you followed a link here, it may have moved or been removed.
          </motion.p>
        </motion.div>
      </main>

      {/* Minimal bottom strip */}
      <footer
        aria-hidden="true"
        className="relative z-10 border-t border-[#E5D7C6]/60 py-5 text-center text-[12.5px] text-[#B58A62]"
      >
        &copy; {new Date().getFullYear()} Olaniyi Olamide. All rights reserved.
      </footer>
    </div>
  );
}
