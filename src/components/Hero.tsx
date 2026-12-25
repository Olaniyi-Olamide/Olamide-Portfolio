import { motion } from 'framer-motion';
import { ArrowDownRight, ImagePlus, RotateCcw } from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { EASE_SETTLE, heroItemVariant } from '../lib/motion';
import { ActionLink } from './ui/ActionButton';
import { OAMonogram } from './ui/OAMonogram';
import { ScriptAccent } from './ui/ScriptAccent';
import { SocialIcon } from './ui/SocialIcon';

export function Hero() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handlePhotoSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose a valid image file (JPG, PNG, or WebP).');
      event.target.value = '';
      return;
    }

    setUploadError(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setPreviewUrl(nextUrl);
  };

  const handleClearPhoto = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerPicker = () => {
    fileInputRef.current?.click();
  };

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
            className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#665448]"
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
            className="mt-2 max-w-[16ch] text-[2.4rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#302016] sm:text-[3.15rem] lg:text-[3.7rem]"
          >
            {PROFILE.heroHeadline}
          </motion.h1>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={heroItemVariant}
            className="mt-6 max-w-[54ch] text-[15.5px] leading-[1.7] text-[#665448] sm:text-[16.5px]"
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
                    className="inline-flex min-h-[36px] items-center gap-2 text-[13.5px] font-medium text-[#302016] transition-colors duration-200 hover:text-[#795033] whitespace-nowrap shrink-0"
                  >
                    <SocialIcon id={link.id} className="h-4 w-4 text-[#795033]" />
                    <span>{link.label}</span>
                  </a>
                );
              }

              return (
                <span
                  key={link.id}
                  title={link.statusNote}
                  className="inline-flex min-h-[36px] items-center gap-2 text-[13.5px] font-normal text-[#665448]/75 whitespace-nowrap shrink-0"
                >
                  <SocialIcon id={link.id} className="h-4 w-4 text-[#B58A62]" />
                  <span>{link.label}</span>
                  <span className="sr-only">({link.statusNote})</span>
                </span>
              );
            })}
          </motion.div>
        </div>

        {/* Right Column: Editorial Portrait Frame Placeholder + Local Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE_SETTLE }}
          className="flex flex-col items-center lg:col-span-5 lg:items-end"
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
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt={`Portrait preview of ${PROFILE.fullName}`}
                  className="h-full w-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-6 text-center">
                  <OAMonogram size="lg" className="mb-4 border-[#D8C7B3] bg-[#FFFFFF]" />
                  <p className="font-[family-name:var(--font-heading)] text-[14px] font-semibold text-[#302016]">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-[1.5] text-[#665448]">
                    Portrait placeholder — replace with your photo
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Discreet Client-Side Photo Preview Control */}
          <div className="mt-5 flex w-full max-w-[330px] flex-col items-center gap-2 sm:max-w-[380px] lg:max-w-[400px]">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoSelect}
              className="sr-only"
              aria-label="Preview your own portrait photograph locally"
            />
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={triggerPicker}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#E5D7C6] bg-[#FFFFFF]/70 px-3.5 py-1.5 text-[12.5px] font-medium text-[#302016] transition-colors duration-200 hover:border-[#795033] hover:text-[#795033] cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>{previewUrl ? 'Change preview photo' : 'Preview your photo'}</span>
              </button>

              {previewUrl ? (
                <button
                  type="button"
                  onClick={handleClearPhoto}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium text-[#665448] transition-colors duration-200 hover:text-[#795033] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Reset</span>
                </button>
              ) : null}
            </div>
            <p className="text-center text-[11.5px] text-[#665448]">
              {uploadError
                ? uploadError
                : 'Local browser preview only — nothing is uploaded.'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
