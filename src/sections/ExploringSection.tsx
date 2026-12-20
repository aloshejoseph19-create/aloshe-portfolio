import { motion, useReducedMotion } from 'motion/react';
import { SectionShell } from '../components/SectionShell';
import { exploringItems, exploringMeta } from '../data/exploring';
import { EASE_EDITORIAL, VIEWPORT_ITEM } from '../motion/presets';
import './ExploringSection.css';

export function ExploringSection() {
  const prefersReduced = useReducedMotion();

  return (
    <SectionShell
      id="exploring"
      indexLabel="06 / Notebook"
      title="Currently Exploring"
      subtitle="Active areas of study, research, and experimentation."
    >
      <div className="exploring-header">
        <motion.p
          className="exploring-intro"
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ITEM}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
        >
          {exploringMeta.intro}
        </motion.p>
        <motion.span
          className="badge badge--accent exploring-updated-badge"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ITEM}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_EDITORIAL }}
        >
          {!prefersReduced && <span className="exploring-pulse-dot" aria-hidden="true" />}
          <span>Updated {exploringMeta.lastUpdated}</span>
        </motion.span>
      </div>

      <div className="exploring-grid">
        {exploringItems.map((item, idx) => (
          <motion.article
            key={item.id}
            className="exploring-card"
            initial={
              prefersReduced
                ? false
                : { opacity: 0, scale: 0.96, clipPath: 'inset(0 0 12% 0)' }
            }
            whileInView={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
            viewport={VIEWPORT_ITEM}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{
              duration: 0.58,
              delay: prefersReduced ? 0 : idx * 0.08,
              ease: EASE_EDITORIAL,
            }}
          >
            <div>
              <div className="exploring-card__top">
                <span className="badge">{item.domain}</span>
                <span className="exploring-card__started">{item.started}</span>
              </div>
              <h3 className="exploring-card__topic">{item.topic}</h3>
              <p className="exploring-card__desc">{item.description}</p>
            </div>
            {item.notes && <p className="exploring-card__notes">{item.notes}</p>}
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}
