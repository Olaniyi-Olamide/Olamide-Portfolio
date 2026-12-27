'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { EASE_SETTLE, heroItemVariant } from '../lib/motion';
import { SpotifyHeroLine } from './SpotifyNowPlaying';
import { ActionLink } from './ui/ActionButton';
import { ScriptAccent } from './ui/ScriptAccent';
import { SocialIcon } from './ui/SocialIcon';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#F8F3EA] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left Column: Editorial Intro */}
        <div className="lg:col-span-7">
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={heroItemVariant}
            className="text-[12.5px] font-semibold tracking-[0.18em] uppercase text-[#665448]"
          >
            {PROFILE.roleLabel}
          </motion.p>

          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={heroItemVariant}
            className="mt-4"
          >
            <ScriptAccent phrase="Hello, I'm Olamide." size="hero" />
          </motion.div>

          <motion.h1
            id="hero-heading"
            custom={2}
            initial="hidden"
            animate="visible"
            variants={heroItemVariant}
            className="mt-2 max-w-[16ch] text-[2.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#302016] sm:text-[3.25rem] lg:text-[3.8rem]"
          >
            {PROFILE.heroHeadline}
          </motion.h1>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={heroItemVariant}
            className="mt-6 max-w-[54ch] text-[16px] leading-[1.7] text-[#665448] sm:text-[17px]"
          >
            {PROFILE.heroIntro}
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={heroItemVariant}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <ActionLink href="#projects" variant="primary" size="md">
              <span>View My Work</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </ActionLink>
            <ActionLink href="#contact" variant="secondary" size="md">
              Get In Touch
            </ActionLink>
          </motion.div>

          {/* Subtle Social Links */}
          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={heroItemVariant}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E5D7C6] pt-6"
          >
            {SOCIAL_LINKS.map((link) => {
              if (link.url) {
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target={link.id === 'email' ? undefined : '_blank'}
                    rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="group inline-flex min-h-[36px] items-center gap-2 text-[14px] font-medium text-[#302016] transition-colors duration-200 hover:text-[#795033] whitespace-nowrap shrink-0"
                  >
                    <SocialIcon id={link.id} className="h-4 w-4" />
                    <span>{link.label}</span>
                  </a>
                );
              }

              return (
                <span
                  key={link.id}
                  title={link.statusNote}
                  className="inline-flex min-h-[36px] items-center gap-2 text-[14px] font-normal text-[#665448]/75 whitespace-nowrap shrink-0"
                >
                  <SocialIcon id={link.id} className="h-4 w-4 text-[#B58A62]" />
                  <span>{link.label}</span>
                  <span className="sr-only">({link.statusNote})</span>
                </span>
              );
            })}
          </motion.div>

        </div>

        {/* Right Column: Editorial Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE_SETTLE }}
          className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-end"
        >
          <div className="relative flex aspect-square w-full max-w-[330px] items-center justify-center sm:max-w-[380px] lg:max-w-[400px]">
            {/* Restrained concentric decorative rings */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#E5D7C6]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-dashed border-[#B58A62]/45 sm:inset-5"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="pointer-events-none absolute inset-0 h-full w-full text-[#B58A62]/40"
              fill="none"
            >
              <circle cx="344" cy="84" r="5" fill="currentColor" />
              <circle cx="54" cy="306" r="3.5" fill="#795033" fillOpacity="0.45" />
            </svg>

            {/* Primary Circular Portrait Area */}
            <div className="relative flex h-[78%] w-[78%] flex-col items-center justify-center overflow-hidden rounded-full border border-[#D8C7B3] bg-[#EFE5D7]">
              <img
                src="/my-img.png"
                alt={`Portrait of ${PROFILE.fullName}`}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Spotify now-playing line — sits below the portrait, hidden when offline */}
          <div className="w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[400px]">
            <SpotifyHeroLine />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
