import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Image, X } from 'lucide-react';
import { useEffect } from 'react';
import { modalBackdropVariant, modalPanelVariant } from '../lib/motion';
import type { ProjectItem } from '../types/portfolio';
import { ActionButton, ActionLink } from './ui/ActionButton';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={modalBackdropVariant}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#302016]/45 p-4 sm:p-6"
        >
          <motion.div
            variants={modalPanelVariant}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E5D7C6] bg-[#FFFFFF] p-6 sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5D7C6] bg-[#F8F3EA] text-[#302016] transition-colors hover:border-[#795033] hover:text-[#795033] cursor-pointer sm:right-6 sm:top-6"
            >
              <X className="h-4.5 w-4.5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <div className="pr-12">
              <p className="text-[12.5px] font-medium text-[#665448]">
                <span className="tabular-nums text-[#795033]">{project.indexLabel}.</span>{' '}
                <span>{project.category}</span>
                <span aria-hidden="true" className="mx-2 text-[#B58A62]">·</span>
                <span>{project.period}</span>
              </p>

              <h3
                id="project-modal-title"
                className="mt-2.5 text-[1.5rem] sm:text-[1.8rem] font-semibold leading-[1.2] tracking-[-0.02em] text-[#302016]"
              >
                {project.title}
              </h3>
            </div>

            {/* Preview Frame */}
            <div
              className={`mt-6 flex min-h-[170px] flex-col items-center justify-center rounded-md border border-[#E5D7C6] p-6 text-center ${
                project.previewStyle === 'grid'
                  ? 'preview-blueprint-grid'
                  : project.previewStyle === 'dots'
                    ? 'preview-blueprint-dots'
                    : 'bg-[#EFE5D7]'
              }`}
            >
              <span className="mb-2.5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C7B3] bg-[#FFFFFF] text-[#795033]">
                <Image className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[14px] font-semibold text-[#302016]">
                {project.previewLabel}
              </p>
              <p className="mt-1 max-w-[42ch] text-[12.5px] leading-[1.55] text-[#665448]">
                {project.previewCaption}
              </p>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#795033]">
                  Overview
                </h4>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#665448]">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#795033]">
                  Key Features
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#302016]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B58A62]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#795033]">
                  Technologies
                </h4>
                <p className="mt-2 text-[14.5px] text-[#302016]">
                  {project.technologies.map((tech, idx) => (
                    <span key={tech}>
                      <span className="font-medium">{tech}</span>
                      {idx < project.technologies.length - 1 ? (
                        <span aria-hidden="true" className="mx-2 text-[#B58A62]">·</span>
                      ) : null}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5D7C6] pt-6">
              <div className="flex flex-wrap items-center gap-3">
                {project.repoUrl ? (
                  <ActionLink
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                  >
                    <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>View Repository</span>
                  </ActionLink>
                ) : (
                  <span className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#E5D7C6] bg-[#F8F3EA] px-4 py-2 text-[13px] text-[#665448]">
                    <Github className="h-4 w-4 text-[#B58A62]" strokeWidth={1.6} aria-hidden="true" />
                    <span>
                      {project.kind === 'internship-highlight'
                        ? 'Private company repository'
                        : 'Repository link pending'}
                    </span>
                  </span>
                )}

                {project.liveUrl ? (
                  <ActionLink
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                  >
                    <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Live Demo</span>
                  </ActionLink>
                ) : (
                  <span className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#E5D7C6] bg-[#F8F3EA] px-4 py-2 text-[13px] text-[#665448]">
                    <ExternalLink className="h-4 w-4 text-[#B58A62]" strokeWidth={1.6} aria-hidden="true" />
                    <span>
                      {project.kind === 'internship-highlight'
                        ? 'Internal product'
                        : 'Live demo pending'}
                    </span>
                  </span>
                )}
              </div>

              <ActionButton type="button" variant="ghost" size="sm" onClick={onClose}>
                Close
              </ActionButton>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
