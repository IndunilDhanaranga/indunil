/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { type AccentColor, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [accentColor, setAccentColor] = useState<AccentColor>('cyan');
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    try {
      setIsDark(localStorage.getItem('portfolio-theme') !== 'light');
      const savedAccent = localStorage.getItem('portfolio-accent');
      if (savedAccent === 'cyan' || savedAccent === 'violet' || savedAccent === 'emerald' || savedAccent === 'rose') {
        setAccentColor(savedAccent);
      }
    } catch {
      // Keep the default appearance when storage is unavailable
    } finally {
      setPreferencesLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;

    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isDark, preferencesLoaded]);

  useEffect(() => {
    if (!preferencesLoaded) return;

    document.documentElement.dataset.accent = accentColor;
    try {
      localStorage.setItem('portfolio-accent', accentColor);
    } catch {
      // Keep the selected accent for the current session
    }
  }, [accentColor, preferencesLoaded]);

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body relative overflow-x-hidden">
      <CustomCursor />

      {/* Ambient Grid & Glows */}
      <div className="fixed inset-0 grain-overlay pointer-events-none z-0" aria-hidden="true" />
      <div
        className="hidden md:block fixed -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-neon-cyan/10 blur-[120px] pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="hidden md:block fixed top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-electric-violet/10 blur-[120px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        accentColor={accentColor}
        onSelectAccent={setAccentColor}
      />

      <main className="relative z-10">
        <HeroSection isDark={isDark} accentColor={accentColor} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <FaqSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
