import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { HeroPixelLandscape } from '../components/HeroPixelLandscape';
import { MaskedText } from '../components/MaskedText';
import { VoxelHeroCompanion } from '../components/VoxelHeroCompanion';
import { siteConfig } from '../data/site';
import { SPRING_SNAPPY } from '../motion/presets';
import './HeroSection.css';

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const plateY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="home" ref={heroRef} className="hero" aria-label="Introduction">
      {/* Original 16-bit Pixel Valley & Meadow Landscape */}
      <HeroPixelLandscape heroRef={heroRef} />

      <div className="container">
        <div className="hero__grid">
          <motion.div
            className="hero__content"
            style={prefersReduced ? undefined : { y: contentY }}
          >
            <motion.div
              className="hero__eyebrow"
              initial={prefersReduced ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="hero__dot-wrap" aria-hidden="true">
                <span className="hero__dot" />
              </span>
              <span>{siteConfig.roleLine}</span>
            </motion.div>

            <MaskedText
              as="h1"
              className="hero__name"
              text={siteConfig.name}
              delay={0.08}
              stagger={0.08}
              trigger="mount"
            />

            <motion.div
              className="hero__story-card"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="hero__headline">{siteConfig.heroHeadline}</p>
              <p className="hero__description">{siteConfig.heroDescription}</p>
            </motion.div>

            <motion.div
              className="hero__actions"
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.a
                href="#projects"
                className="btn btn--primary"
                whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
                whileTap={prefersReduced ? undefined : { x: 2, y: 2 }}
                transition={SPRING_SNAPPY}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('projects');
                }}
              >
                <span>Explore Projects</span>
                <ArrowDownRight size={16} strokeWidth={2.25} className="btn__icon btn__icon--diag" />
              </motion.a>

              <motion.a
                href="#about"
                className="btn"
                whileHover={prefersReduced ? undefined : { x: -2, y: -2 }}
                whileTap={prefersReduced ? undefined : { x: 2, y: 2 }}
                transition={SPRING_SNAPPY}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('about');
                }}
              >
                <span>About &amp; Journey</span>
                <ArrowRight size={16} strokeWidth={2.25} className="btn__icon btn__icon--right" />
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.aside
            className="identity-plate"
            aria-label="Identity summary"
            style={prefersReduced ? undefined : { y: plateY }}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="identity-plate__visual">
              {siteConfig.portraitSrc ? (
                <img
                  src={siteConfig.portraitSrc}
                  alt={siteConfig.portraitAlt ?? siteConfig.name}
                  className="identity-plate__portrait pixelated"
                />
              ) : (
                <svg
                  className="identity-plate__emblem pixelated"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  shapeRendering="crispEdges"
                  aria-hidden="true"
                >
                  <rect x="1" y="1" width="14" height="14" stroke="currentColor" strokeWidth="1" />
                  <rect x="4" y="4" width="8" height="8" fill="var(--accent-soft)" />
                  <rect x="7" y="2" width="2" height="12" fill="currentColor" opacity="0.35" />
                  <rect x="2" y="7" width="12" height="2" fill="currentColor" opacity="0.35" />
                  <rect x="6" y="6" width="4" height="4" fill="var(--accent-grass)" />
                  <rect x="7" y="7" width="2" height="2" fill="var(--bg-elevated)" />
                </svg>
              )}

              <div className="identity-plate__caption">
                <span className="identity-plate__index">01 / STATUS CARD</span>
                <span className="identity-plate__sub">Personal Digital World</span>
              </div>
            </div>

            <dl className="identity-ledger">
              {siteConfig.identityLedger.map((entry, idx) => (
                <motion.div
                  key={entry.label}
                  className="identity-ledger__row"
                  initial={prefersReduced ? false : { opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: prefersReduced ? 0 : 0.28 + idx * 0.06,
                    ease: 'linear',
                  }}
                >
                  <dt className="identity-ledger__label">{entry.label}</dt>
                  <dd
                    className={`identity-ledger__value ${
                      entry.isPlaceholder ? 'identity-ledger__value--placeholder' : ''
                    }`}
                  >
                    {entry.value}
                  </dd>
                </motion.div>
              ))}
            </dl>

            <p className="identity-plate__footer">{siteConfig.availabilityNote}</p>
          </motion.aside>
        </div>

        {/* Interactive Three.js Voxel Companion on the Pixel Meadow */}
        <VoxelHeroCompanion />
      </div>
    </section>
  );
}
