import { motion, useReducedMotion } from 'motion/react';
import { SectionShell } from '../components/SectionShell';
import { aboutContent } from '../data/site';
import { EASE_EDITORIAL, VIEWPORT_ITEM } from '../motion/presets';
import './AboutSection.css';

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <SectionShell
      id="about"
      indexLabel="02 / About"
      title="Background & Perspective"
      subtitle="Education, interests, and how I approach learning and building."
    >
      <motion.p
        className="about-lead"
        initial={
          prefersReduced
            ? false
            : { opacity: 0.25, y: 10, clipPath: 'inset(0 0 18% 0)' }
        }
        whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
        viewport={VIEWPORT_ITEM}
        transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
      >
        {aboutContent.lead}
      </motion.p>

      <div className="about-blocks">
        {aboutContent.blocks.map((block, index) => (
          <motion.article
            key={block.id}
            className="about-block"
            initial={prefersReduced ? false : { opacity: 0, x: index % 2 === 0 ? -12 : 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ITEM}
            transition={{
              duration: 0.56,
              delay: prefersReduced ? 0 : index * 0.07,
              ease: EASE_EDITORIAL,
            }}
          >
            <motion.span
              className="about-block__rule"
              aria-hidden="true"
              initial={prefersReduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ITEM}
              transition={{
                duration: 0.65,
                delay: prefersReduced ? 0 : index * 0.07,
                ease: EASE_EDITORIAL,
              }}
            />
            <h3 className="about-block__heading">{block.heading}</h3>
            <p className="about-block__body">{block.body}</p>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}
