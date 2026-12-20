import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import './PixelWorldLoader.css';

const TOTAL_CELLS = 96; // 12 x 8 pixel dissolve grid

/**
 * Retro pixel-grid loading screen with chunky progress blocks
 * and a randomized pixel-cell dissolve into the world.
 */
export function PixelWorldLoader() {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [dissolving, setDissolving] = useState(false);
  const [done, setDone] = useState(Boolean(prefersReduced));

  const cellDelays = useMemo(() => {
    const order = Array.from({ length: TOTAL_CELLS }, (_, idx) => idx);
    for (let i = order.length - 1; i > 0; i--) {
      const j = (i * 37 + 13) % (i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order.map((rank) => rank * 0.0024);
  }, []);

  useEffect(() => {
    if (prefersReduced) {
      setDone(true);
      return;
    }

    let cancelled = false;
    let dissolveTimer: number | undefined;
    let finishTimer: number | undefined;

    const minWait = new Promise<void>((resolve) => window.setTimeout(resolve, 360));
    const maxWait = new Promise<void>((resolve) => window.setTimeout(resolve, 1100));
    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.then(() => {
            if (!cancelled) setProgress(7);
          })
        : Promise.resolve();

    setProgress(3);

    Promise.race([Promise.all([minWait, fontsReady]), maxWait]).then(() => {
      if (cancelled) return;
      setProgress(10);
      dissolveTimer = window.setTimeout(() => {
        if (cancelled) return;
        setDissolving(true);
        finishTimer = window.setTimeout(() => {
          if (!cancelled) setDone(true);
        }, 380);
      }, 90);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(dissolveTimer);
      window.clearTimeout(finishTimer);
    };
  }, [prefersReduced]);

  if (done) return null;

  return (
    <div className="pixel-loader" role="status" aria-label="Loading world">
      <div className="pixel-loader__grid" aria-hidden="true">
        {cellDelays.map((delay, idx) => (
          <motion.div
            key={idx}
            className="pixel-loader__cell"
            initial={{ opacity: 1 }}
            animate={{ opacity: dissolving ? 0 : 1 }}
            transition={{
              duration: 0.04,
              delay: dissolving ? delay : 0,
            }}
          />
        ))}
      </div>

      <motion.div
        className="pixel-loader__hud"
        animate={{ opacity: dissolving ? 0 : 1 }}
        transition={{ duration: 0.14 }}
      >
        <p className="pixel-loader__title">LOADING WORLD</p>
        <div className="pixel-loader__bar" aria-hidden="true">
          {Array.from({ length: 10 }, (_, idx) => (
            <span
              key={idx}
              className={`pixel-loader__pip ${idx < progress ? 'is-filled' : ''}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
