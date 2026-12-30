'use client';

import { motion } from 'framer-motion';
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS, INTERESTS } from '../data/portfolio';
import { fadeUpVariant, staggerContainerVariant, VIEWPORT_ONCE } from '../lib/motion';
import { SectionHeader } from './ui/SectionHeader';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-[#E5D7C6] bg-[#EFE5D7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariant}
        >
          <SectionHeader
            scriptPhrase="Beyond the code."
            heading="Building with purpose, one line of code at a time."
            headingId="about-heading"
          />
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={fadeUpVariant}
            className="space-y-5 lg:col-span-7"
          >
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-[65ch] text-[16px] leading-[1.75] text-[#665448] sm:text-[16.5px]"
              >
                {'text' in paragraph ? (
                  paragraph.text
                ) : (
                  <>
                    {paragraph.beforeLink}
                    <a
                      href={paragraph.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#795033] underline decoration-[#BDA484] underline-offset-4 transition-colors hover:text-[#302016] hover:decoration-[#795033]"
                    >
                      {paragraph.linkText}
                    </a>
                    {paragraph.afterLink}
                  </>
                )}
              </p>
            ))}

            <div className="border-t border-[#DECDB8] pt-6">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#795033]">
                Areas of Interest
              </p>
              <p className="mt-3 text-[15px] leading-[1.85] text-[#302016]">
                {INTERESTS.map((interest, idx) => (
                  <span key={interest}>
                    <span>{interest}</span>
                    {idx < INTERESTS.length - 1 ? (
                      <span aria-hidden="true" className="mx-2.5 text-[#B58A62]">
                        ·
                      </span>
                    ) : null}
                  </span>
                ))}
              </p>
            </div>
          </motion.div>

          {/* Factual Highlights Column */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainerVariant}
            className="lg:col-span-5"
          >
            <div className="divide-y divide-[#DECDB8] border-y border-[#DECDB8]">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <motion.div key={item.id} variants={fadeUpVariant} className="py-6">
                  <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#795033]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-heading)] text-[1.25rem] font-semibold leading-[1.3] text-[#302016]">
                    {item.valueLinkText && item.valueLinkUrl ? (
                      <>
                        {item.value.replace(item.valueLinkText, '')}
                        <a
                          href={item.valueLinkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[#BDA484] underline-offset-4 transition-colors hover:text-[#795033] hover:decoration-[#795033]"
                        >
                          {item.valueLinkText}
                        </a>
                      </>
                    ) : (
                      item.value
                    )}
                  </p>
                  <p className="mt-1 text-[15px] text-[#665448]">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
