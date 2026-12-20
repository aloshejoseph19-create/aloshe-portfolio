import { motion, useReducedMotion } from 'motion/react';
import { ReactNode } from 'react';
import { EASE_EDITORIAL } from '../motion/presets';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * Wraps route views in a crisp editorial transition without layout shifts.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
