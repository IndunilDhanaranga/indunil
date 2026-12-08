import { SKILL_GROUPS } from '../data/portfolioData';
import { RevealSection } from './RevealSection';

export function SkillsSection() {
  return (
    <RevealSection
      id="skills"
      className="py-section-mobile md:py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg"
    >
      <div className="flex flex-col gap-2 md:gap-3 mb-8 md:mb-12">
        <span className="font-label text-label-md text-light-primary dark:text-dark-primary uppercase tracking-widest">
          Capabilities
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Technical Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
        {SKILL_GROUPS.map((group) => {
          const isViolet = group.accentTone === 'violet';
          const iconTextClass = isViolet
            ? 'text-light-secondary dark:text-dark-on-secondary-container'
            : 'text-light-primary dark:text-dark-primary';

          return (
            <article
              key={group.id}
              className="h-full rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 md:p-6 flex flex-col gap-5"
            >
              <div className="flex items-center gap-3">
                <span className={`material-symbols-outlined ${iconTextClass}`} aria-hidden="true">
                  {group.icon}
                </span>
                <h3 className="font-headline text-title-lg">{group.title}</h3>
              </div>

              <ul className="flex flex-col gap-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant border-l-2 border-light-primary/50 dark:border-dark-primary/50 pl-3"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </RevealSection>
  );
}
