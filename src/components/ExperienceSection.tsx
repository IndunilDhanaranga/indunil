import { EXPERIENCES } from '../data/portfolioData';
import { RevealSection } from './RevealSection';

export function ExperienceSection() {
  return (
    <RevealSection
      id="experience"
      className="py-section-mobile md:py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg"
    >
      <div className="flex flex-col gap-2 md:gap-3 mb-8 md:mb-12">
        <span className="font-label text-label-md text-light-primary dark:text-dark-primary uppercase tracking-widest">
          Career Trajectory
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Experience &amp; Education
        </h2>
      </div>

      <div className="relative pl-6 md:pl-8 border-l border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-5 md:gap-8">
        {EXPERIENCES.map((item) => {
          const dotColorClass =
            item.dotTone === 'primary'
              ? 'bg-light-primary dark:bg-dark-primary'
              : item.dotTone === 'violet'
                ? 'bg-electric-violet'
                : 'bg-light-outline dark:bg-dark-outline';

          const periodColorClass =
            item.dotTone === 'primary'
              ? 'text-light-primary dark:text-dark-primary'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant';

          return (
            <div
              key={item.id}
              className="relative rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 md:p-6"
            >
              <span
                className={`absolute -left-[33px] md:-left-[41px] top-6 md:top-7 w-4 h-4 rounded-full ${dotColorClass} ring-4 ring-light-surface dark:ring-dark-surface`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-headline text-title-lg">{item.title}</h3>
                <span className={`font-label text-label-md ${periodColorClass}`}>
                  {item.period}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </RevealSection>
  );
}
