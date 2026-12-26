'use client';

import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { fadeUpVariant, VIEWPORT_ONCE } from '../lib/motion';
import { SectionHeader } from './ui/SectionHeader';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#F8F3EA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariant}
        >
          <SectionHeader
            scriptPhrase="My journey."
            heading="Experience and growth."
            headingId="experience-heading"
          />
        </motion.div>

        <div className="mt-14 space-y-12">
          {EXPERIENCES.map((experience) => (
            <motion.article
              key={experience.id}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={fadeUpVariant}
              className="grid grid-cols-1 gap-8 border-t border-[#E5D7C6] pt-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left Timeline Metadata Column */}
              <div className="lg:col-span-4">
                <p className="text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#795033]">
                  {experience.duration}
                </p>
                <h3 className="mt-2 text-[1.65rem] font-semibold tracking-[-0.02em] text-[#302016]">
                  <a
                    href={experience.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-transparent underline-offset-4 transition-colors hover:text-[#795033] hover:decoration-[#B58A62] focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#795033] focus-visible:decoration-[#B58A62]"
                    aria-label={`${experience.company} official website (opens in a new tab)`}
                  >
                    {experience.company}
                  </a>
                </h3>
                <p className="mt-1 text-[15.5px] font-medium text-[#302016]">
                  {experience.role}
                </p>

                <div className="mt-4 space-y-1.5 text-[14.5px] text-[#665448]">
                  <p className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-[#B58A62]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{experience.industry}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#B58A62]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{experience.location}</span>
                  </p>
                </div>
              </div>

              {/* Right Contributions Column */}
              <div className="rounded-lg border border-[#E5D7C6] bg-[#FFFFFF] p-7 sm:p-9 lg:col-span-8">
                <p className="text-[16px] leading-[1.7] text-[#665448]">
                  {experience.summary}
                </p>

                <h4 className="mt-7 text-[12.5px] font-semibold tracking-[0.14em] uppercase text-[#795033]">
                  What I Worked On &amp; Learned
                </h4>

                <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {experience.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-[#302016]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58A62]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
