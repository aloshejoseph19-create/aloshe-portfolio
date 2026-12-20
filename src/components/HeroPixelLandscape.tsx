import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { RefObject } from 'react';
import './HeroPixelLandscape.css';

interface HeroPixelLandscapeProps {
  heroRef: RefObject<HTMLElement | null>;
}

/**
 * Original 16-bit pixel-art valley & meadow backdrop rendered with crisp-edged SVG
 * and stepped sky color bands. Supports daylight & starlit night themes plus scroll parallax.
 */
export function HeroPixelLandscape({ heroRef }: HeroPixelLandscapeProps) {
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const farMountainsY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const midHillsY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <div className="pixel-landscape" aria-hidden="true">
      {/* Stepped 16-bit Sky Bands */}
      <div className="pixel-landscape__sky">
        <div className="pixel-landscape__band pixel-landscape__band--1" />
        <div className="pixel-landscape__band pixel-landscape__band--2" />
        <div className="pixel-landscape__band pixel-landscape__band--3" />
        <div className="pixel-landscape__band pixel-landscape__band--4" />
      </div>

      {/* Pixel Stars (visible in night/dark mode) */}
      <div className="pixel-landscape__stars">
        <span style={{ left: '10%', top: '12%' }} />
        <span style={{ left: '22%', top: '8%' }} />
        <span style={{ left: '36%', top: '18%' }} />
        <span style={{ left: '54%', top: '10%' }} />
        <span style={{ left: '72%', top: '16%' }} />
        <span style={{ left: '88%', top: '9%' }} />
        <span style={{ left: '64%', top: '24%' }} />
        <span style={{ left: '16%', top: '28%' }} />
      </div>

      {/* Pixel Sun / Moon Disc */}
      <svg
        className="pixel-landscape__celestial pixelated"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
      >
        <rect x="5" y="1" width="6" height="14" fill="var(--sun-fill)" />
        <rect x="3" y="2" width="10" height="12" fill="var(--sun-fill)" />
        <rect x="2" y="3" width="12" height="10" fill="var(--sun-fill)" />
        <rect x="1" y="5" width="14" height="6" fill="var(--sun-fill)" />
      </svg>

      {/* Drifting Stepped Pixel Clouds */}
      <div className="pixel-landscape__clouds">
        <svg
          className="pixel-cloud pixel-cloud--1 pixelated"
          viewBox="0 0 36 14"
          shapeRendering="crispEdges"
        >
          <rect x="10" y="2" width="12" height="3" fill="var(--cloud-fill)" />
          <rect x="6" y="4" width="22" height="4" fill="var(--cloud-fill)" />
          <rect x="2" y="7" width="32" height="4" fill="var(--cloud-fill)" />
          <rect x="4" y="10" width="28" height="2" fill="var(--cloud-shade)" />
        </svg>

        <svg
          className="pixel-cloud pixel-cloud--2 pixelated"
          viewBox="0 0 32 12"
          shapeRendering="crispEdges"
        >
          <rect x="8" y="1" width="10" height="3" fill="var(--cloud-fill)" />
          <rect x="4" y="3" width="20" height="4" fill="var(--cloud-fill)" />
          <rect x="1" y="6" width="28" height="3" fill="var(--cloud-fill)" />
          <rect x="3" y="9" width="24" height="2" fill="var(--cloud-shade)" />
        </svg>

        <svg
          className="pixel-cloud pixel-cloud--3 pixelated"
          viewBox="0 0 28 12"
          shapeRendering="crispEdges"
        >
          <rect x="9" y="2" width="9" height="3" fill="var(--cloud-fill)" />
          <rect x="5" y="4" width="17" height="4" fill="var(--cloud-fill)" />
          <rect x="2" y="7" width="24" height="3" fill="var(--cloud-fill)" />
          <rect x="4" y="9" width="20" height="2" fill="var(--cloud-shade)" />
        </svg>
      </div>

      {/* Far Mountain Peaks (Parallax Layer 1) */}
      <motion.svg
        className="pixel-landscape__mountains pixelated"
        viewBox="0 0 320 90"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        style={prefersReduced ? undefined : { y: farMountainsY }}
      >
        {/* Left Alpine Peak */}
        <polygon points="0,90 48,22 96,90" fill="var(--mountain-far)" />
        <polygon points="48,22 36,40 46,42 52,36 60,42 48,22" fill="var(--mountain-far-snow)" />
        {/* Center-Left Ridge */}
        <polygon points="64,90 132,34 200,90" fill="var(--mountain-mid)" />
        <polygon points="132,34 156,90 200,90" fill="var(--mountain-mid-shade)" />
        {/* Right Tall Peak */}
        <polygon points="182,90 250,16 320,90" fill="var(--mountain-far)" />
        <polygon points="250,16 236,36 244,38 254,32 264,38 250,16" fill="var(--mountain-far-snow)" />
        <polygon points="250,16 276,90 320,90" fill="var(--mountain-mid)" />
      </motion.svg>

      {/* Mid Pine Hills & Pixel Trees (Parallax Layer 2) */}
      <motion.svg
        className="pixel-landscape__hills pixelated"
        viewBox="0 0 320 56"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        style={prefersReduced ? undefined : { y: midHillsY }}
      >
        {/* Rolling stepped hill silhouette */}
        <rect x="0" y="28" width="320" height="28" fill="var(--hill-back)" />
        <rect x="16" y="24" width="76" height="6" fill="var(--hill-back)" />
        <rect x="148" y="22" width="96" height="8" fill="var(--hill-back)" />
        <rect x="268" y="25" width="52" height="5" fill="var(--hill-back)" />

        {/* Pixel Pine Silhouettes Left */}
        <rect x="22" y="18" width="4" height="8" fill="var(--meadow-deep)" />
        <rect x="20" y="14" width="8" height="5" fill="var(--meadow-deep)" />
        <rect x="22" y="10" width="4" height="4" fill="var(--meadow-deep)" />

        <rect x="38" y="16" width="6" height="10" fill="var(--meadow-deep)" />
        <rect x="36" y="12" width="10" height="5" fill="var(--meadow-deep)" />
        <rect x="39" y="8" width="4" height="4" fill="var(--meadow-deep)" />

        {/* Pixel Pine Silhouettes Right */}
        <rect x="272" y="17" width="6" height="10" fill="var(--meadow-deep)" />
        <rect x="270" y="13" width="10" height="5" fill="var(--meadow-deep)" />
        <rect x="273" y="9" width="4" height="4" fill="var(--meadow-deep)" />

        <rect x="292" y="19" width="4" height="8" fill="var(--meadow-deep)" />
        <rect x="290" y="15" width="8" height="4" fill="var(--meadow-deep)" />
      </motion.svg>

      {/* Foreground Pixel Grass Meadow Floor */}
      <div className="pixel-landscape__meadow">
        <div className="pixel-landscape__meadow-rim" />
        <div className="pixel-landscape__meadow-body" />
        <div className="pixel-landscape__dither-edge" />
      </div>
    </div>
  );
}
