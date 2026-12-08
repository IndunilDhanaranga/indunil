import { HERO_METRICS, PORTRAIT_IMAGE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { RevealSection } from './RevealSection';

export function AboutSection() {
  return (
    <RevealSection
      id="about"
      className="py-section-mobile md:py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-xl items-center">
        <div className="lg:col-span-5">
          <div className="relative rounded-xl p-1 bg-gradient-to-br from-neon-cyan via-electric-violet to-gunmetal shadow-[0_0_40px_rgba(0,229,255,0.18)]">
            <div className="rounded-lg overflow-hidden bg-light-surface-container dark:bg-dark-surface-container h-72 md:h-[460px]">
              <ResilientImage
                src={PORTRAIT_IMAGE}
                alt="Portrait of Indunil Dhanaranga, Software Engineer"
                fallbackTitle="Indunil Dhanaranga"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-5 md:gap-6">
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary uppercase tracking-widest">
            About Me
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Building reliable systems for complex business workflows.
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            I’m a software engineer and team lead at Fochant Technologies in Sri Lanka. I work mainly
            with Laravel and PHP on a multi-tenant SaaS ERP platform. My work includes business setup,
            marketplace operations, company-specific workflows, commissions, inventory, purchasing,
            reporting and production support.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm sm:gap-gutter-lg pt-2 md:pt-4">
            {HERO_METRICS.map((metric) => {
              const valueClass =
                metric.tone === 'primary'
                  ? 'text-light-primary dark:text-dark-primary'
                  : metric.tone === 'secondary'
                    ? 'text-light-secondary dark:text-dark-on-secondary-container'
                    : 'text-light-on-surface dark:text-dark-on-surface';

              return (
                <div
                  key={metric.label}
                  className="rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant dark:border-dark-outline-variant p-3 sm:p-5 flex flex-col gap-1 text-center sm:text-left"
                >
                  <span className={`font-headline text-title-lg sm:text-headline-lg ${valueClass}`}>
                    {metric.value}
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {metric.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
