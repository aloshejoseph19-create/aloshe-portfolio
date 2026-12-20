import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';
import { EASE_EDITORIAL, VIEWPORT_SECTION } from '../motion/presets';
import { MaskedText } from './MaskedText';

interface SectionShellProps {
  id: string;
  indexLabel: string;
  title: string;
  subtitle?: string;
  first?: boolean;
  children: ReactNode;
}

/**
 * Reusable editorial section layout with a sticky left index column
 * and a responsive content column on the right.
 */
export function SectionShell({
  id,
  indexLabel,
  title,
  subtitle,
  first = false,
  children,
}: SectionShellProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id={id}
      className={`section ${first ? 'section--first' : ''}`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="container">
        <div className="section-grid">
          <header className="section-label">
            <motion.span
              className="section-index"
              initial={prefersReduced ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_SECTION}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            >
              {indexLabel}
            </motion.span>

            <MaskedText
              as="h2"
              id={`${id}-heading`}
              className="section-title"
              text={title}
              trigger="inView"
              delay={0.05}
              stagger={0.045}
            />

            {subtitle && (
              <motion.p
                className="section-subtitle"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_SECTION}
                transition={{ duration: 0.5, delay: 0.16, ease: EASE_EDITORIAL }}
              >
                {subtitle}
              </motion.p>
            )}

            <motion.span
              className="section-label__rule"
              aria-hidden="true"
              initial={prefersReduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_SECTION}
              transition={{ duration: 0.65, delay: 0.22, ease: EASE_EDITORIAL }}
            />
          </header>

          <div className="section-content">{children}</div>
        </div>
      </div>
    </section>
  );
}
