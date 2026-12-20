import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KeyboardEvent, MouseEvent, useEffect, useRef, useState } from 'react';
import { EASE_EDITORIAL } from '../motion/presets';
import type { VoxelCompanionController } from '../voxel/createVoxelCompanion';
import './VoxelHeroCompanion.css';

const DIALOGUE_LINES = [
  "hi! i'm aloshe",
  'bca (ai & ml) · web & ui learner',
  'click anywhere along the ground to walk',
  'explore my project archive below',
  'always iterating, one build at a time',
];

function computePixelSize(): number {
  if (typeof window === 'undefined') return 3;
  return window.innerWidth < 640 ? 2 : 3;
}

export function VoxelHeroCompanion() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<VoxelCompanionController | null>(null);
  const hideTimerRef = useRef<number | undefined>(undefined);
  const lastScreenXRef = useRef<number>(0);

  const prefersReduced = Boolean(useReducedMotion());
  const [pixelSize, setPixelSize] = useState<number>(computePixelSize);
  const [isLoaded, setIsLoaded] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [walkMarker, setWalkMarker] = useState<{ x: number; key: number } | null>(null);

  useEffect(() => {
    const onResize = () => setPixelSize(computePixelSize());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scheduleBubbleHide = () => {
    window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      setBubbleVisible(false);
    }, 6500);
  };

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    let cancelled = false;
    let greetTimer: number | undefined;

    const updateBubblePosition = (screenX: number) => {
      lastScreenXRef.current = screenX;
      const bubbleEl = bubbleRef.current;
      if (!bubbleEl) return;
      const flipLeft = stageEl.clientWidth - screenX < bubbleEl.offsetWidth + 56;
      const offsetX = flipLeft
        ? Math.max(8, Math.round(screenX - bubbleEl.offsetWidth - 22))
        : Math.min(
            Math.max(8, Math.round(screenX + 22)),
            Math.max(8, stageEl.clientWidth - bubbleEl.offsetWidth - 8),
          );
      bubbleEl.style.transform = `translate3d(${offsetX}px, 0, 0)`;
      bubbleEl.dataset.side = flipLeft ? 'left' : 'right';
    };

    import('../voxel/createVoxelCompanion')
      .then(({ createVoxelCompanion }) => {
        if (cancelled) return;

        try {
          const controller = createVoxelCompanion({
            container: stageEl,
            pixelSize,
            reducedMotion: prefersReduced,
            onScreenX: updateBubblePosition,
          });

          controllerRef.current = controller;
          setIsLoaded(true);

          greetTimer = window.setTimeout(() => {
            if (cancelled) return;
            setBubbleVisible(true);
            scheduleBubbleHide();
            if (!prefersReduced) {
              controller.hello();
            }
          }, 650);
        } catch {
          // Gracefully skip WebGL stage if context creation is unavailable
        }
      })
      .catch(() => {
        // Ignore chunk load failures gracefully
      });

    return () => {
      cancelled = true;
      window.clearTimeout(greetTimer);
      window.clearTimeout(hideTimerRef.current);
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
    // Initialize once; pixelSize and reducedMotion updates are synced below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    controllerRef.current?.setPixelSize(pixelSize);
  }, [pixelSize]);

  useEffect(() => {
    const stageEl = stageRef.current;
    const bubbleEl = bubbleRef.current;
    if (!stageEl || !bubbleEl) return;
    const id = window.requestAnimationFrame(() => {
      const screenX = lastScreenXRef.current;
      const flipLeft = stageEl.clientWidth - screenX < bubbleEl.offsetWidth + 56;
      const offsetX = flipLeft
        ? Math.max(8, Math.round(screenX - bubbleEl.offsetWidth - 22))
        : Math.min(
            Math.max(8, Math.round(screenX + 22)),
            Math.max(8, stageEl.clientWidth - bubbleEl.offsetWidth - 8),
          );
      bubbleEl.style.transform = `translate3d(${offsetX}px, 0, 0)`;
      bubbleEl.dataset.side = flipLeft ? 'left' : 'right';
    });
    return () => window.cancelAnimationFrame(id);
  }, [lineIndex, bubbleVisible]);

  const advanceDialogue = () => {
    setLineIndex((prev) => (bubbleVisible ? (prev + 1) % DIALOGUE_LINES.length : prev));
    setBubbleVisible(true);
    scheduleBubbleHide();
  };

  const handleStageClick = (event: MouseEvent<HTMLDivElement>) => {
    const controller = controllerRef.current;
    if (!controller) return;

    const result = controller.poke(event.clientX);
    if (result.action === 'hi') {
      setWalkMarker(null);
      advanceDialogue();
    } else {
      setWalkMarker({ x: result.targetScreenX, key: Date.now() });
    }
  };

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    controllerRef.current?.hello();
    advanceDialogue();
  };

  return (
    <motion.div
      className="voxel-companion"
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.42, ease: EASE_EDITORIAL }}
    >
      <div className="voxel-companion__stage-wrap">
        {/* Subtle architectural horizon backdrop */}
        <div className="voxel-companion__backdrop" aria-hidden="true">
          <div className="voxel-companion__grid-floor" />
          <div className="voxel-companion__horizon-ticks">
            <span>00 · STUDIO FLOOR</span>
            <span>X-AXIS INTERACTIVE</span>
          </div>
        </div>

        {/* Interactive WebGL canvas host */}
        <div
          ref={stageRef}
          role="button"
          tabIndex={0}
          aria-label="Interactive voxel character of Aloshe. Click him to wave and cycle messages, or click along the floor to make him walk there."
          onClick={handleStageClick}
          onKeyDown={handleStageKeyDown}
          className={`voxel-companion__canvas-host ${isLoaded ? 'is-loaded' : ''}`}
          style={{ minHeight: `${76 * pixelSize}px` }}
        />

        {/* Ground click target pulse */}
        <AnimatePresence>
          {walkMarker && !prefersReduced && (
            <motion.span
              key={walkMarker.key}
              className="voxel-companion__target-marker"
              style={{ left: `${walkMarker.x}px` }}
              aria-hidden="true"
              initial={{ opacity: 0.9, scale: 0.4 }}
              animate={{ opacity: 0, scale: 1.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              onAnimationComplete={() => setWalkMarker(null)}
            />
          )}
        </AnimatePresence>

        {/* Dynamic edge-aware speech bubble */}
        <div
          ref={bubbleRef}
          aria-live="polite"
          className={`voxel-bubble ${bubbleVisible ? 'is-visible' : ''}`}
        >
          <div className="voxel-bubble__box">
            <AnimatePresence mode="wait">
              <motion.span
                key={lineIndex}
                className="voxel-bubble__text"
                initial={prefersReduced ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
              >
                {DIALOGUE_LINES[lineIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="voxel-bubble__tail" aria-hidden="true">
            <span className="voxel-bubble__tail-top" />
            <span className="voxel-bubble__tail-tip" />
          </div>
        </div>
      </div>

      <div className="voxel-companion__meta">
        <span>Interactive 3D voxel companion · Click character to greet, click floor to walk</span>
      </div>
    </motion.div>
  );
}
