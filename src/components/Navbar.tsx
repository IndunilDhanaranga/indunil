import { useEffect, useState } from 'react';
import type { AccentColor } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  accentColor: AccentColor;
  onSelectAccent: (color: AccentColor) => void;
}

const ACCENT_OPTIONS: { id: AccentColor; label: string; swatch: string }[] = [
  { id: 'cyan', label: 'Cyan', swatch: '#00E5FF' },
  { id: 'violet', label: 'Violet', swatch: '#A78BFA' },
  { id: 'emerald', label: 'Emerald', swatch: '#34D399' },
  { id: 'rose', label: 'Rose', swatch: '#FB7185' },
];

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'faq', label: 'FAQ' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ isDark, onToggleTheme, accentColor, onSelectAccent }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/70 bg-light-surface/85 dark:bg-dark-surface/80 backdrop-blur-xl">
      <nav
        className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 md:h-20 flex items-center justify-between gap-4 md:gap-6"
        aria-label="Primary navigation"
      >
        {/* Brand Lockup */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 md:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded shrink-0"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center group-hover:border-neon-cyan transition-colors duration-state-change">
            <span className="font-headline text-title-md text-light-primary dark:text-dark-primary">
              ID
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface leading-tight whitespace-nowrap">
              Indunil Dhanaranga
            </span>
            <span className="hidden md:block font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
              Software Engineer · L3
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded px-1 py-0.5 ${
                  isActive
                    ? 'text-light-primary dark:text-dark-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => setAppearanceOpen((open) => !open)}
              aria-label="Choose accent color"
              aria-expanded={appearanceOpen}
              aria-controls="accent-color-menu"
              className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded bg-light-surface-container dark:bg-dark-surface-container/80 border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
                palette
              </span>
            </button>

            {appearanceOpen && (
              <div
                id="accent-color-menu"
                className="absolute right-0 top-full mt-2 z-50 w-56 rounded-lg bg-light-surface dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-xl"
              >
                <p className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Accent color
                </p>
                {/* <p className="mt-1 mb-3 font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Choose portfolio color
                </p> */}
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Accent color">
                  {ACCENT_OPTIONS.map((option) => {
                    const isSelected = accentColor === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          onSelectAccent(option.id);
                          setAppearanceOpen(false);
                        }}
                        aria-pressed={isSelected}
                        className="flex items-center gap-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant px-2.5 py-2 text-left font-body text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-black/15 dark:border-white/20"
                          style={{ backgroundColor: option.swatch }}
                          aria-hidden="true"
                        />
                        {option.label}
                        {isSelected && <span className="sr-only">selected</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded bg-light-surface-container dark:bg-dark-surface-container/80 border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <a
            href="#contact"
            className="metallic-sweep inline-flex items-center justify-center gap-1.5 md:gap-2 h-9 md:h-10 px-3.5 md:px-5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-lg font-semibold whitespace-nowrap shrink-0 shadow-[0_0_20px_rgba(0,229,255,0.28)] hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-transform duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-[16px] md:text-[18px]" aria-hidden="true">
              bolt
            </span>
            <span>Hire Me</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-neon-cyan transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Collapsible Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-4 bg-light-surface dark:bg-dark-surface flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={handleLinkClick}
              className="py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
