'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolio';
import { fadeUpVariant, staggerContainerVariant, VIEWPORT_ONCE } from '../lib/motion';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeader } from './ui/SectionHeader';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectPreviewFrame({ project, className = '' }: { project: ProjectItem; className?: string }) {
  return (
    <div
      className={`relative min-h-[260px] overflow-hidden bg-[#111111] ${className}`.trim()}
    >
      <img
        src={project.previewImage}
        alt={`Screenshot of ${project.title}`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-contain object-center"
      />
    </div>
  );
}

function ProjectMetaRow({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#665448]">
      <span className="tabular-nums text-[#795033]">{project.indexLabel}.</span>
      <span>{project.category}</span>
      <span aria-hidden="true" className="text-[#B58A62]">·</span>
      <span>{project.period}</span>
    </div>
  );
}

function ProjectTechLine({ technologies }: { technologies: string[] }) {
  return (
    <p className="text-[13.5px] leading-[1.6] text-[#665448]">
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
        className="inline-flex min-h-[38px] items-center gap-1.5 text-[14px] font-semibold text-[#795033] transition-colors duration-200 hover:text-[#302016] cursor-pointer whitespace-nowrap"
      >
        <span>
          {project.kind === 'internship-highlight'
            ? 'Read highlights'
            : project.kind === 'website-project'
              ? 'See my contributions'
              : 'Inspect slot details'}
        </span>
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      </button>

      <div className="flex items-center gap-4 text-[13px]">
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
            <span>
              {project.kind === 'internship-highlight'
                ? 'Private repo'
                : project.kind === 'website-project'
                  ? 'Private repository'
                  : 'Repo pending'}
            </span>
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
            <span>
              {project.kind === 'internship-highlight'
                ? 'Internal app'
                : project.kind === 'website-project'
                  ? 'Demo not provided'
                  : 'Demo pending'}
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const collapseButtonTopRef = useRef<number | null>(null);
  const visibleProjects = showAllProjects ? PROJECTS : PROJECTS.slice(0, 3);

  useLayoutEffect(() => {
    const previousTop = collapseButtonTopRef.current;
    if (showAllProjects || previousTop === null) return;

    collapseButtonTopRef.current = null;
    const button = toggleButtonRef.current;
    if (!button) return;

    const topDelta = button.getBoundingClientRect().top - previousTop;
    if (Math.abs(topDelta) > 1) {
      window.scrollBy({ top: topDelta, behavior: 'instant' });
    }
  }, [showAllProjects]);

  const toggleProjects = () => {
    if (showAllProjects) {
      collapseButtonTopRef.current =
        toggleButtonRef.current?.getBoundingClientRect().top ?? null;
      setShowAllProjects(false);
      return;
    }

    setShowAllProjects(true);
  };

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
            description="A collection of projects where I've explored ideas, solved problems, and brought designs to life."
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
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={index < 3 ? undefined : 'visible'}
              animate={index < 3 ? undefined : 'visible'}
              variants={fadeUpVariant}
              className="group grid grid-cols-1 overflow-hidden rounded-lg border border-[#E5D7C6] bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B58A62] lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left lg:col-span-5 cursor-pointer"
                aria-label={`View details for ${project.title}`}
              >
                <ProjectPreviewFrame
                  project={project}
                  className="h-full min-h-[260px] border-b border-[#E5D7C6] lg:border-b-0 lg:border-r"
                />
              </button>

              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                <div>
                  <ProjectMetaRow project={project} />
                  <h3 className="mt-3 text-[1.5rem] sm:text-[1.75rem] font-semibold leading-[1.22] tracking-[-0.02em] text-[#302016]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left transition-colors duration-200 hover:text-[#795033] cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="mt-3 line-clamp-2 max-w-[60ch] text-[15.5px] leading-[1.68] text-[#665448]">
                    {project.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.contributions.slice(0, 2).map((contribution) => (
                      <li
                        key={contribution}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#665448]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#795033]"
                        />
                        <span className="line-clamp-2">{contribution}</span>
                      </li>
                    ))}
                    {project.contributions.length > 2 ? (
                      <li>
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-[13px] font-medium text-[#795033] transition-colors hover:text-[#302016] cursor-pointer"
                          aria-label={`View all ${project.contributions.length} contributions for ${project.title}`}
                        >
                          +{project.contributions.length - 2} more contributions
                        </button>
                      </li>
                    ) : null}
                  </ul>

                  <div className="mt-5">
                    <ProjectTechLine technologies={project.technologies} />
                  </div>
                </div>

                <ProjectCardFooter
                  project={project}
                  onSelect={() => onSelectProject(project)}
                />
              </div>
            </motion.article>
          ))}
        </motion.div>

        {PROJECTS.length > 3 ? (
          <div className="mt-8 flex justify-center">
            <button
              ref={toggleButtonRef}
              type="button"
              onClick={toggleProjects}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#D8C7B3] px-5 py-2 text-[14px] font-semibold text-[#795033] transition-colors duration-200 hover:border-[#795033] hover:bg-[#EFE5D7] hover:text-[#302016] cursor-pointer"
              aria-expanded={showAllProjects}
            >
              {showAllProjects
                ? 'Show fewer projects'
                : 'Show all projects'}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
