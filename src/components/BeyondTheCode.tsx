'use client';

import { motion } from 'framer-motion';
import { PRINCIPLES } from '../data/portfolio';
import { fadeUpVariant, staggerContainerVariant, VIEWPORT_ONCE } from '../lib/motion';
import { SectionHeader } from './ui/SectionHeader';

export function BeyondTheCode() {
  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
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
            eyebrow="How I Work"
            heading="Qualities that shape my work."
            description="A few practical habits I try to bring to every interface, pull request and collaboration."
            headingId="principles-heading"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariant}
          className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRINCIPLES.map((principle) => (
            <motion.div
              key={principle.id}
              variants={fadeUpVariant}
              className="border-t border-[#D8C7B3] pt-6"
            >
              <p className="text-[13px] font-semibold tabular-nums tracking-[0.06em] text-[#795033]">
                {principle.indexLabel}.
              </p>
              <h3 className="mt-2.5 text-[1.2rem] font-semibold tracking-[-0.015em] text-[#302016]">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.68] text-[#665448]">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
