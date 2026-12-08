export function Footer() {
  return (
    <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant py-6 md:py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-wrap items-center justify-between gap-4">
        <p className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          © 2026 Indunil Dhanaranga. Engineered with precision.
        </p>
        <div className="flex items-center gap-3">
          <a
            href="https://www.linkedin.com/in/indunildhanaranga"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded transition-colors"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            LinkedIn
          </a>
          <a
            href="#hero"
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors whitespace-nowrap"
          >
            <span>Back to Top</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_upward
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
