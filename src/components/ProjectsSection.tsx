import { useState } from 'react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { RevealSection } from './RevealSection';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { value: ProjectCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'saas', label: 'Enterprise SaaS' },
  { value: 'cloud', label: 'Cloud Platform' },
  { value: 'web', label: 'Web Experience' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <RevealSection
      id="projects"
      className="py-section-mobile md:py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg"
    >
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8 md:mb-12">
        <div className="flex flex-col gap-2 md:gap-3">
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary uppercase tracking-widest">
            Selected Work
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Production Systems &amp; Platforms
          </h2>
        </div>

        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option.value)}
                className={`px-4 py-2 rounded font-body text-label-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                  isSelected
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-neon-cyan'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
        {filteredProjects.map((project) => {
          const categoryToneClass =
            project.accentTone === 'violet'
              ? 'text-light-secondary dark:text-electric-violet'
              : 'text-light-primary dark:text-dark-primary';

          return (
            <article
              key={project.id}
              className="h-full rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant dark:border-dark-outline-variant p-4 md:p-5 flex flex-col justify-between gap-4 hover:border-neon-cyan transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-4">
                <div className="relative rounded-md overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant h-44 md:h-48 group">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-contain bg-slate-100 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-deep-black/70 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="px-4 py-2 rounded bg-neon-cyan text-deep-black font-body font-semibold text-label-lg hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      View Project
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className={`font-label text-label-md ${categoryToneClass}`}>
                    {project.categoryLabel}
                  </span>
                  <h3 className="font-headline text-title-lg">{project.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {project.shortDesc}
                  </p>
                </div>
              </div>

              <footer className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3">
                {project.techStack && (
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {project.techStack}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="font-body text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded px-1"
                >
                  Inspect
                </button>
              </footer>
            </article>
          );
        })}
      </div>
    </RevealSection>
  );
}
