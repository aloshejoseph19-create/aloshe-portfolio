import { ArrowUp } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { siteConfig } from '../data/site';
import { EASE_EDITORIAL, SPRING_SNAPPY, VIEWPORT_ITEM } from '../motion/presets';
import './Footer.css';

export function Footer() {
  const prefersReduced = useReducedMotion();
  const currentYear = new Date().getFullYear();
  const yearLabel =
    currentYear > siteConfig.copyrightStartYear
      ? `${siteConfig.copyrightStartYear}–${currentYear}`
      : `${siteConfig.copyrightStartYear}`;

  return (
    <motion.footer
      className="site-footer"
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ITEM}
      transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
    >
      <div className="container site-footer__inner">
        <div className="site-footer__meta">
          <span>
            © {yearLabel} {siteConfig.name}. Personal digital identity &amp; project archive.
          </span>
          <span className="site-footer__sub">
            Structured for clarity, honest documentation, and long-term evolution.
          </span>
        </div>

        <motion.button
          type="button"
          className="btn btn--subtle"
          whileHover={prefersReduced ? undefined : { y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          transition={SPRING_SNAPPY}
          onClick={() => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })}
        >
          <span>Back to top</span>
          <ArrowUp size={15} strokeWidth={1.75} className="btn__icon btn__icon--up" />
        </motion.button>
      </div>
    </motion.footer>
  );
}
