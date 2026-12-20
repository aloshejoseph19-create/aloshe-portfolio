import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { SectionShell } from '../components/SectionShell';
import { projectsData } from '../data/projects';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../motion/presets';
import { ProjectCategory, ProjectNature } from '../types/content';
import './ProjectsSection.css';

const allCategories: ('All' | ProjectCategory)[] = [
  'All',
  'E-commerce / Fashion',
  'Client Website',
  'Personal Project',
  'Web Application',
  'UI/UX Experiment',
  'Programming',
  'AI / ML',
  'Software',
];

const allNatures: ('All' | ProjectNature)[] = [
  'All',
  'Client Work',
  'Personal Experiment',
  'Demonstration',
  'Academic / Learning',
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedNature, setSelectedNature] = useState<'All' | ProjectNature>('All');
  const [showTemplates, setShowTemplates] = useState(true);
  const prefersReduced = useReducedMotion();

  const availableCategories = useMemo(() => {
    const present = new Set(projectsData.map((p) => p.category));
    return allCategories.filter((cat) => cat === 'All' || present.has(cat));
  }, []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      if (!showTemplates && project.isPlaceholder) return false;
      if (selectedCategory !== 'All' && project.category !== selectedCategory) return false;
      if (selectedNature !== 'All' && project.nature !== selectedNature) return false;
      return true;
    });
  }, [selectedCategory, selectedNature, showTemplates]);

  return (
    <SectionShell
      id="projects"
      indexLabel="03 / Archive"
      title="Projects & Experiments"
      subtitle="Client websites, personal software builds, UI/UX studies, and AI/ML explorations."
    >
      <div className="projects-controls">
        <div className="projects-controls__row">
          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {availableCategories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className="filter-chip"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-category-pill"
                      className="filter-chip__pill"
                      transition={SPRING_SNAPPY}
                      aria-hidden="true"
                    />
                  )}
                  <span className="filter-chip__text">{category}</span>
                </button>
              );
            })}
          </div>

          <label className="placeholder-toggle">
            <input
              type="checkbox"
              checked={showTemplates}
              onChange={(e) => setShowTemplates(e.target.checked)}
            />
            <span>Show template slots</span>
          </label>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by project type">
          {allNatures.map((nature) => {
            const isSelected = selectedNature === nature;
            return (
              <button
                key={nature}
                type="button"
                className="filter-chip"
                aria-pressed={isSelected}
                onClick={() => setSelectedNature(nature)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projects-nature-pill"
                    className="filter-chip__pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                  />
                )}
                <span className="filter-chip__text">
                  {nature === 'All' ? 'All Contexts' : nature}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {filteredProjects.length === 0 ? (
          <motion.div
            key="empty"
            className="empty-state"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          >
            No projects match the current filters. Reset filters or add entries in{' '}
            <code>src/data/projects.ts</code>.
          </motion.div>
        ) : (
          <motion.div key="grid" className="projects-grid" layout={!prefersReduced}>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <ProjectCard key={project.slug} project={project} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
