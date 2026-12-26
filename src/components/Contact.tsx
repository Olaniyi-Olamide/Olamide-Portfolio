'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { fadeUpVariant, VIEWPORT_ONCE } from '../lib/motion';
import { ActionButton, ActionLink } from './ui/ActionButton';
import { ScriptAccent } from './ui/ScriptAccent';
import { SocialIcon } from './ui/SocialIcon';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2400);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F8F3EA] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariant}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[12.5px] font-semibold tracking-[0.16em] uppercase text-[#665448]">
            Get In Touch
          </p>

          <ScriptAccent
            phrase="Let's create something meaningful."
            size="contact"
            className="mt-4"
          />

          <h2
            id="contact-heading"
            className="mt-3 text-[2.05rem] sm:text-[2.55rem] font-semibold leading-[1.15] tracking-[-0.025em] text-[#302016]"
          >
            {PROFILE.contactPrompt}
          </h2>

          <p className="mx-auto mt-4 max-w-[54ch] text-[16px] sm:text-[17px] leading-[1.7] text-[#665448]">
            {PROFILE.contactDescription}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <ActionLink href={`mailto:${PROFILE.email}`} variant="primary" size="md">
              <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Send an Email</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </ActionLink>

            <ActionButton
              type="button"
              variant="secondary"
              size="md"
              onClick={handleCopyEmail}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#795033]" strokeWidth={2} aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy Email Address</span>
                </>
              )}
            </ActionButton>
          </div>

          <p className="mt-5 text-[14.5px] font-medium text-[#795033]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="underline decoration-[#D8C7B3] underline-offset-4 transition-colors hover:text-[#302016] hover:decoration-[#795033]"
            >
              {PROFILE.email}
            </a>
          </p>

          {/* Direct Links Directory */}
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#E5D7C6] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_LINKS.map((link) => {
              const content = (
                <div className="flex flex-col items-center text-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5D7C6] bg-[#FFFFFF] text-[#795033] transition-colors duration-200 group-hover:border-[#795033] group-hover:text-[#302016]">
                    <SocialIcon id={link.id} className="h-4 w-4" />
                  </span>
                  <span className="mt-3 text-[14.5px] font-semibold text-[#302016]">
                    {link.label}
                  </span>
                  <span className="mt-0.5 text-[13px] text-[#665448] truncate max-w-full">
                    {link.id === 'email' ? PROFILE.email : link.handle}
                  </span>
                </div>
              );

              if (link.url) {
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target={link.id === 'email' ? undefined : '_blank'}
                    rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="group rounded-md p-3 transition-colors duration-200 hover:bg-[#EFE5D7]/60"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={link.id}
                  title={link.statusNote}
                  className="rounded-md p-3 opacity-80"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
