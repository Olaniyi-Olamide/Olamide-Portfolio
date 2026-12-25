import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Image } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { fadeUpVariant, staggerContainerVariant, VIEWPORT_ONCE } from '../lib/motion';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeader } from './ui/SectionHeader';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectPreviewFrame({ project, className = '' }: { project: ProjectItem; className?: string }) {
  if (project.previewStyle === 'editorial') {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-[#EFE5D7] p-7 sm:p-8 ${className}`.trim()}
      >
        <div className="flex items-center justify-between text-[12px] font-medium tracking-[0.12em] uppercase text-[#795033]">
          <span>Myxellia</span>
          <span>SIWES · 12 Weeks</span>
        </div>

        <div className="my-8 space-y-2.5">
          <div className="h-[1px] w-16 bg-[#795033]/50" />
          <p className="font-[family-name:var(--font-heading)] text-[1.5rem] sm:text-[1.75rem] font-semibold tracking-[-0.02em] leading-[1.2] text-[#302016]">
            Property technology frontend work in Lagos.
          </p>
          <p className="max-w-[38ch] text-[13.5px] leading-[1.6] text-[#665448]">
            {project.previewCaption}
          </p>
        </div>

        <div className="flex items-center gap-3 border-t border-[#DECDB8] pt-4 text-[12.5px] text-[#665448]">
          <span>Figma to Code</span>
          <span aria-hidden="true" className="text-[#B58A62]">·</span>
          <span>Email Templates</span>
          <span aria-hidden="true" className="text-[#B58A62]">·</span>
          <span>PR Reviews</span>
        </div>
      </div>
    );
  }

  const patternClass =
    project.previewStyle === 'grid'
      ? 'preview-blueprint-grid'
      : project.previewStyle === 'dots'
        ? 'preview-blueprint-dots'
        : 'bg-[#F3ECE1]';

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden p-8 text-center ${patternClass} ${className}`.trim()}
    >
      <div className="flex flex-col items-center">
        <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C7B3] bg-[#FFFFFF]/85 text-[#795033]">
          <Image className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <p className="font-[family-name:var(--font-heading)] text-[13.5px] font-semibold text-[#302016]">
          {project.previewLabel}
        </p>
        <p className="mt-1 max-w-[28ch] text-[12px] leading-[1.5] text-[#665448]">
          {project.previewCaption}
        </p>
      </div>
    </div>
  );
}

function ProjectMetaRow({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-medium text-[#665448]">
      <span className="tabular-nums text-[#795033]">{project.indexLabel}.</span>
      <span>{project.category}</span>
      <span aria-hidden="true" className="text-[#B58A62]">·</span>
      <span>{project.period}</span>
    </div>
  );
}

function ProjectTechLine({ technologies }: { technologies: string[] }) {
  return (
    <p className="text-[13px] leading-[1.6] text-[#665448]">
      {technologies.map((tech, idx) => (
        <span key={tech}>
          <span className="font-medium text-[#302016]">{tech}</span>
          {idx < technologies.length - 1 ? (
            <span aria-hidden="true" className="mx-2 text-[#B58A62]">·</span>
          ) : null}
        </span>
      ))}
    </p>
  );
}

function ProjectCardFooter({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: () => void;
}) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5D7C6] pt-4">
      <button
        type="button"
        onClick={onSelect}
        className="inline-flex min-h-[38px] items-center gap-1.5 text-[13.5px] font-semibold text-[#795033] transition-colors duration-200 hover:text-[#302016] cursor-pointer whitespace-nowrap"
      >
        <span>{project.kind === 'internship-highlight' ? 'Read highlights' : 'Inspect slot details'}</span>
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      </button>

      <div className="flex items-center gap-4 text-[12.5px]">
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#302016] transition-colors hover:text-[#795033] whitespace-nowrap"
          >
            <Github className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[#665448]/75 whitespace-nowrap">
            <Github className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>{project.kind === 'internship-highlight' ? 'Private repo' : 'Repo pending'}</span>
          </span>
        )}

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#302016] transition-colors hover:text-[#795033] whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Live demo</span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[#665448]/75 whitespace-nowrap">
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>{project.kind === 'internship-highlight' ? 'Internal app' : 'Demo pending'}</span>
          </span>
        )}
      </div>
    </div>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [featured, slotOne, slotTwo, slotThree] = PROJECTS;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
            scriptPhrase="Selected work."
            heading="Things I've been building."
            description="A highlight from my internship placement alongside clearly marked editable project slots ready for future case studies, screenshots and links."
            headingId="projects-heading"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainerVariant}
          className="mt-14 space-y-8"
        >
          {/* Row 1: Featured Myxellia Internship Highlight */}
          {featured ? (
            <motion.article
              variants={fadeUpVariant}
              className="group grid grid-cols-1 overflow-hidden rounded-lg border border-[#E5D7C6] bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B58A62] lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => onSelectProject(featured)}
                className="text-left lg:col-span-5 cursor-pointer"
                aria-label={`View details for ${featured.title}`}
              >
                <ProjectPreviewFrame
                  project={featured}
                  className="h-full min-h-[260px] border-b border-[#E5D7C6] lg:border-b-0 lg:border-r"
                />
              </button>

              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                <div>
                  <ProjectMetaRow project={featured} />
                  <h3 className="mt-3 text-[1.45rem] sm:text-[1.7rem] font-semibold leading-[1.22] tracking-[-0.02em] text-[#302016]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(featured)}
                      className="text-left transition-colors duration-200 hover:text-[#795033] cursor-pointer"
                    >
                      {featured.title}
                    </button>
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.68] text-[#665448]">
                    {featured.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {featured.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#665448]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#795033]"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5">
                    <ProjectTechLine technologies={featured.technologies} />
                  </div>
                </div>

                <ProjectCardFooter
                  project={featured}
                  onSelect={() => onSelectProject(featured)}
                />
              </div>
            </motion.article>
          ) : null}

          {/* Row 2: Asymmetric Pair of Editable Project Slots */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {[slotOne, slotTwo].map((project, idx) =>
              project ? (
                <motion.article
                  key={project.id}
                  variants={fadeUpVariant}
                  className={`group flex flex-col overflow-hidden rounded-lg border border-[#E5D7C6] bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B58A62] ${
                    idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="w-full text-left cursor-pointer"
                    aria-label={`Inspect ${project.title}`}
                  >
                    <ProjectPreviewFrame
                      project={project}
                      className="min-h-[220px] border-b border-[#E5D7C6]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                    <div>
                      <ProjectMetaRow project={project} />
                      <h3 className="mt-3 text-[1.3rem] sm:text-[1.45rem] font-semibold leading-[1.25] tracking-[-0.02em] text-[#302016]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left transition-colors duration-200 hover:text-[#795033] cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.68] text-[#665448]">
                        {project.summary}
                      </p>
                      <div className="mt-4">
                        <ProjectTechLine technologies={project.technologies} />
                      </div>
                    </div>

                    <ProjectCardFooter
                      project={project}
                      onSelect={() => onSelectProject(project)}
                    />
                  </div>
                </motion.article>
              ) : null
            )}
          </div>

          {/* Row 3: Horizontal Reversed Editable Slot */}
          {slotThree ? (
            <motion.article
              variants={fadeUpVariant}
              className="group grid grid-cols-1 overflow-hidden rounded-lg border border-[#E5D7C6] bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B58A62] lg:grid-cols-12"
            >
              <div className="order-2 flex flex-col justify-between p-7 sm:p-9 lg:order-1 lg:col-span-7">
                <div>
                  <ProjectMetaRow project={slotThree} />
                  <h3 className="mt-3 text-[1.35rem] sm:text-[1.55rem] font-semibold leading-[1.24] tracking-[-0.02em] text-[#302016]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(slotThree)}
                      className="text-left transition-colors duration-200 hover:text-[#795033] cursor-pointer"
                    >
                      {slotThree.title}
                    </button>
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-[14.5px] sm:text-[15px] leading-[1.68] text-[#665448]">
                    {slotThree.summary}
                  </p>
                  <div className="mt-5">
                    <ProjectTechLine technologies={slotThree.technologies} />
                  </div>
                </div>

                <ProjectCardFooter
                  project={slotThree}
                  onSelect={() => onSelectProject(slotThree)}
                />
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(slotThree)}
                className="order-1 text-left lg:order-2 lg:col-span-5 cursor-pointer"
                aria-label={`Inspect ${slotThree.title}`}
              >
                <ProjectPreviewFrame
                  project={slotThree}
                  className="h-full min-h-[220px] border-b border-[#E5D7C6] lg:border-b-0 lg:border-l"
                />
              </button>
            </motion.article>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
