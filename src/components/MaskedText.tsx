import { motion, useReducedMotion } from 'motion/react';
import { EASE_EDITORIAL } from '../motion/presets';

interface MaskedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  id?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'mount' | 'inView';
}

/**
 * Splits text by words inside overflow-masked spans for crisp editorial reveals
 * while keeping accessible text semantics intact via aria-label.
 */
export function MaskedText({
  text,
  as = 'span',
  className,
  id,
  delay = 0,
  stagger = 0.055,
  trigger = 'mount',
}: MaskedTextProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: '115%',
      opacity: 0,
      rotateZ: 1.2,
    },
    visible: {
      y: '0%',
      opacity: 1,
      rotateZ: 0,
      transition: {
        duration: 0.68,
        ease: EASE_EDITORIAL,
      },
    },
  };

  const motionProps =
    trigger === 'mount'
      ? { initial: 'hidden', animate: 'visible' }
      : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.35 } };

  return (
    <Tag id={id} className={className} aria-label={text}>
      <motion.span
        variants={containerVariants}
        {...motionProps}
        style={{ display: 'inline' }}
        aria-hidden="true"
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
              paddingBottom: '0.06em',
              marginBottom: '-0.06em',
            }}
          >
            <motion.span variants={wordVariants} style={{ display: 'inline-block' }}>
              {word}
            </motion.span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
