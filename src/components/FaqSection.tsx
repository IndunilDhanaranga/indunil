import { FAQ_ITEMS } from '../data/seoContent';
import { RevealSection } from './RevealSection';

export function FaqSection() {
  return (
    <RevealSection
      id="faq"
      className="py-section-mobile md:py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg"
    >
      <div className="flex flex-col gap-2 md:gap-3 mb-8 md:mb-10">
        <span className="font-label text-label-md text-light-primary dark:text-dark-primary uppercase tracking-widest">
          Quick Answers
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          About Indunil and Selected Systems
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.question}
            className="group rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container/75 border border-light-outline-variant dark:border-dark-outline-variant px-5 md:px-6"
          >
            <summary className="cursor-pointer list-none py-4 font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
              <span className="flex items-center justify-between gap-4">
                {item.question}
                <span className="material-symbols-outlined text-light-primary dark:text-dark-primary transition-transform group-open:rotate-45" aria-hidden="true">
                  add
                </span>
              </span>
            </summary>
            <p className="pb-5 max-w-4xl font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </RevealSection>
  );
}
