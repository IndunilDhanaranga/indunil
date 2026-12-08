import { type AccentColor } from '../data/portfolioData';
import { ParticleCanvas } from './ParticleCanvas';

interface HeroSectionProps {
  isDark: boolean;
  accentColor: AccentColor;
}

export function HeroSection({ isDark, accentColor }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="min-h-[calc(100vh-4rem)] md:min-h-screen flex items-center relative overflow-hidden py-8 md:py-section"
    >
      <ParticleCanvas isDark={isDark} accentColor={accentColor} />

      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center relative z-10">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col gap-5 md:gap-6">
          <div className="w-fit">
            <span
              className="inline-flex items-center gap-2 px-3 md:px-3.5 py-1 md:py-1.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container border border-light-primary/30 dark:border-dark-primary/30 text-light-on-primary-container dark:text-dark-on-primary-container"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">location_on</span>
              <span className="font-label text-label-md">Based in Sri Lanka</span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg chrome-gradient-text text-balance">
            Indunil Dhanaranga
          </h1>

          <div className="flex items-center gap-3 min-h-[36px]">
            <p className="font-headline text-title-lg md:text-headline-md text-light-primary dark:text-dark-on-surface">
              Software Engineer · Team Lead
            </p>
          </div>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            I work on Fochant’s multi-tenant ERP platform and the business systems built around it.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <a
              href="#projects"
              className="metallic-sweep w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-lg font-semibold whitespace-nowrap shadow-[0_0_24px_rgba(0,229,255,0.32)] hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-transform duration-state-change ease-state-change"
            >
              <span>View My Work</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-surface-container dark:bg-dark-surface-container/80 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-label-lg font-semibold whitespace-nowrap hover:border-neon-cyan hover:text-neon-cyan active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-state-change ease-state-change"
            >
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        {/* Right Column: Role and technical focus */}
        <div
          className="lg:col-span-5 hidden lg:flex items-center justify-center relative min-h-[420px]"
        >
          <div
            className="ring-orbit absolute w-80 h-80 rounded-full border border-dashed border-light-primary/30 dark:border-dark-primary/30"
            aria-hidden="true"
          />
          <div
            className="absolute w-64 h-64 rounded-full border border-electric-violet/30"
            aria-hidden="true"
          />

          <div className="shape-3d relative w-72 rounded-xl bg-light-surface-container/80 dark:bg-dark-surface-container/80 backdrop-blur-2xl border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-[0_24px_64px_rgba(0,0,0,0.45)] flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                FOCHANT TECHNOLOGIES
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  ROLE
                </span>
                <span className="font-headline text-label-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Software Engineer
                </span>
              </div>
              <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                  LEVEL
                </span>
                <span className="font-headline text-title-lg tabular-nums text-light-primary dark:text-dark-primary">
                  Level 3
                </span>
              </div>
            </div>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3 flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                PRIMARY STACK
              </span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                Laravel · PHP · MySQL · PostgreSQL
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors"
      >
        <span className="font-label text-label-md uppercase tracking-widest">Scroll</span>
        <span className="material-symbols-outlined text-[20px] animate-bounce" aria-hidden="true">
          keyboard_arrow_down
        </span>
      </a>
    </section>
  );
}
