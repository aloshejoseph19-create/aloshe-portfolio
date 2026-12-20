import { motion, useReducedMotion } from 'motion/react';
import { SectionShell } from '../components/SectionShell';
import { skillsData } from '../data/skills';
import { EASE_EDITORIAL, VIEWPORT_ITEM } from '../motion/presets';
import './SkillsSection.css';

export function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <SectionShell
      id="skills"
      indexLabel="04 / Capabilities"
      title="Skills & Technologies"
      subtitle="Tools and areas of study organized by discipline, updated honestly as I grow."
    >
      <div className="skills-grid">
        {skillsData.map((group, groupIdx) => (
          <motion.article
            key={group.id}
            className="skill-group"
            style={prefersReduced ? undefined : { transformPerspective: 1000 }}
            initial={prefersReduced ? false : { opacity: 0, rotateX: 9, scale: 0.96 }}
            whileInView={{ opacity: 1, rotateX: 0, scale: 1 }}
            viewport={VIEWPORT_ITEM}
            transition={{
              duration: 0.56,
              delay: prefersReduced ? 0 : (groupIdx % 2) * 0.08 + Math.floor(groupIdx / 2) * 0.05,
              ease: EASE_EDITORIAL,
            }}
          >
            <h3 className="skill-group__title">{group.title}</h3>
            <p className="skill-group__summary">{group.summary}</p>
            <ul className="skill-list">
              {group.items.map((item, itemIdx) => (
                <motion.li
                  key={item.name}
                  className="skill-list__item"
                  initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_ITEM}
                  transition={{
                    duration: 0.4,
                    delay: prefersReduced ? 0 : 0.14 + itemIdx * 0.045,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <span>{item.name}</span>
                  {item.context && <span className="skill-list__context">{item.context}</span>}
                </motion.li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}
