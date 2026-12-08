import { useEffect } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-6 bg-deep-black/80 backdrop-blur-md"
    >
      <div className="max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-5 md:p-6 flex flex-col gap-5 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
              {project.categoryLabel}
            </span>
            <h3 id="modal-title" className="font-headline text-title-lg md:text-headline-md mt-0.5">
              {project.modalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="w-10 h-10 shrink-0 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center hover:border-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant h-56 sm:h-72 md:h-80">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.modalTitle}
            loading="eager"
            className="w-full h-full object-contain bg-slate-100"
          />
        </div>

        {project.additionalImages?.map((image) => (
          <div key={image.src} className="rounded-lg overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant">
            <ResilientImage
              src={image.src}
              alt={image.alt}
              fallbackTitle={project.modalTitle}
              loading="lazy"
              className="w-full h-auto object-contain bg-slate-100"
            />
          </div>
        ))}

        <div className="flex flex-col gap-3">
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.fullDesc}
          </p>
          <ul className="grid grid-cols-1 gap-2 pt-1">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
              >
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
          {project.modalTechStack && (
            <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
              {project.modalTechStack}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-lg font-semibold hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-all"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
