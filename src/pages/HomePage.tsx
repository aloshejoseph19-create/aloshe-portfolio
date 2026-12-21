import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { EditorialMarquee } from '../components/EditorialMarquee';
import { PageTransition } from '../components/PageTransition';
import { DEFAULT_SEO, useDocumentMeta } from '../hooks/useDocumentMeta';
import { AboutSection } from '../sections/AboutSection';
import { ContactSection } from '../sections/ContactSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ExploringSection } from '../sections/ExploringSection';
import { HeroSection } from '../sections/HeroSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';

export function HomePage() {
  const location = useLocation();

  useDocumentMeta(DEFAULT_SEO);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <PageTransition>
      <HeroSection />
      <EditorialMarquee />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <ExploringSection />
      <ContactSection />
    </PageTransition>
  );
}
