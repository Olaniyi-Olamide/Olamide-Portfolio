'use client';

import { motion } from 'framer-motion';
import { Code2, Database, Layers, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { fadeUpVariant, staggerContainerVariant, VIEWPORT_ONCE } from '../lib/motion';
import { SectionHeader } from './ui/SectionHeader';

function SkillCategoryIcon({ id }: { id: string }) {
  const iconProps = {
    className: 'h-4.5 w-4.5 text-[#795033]',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'core-frontend':
      return <Code2 {...iconProps} />;
    case 'styling-ui':
      return <Layers {...iconProps} />;
    case 'data-state':
      return <Database {...iconProps} />;
    default:
      return <Wrench {...iconProps} />;
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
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
            eyebrow="Technical Stack"
            heading="Tools and technologies I work with."
            description="A focused toolkit for designing responsive layouts, structuring React and Next.js interfaces and collaborating cleanly across teams."
            headingId="skills-heading"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariant}
          className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2"
        >
          {SKILL_GROUPS.map((group) => (
            <motion.div
              key={group.id}
              variants={fadeUpVariant}
              className="border-t border-[#D8C7B3] pt-7"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#DECDB8] bg-[#F8F3EA]">
                  <SkillCategoryIcon id={group.id} />
                </span>
                <h3 className="text-[1.25rem] font-semibold tracking-[-0.015em] text-[#302016]">
                  {group.category}
                </h3>
              </div>

              <p className="mt-3 max-w-[50ch] text-[15px] leading-[1.65] text-[#665448]">
                {group.description}
              </p>

              {/* Clean unboxed technology list — zero pill clutter or fake percentages */}
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-[15px] font-medium text-[#302016]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-[#B58A62]"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
