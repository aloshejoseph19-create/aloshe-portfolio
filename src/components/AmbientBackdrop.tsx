import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import './AmbientBackdrop.css';

/**
 * Subtle retro pixel-grid & drifting pixel-mote canvas behind page sections.
 * Avoids soft modern radial blurs in favor of crisp dither/grid texture.
 */
export function AmbientBackdrop() {
  const prefersReduced = useReducedMotion();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      const nx = Math.round(((e.clientX / window.innerWidth) - 0.5) * 8);
      const ny = Math.round(((e.clientY / window.innerHeight) - 0.5) * 8);
      setPointerOffset({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced]);

  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <div
        className="ambient-backdrop__pixel-grid"
        style={
          prefersReduced
            ? undefined
            : { transform: `translate3d(${pointerOffset.x}px, ${pointerOffset.y}px, 0)` }
        }
      />
      <div className="ambient-backdrop__scanlines" />
    </div>
  );
}
