import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useMemo, useRef, useState } from 'react';
import { SectionShell } from '../components/SectionShell';
import { experienceData } from '../data/experience';
import { EASE_EDITORIAL, SPRING_SNAPPY, VIEWPORT_ITEM } from '../motion/presets';
import { ExperienceCategory } from '../types/content';
import './ExperienceSection.css';

const categories: ('All' | ExperienceCategory)[] = [
  'All',
  'Education',
  'Freelance',
  'Internship',
  'Experience',
  'Collaboration',
  'Certification',
  'Achievement',
];

export function ExperienceSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ExperienceCategory>('All');
  const [showPlaceholders, setShowPlaceholders] = useState(true);
  const listRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 80%', 'end 60%'],
  });
  const spineProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const availableCategories = useMemo(() => {
    const present = new Set(experienceData.map((item) => item.category));
    return categories.filter((cat) => cat === 'All' || present.has(cat));
  }, []);

  const filteredItems = useMemo(() => {
    return experienceData.filter((item) => {
      if (!showPlaceholders && item.isPlaceholder) return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      return true;
    });
  }, [selectedCategory, showPlaceholders]);

  return (
    <SectionShell
      id="experience"
      indexLabel="05 / Journey"
      title="Experience & Activities"
      subtitle="Education, freelance engagements, internships, collaborations, and credentials."
    >
      <div className="experience-controls">
        <div className="filter-bar" role="group" aria-label="Filter experience by category">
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
                    layoutId="experience-category-pill"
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
            checked={showPlaceholders}
            onChange={(e) => setShowPlaceholders(e.target.checked)}
          />
          <span>Show editable placeholders</span>
        </label>
      </div>

      <div ref={listRef} style={{ position: 'relative' }}>
        <AnimatePresence mode="wait">
          {filteredItems.length === 0 ? (
            <motion.div
              key="empty"
              className="empty-state"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            >
              No entries recorded in this view yet. Add items in <code>src/data/experience.ts</code>{' '}
              or enable editable placeholders above.
            </motion.div>
          ) : (
            <div key="timeline" className="experience-list">
            {/* Scroll-linked timeline progress spine */}
            <div className="experience-spine" aria-hidden="true">
              {!prefersReduced && (
                <motion.div
                  className="experience-spine__fill"
                  style={{ scaleY: spineProgress }}
                />
              )}
            </div>

            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout={!prefersReduced}
                  className={`experience-item ${item.isPlaceholder ? 'experience-item--placeholder' : ''}`}
                  initial={prefersReduced ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -12 }}
                  viewport={VIEWPORT_ITEM}
                  transition={{
                    duration: 0.5,
                    delay: prefersReduced ? 0 : Math.min(idx * 0.06, 0.24),
                    ease: EASE_EDITORIAL,
                    layout: { duration: 0.32, ease: EASE_EDITORIAL },
                  }}
                >
                  <motion.span
                    className="experience-item__dot"
                    aria-hidden="true"
                    initial={prefersReduced ? false : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={VIEWPORT_ITEM}
                    transition={{
                      ...SPRING_SNAPPY,
                      delay: prefersReduced ? 0 : 0.1 + Math.min(idx * 0.06, 0.24),
                    }}
                  />

                  <div className="experience-item__meta">
                    <span className="badge">{item.category}</span>
                    <span className="experience-item__period">{item.period}</span>
                    {item.isPlaceholder && (
                      <span className="badge badge--placeholder">Editable Placeholder</span>
                    )}
                  </div>

                  <div>
                    <h3 className="experience-item__title">{item.title}</h3>
                    <div className="experience-item__org-row">
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="experience-item__org experience-item__org-link"
                        >
                          <span>{item.organization}</span>
                          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="experience-item__org">{item.organization}</p>
                      )}
                      {item.location && (
                        <p className="experience-item__location">{item.location}</p>
                      )}
                    </div>
                    <p className="experience-item__desc">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
        </AnimatePresence>
      </div>
    </SectionShell>
  );
}
