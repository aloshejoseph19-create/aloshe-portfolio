import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { PointerEvent, useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePointerFine } from '../hooks/usePointerFine';
import { EASE_EDITORIAL, SPRING_SNAPPY, SPRING_TILT } from '../motion/presets';
import { ProjectItem } from '../types/content';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const isPointerFine = usePointerFine();
  const enableTilt = isPointerFine && !prefersReduced;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, SPRING_TILT);
  const smoothRotateY = useSpring(rotateY, SPRING_TILT);
  const smoothGlareX = useSpring(glareX, SPRING_TILT);
  const smoothGlareY = useSpring(glareY, SPRING_TILT);
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 260, damping: 28 });

  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${smoothGlareX}% ${smoothGlareY}%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 68%)`;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const maxTilt = 4.2;
    rotateX.set((0.5 - py) * maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      layout={!prefersReduced}
      className={`project-card ${project.isPlaceholder ? 'project-card--placeholder' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enableTilt
          ? {
              transformPerspective: 960,
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
            }
          : undefined
      }
      initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      viewport={{ once: true, amount: 0.14 }}
      whileHover={prefersReduced ? undefined : { x: -2, y: -3 }}
      transition={{
        duration: 0.48,
        delay: prefersReduced ? 0 : Math.min(index * 0.06, 0.24),
        ease: EASE_EDITORIAL,
        layout: { duration: 0.36, ease: EASE_EDITORIAL },
      }}
    >
      {enableTilt && (
        <motion.div
          className="project-card__sheen"
          style={{
            background: glareBackground,
            opacity: smoothGlareOpacity,
          }}
          aria-hidden="true"
        />
      )}

      <div className="project-card__top">
        <Link
          to={`/projects/${project.slug}`}
          className="project-card__preview-link"
          aria-label={`View details for ${project.title}`}
        >
          <ProjectPreview project={project} />
        </Link>

        <div className="project-card__body">
          <div className="project-card__badges">
            <span
              className={`badge ${
                project.nature === 'Client Work' ? 'badge--client' : 'badge--accent'
              }`}
            >
              {project.nature}
            </span>
            <span className="badge">{project.category}</span>
            <span className="badge">{project.status}</span>
            {project.isPlaceholder && (
              <span className="badge badge--placeholder">Editable Template</span>
            )}
          </div>

          <h3 className="project-card__title">
            <Link to={`/projects/${project.slug}`} className="project-card__title-link">
              {project.title}
            </Link>
          </h3>

          <p className="project-card__summary">{project.summary}</p>

          <ul className="project-card__tech" aria-label="Technologies used">
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-pill">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="project-card__footer">
        <Link to={`/projects/${project.slug}`} className="project-card__detail-link">
          <span>Project Details</span>
          <ArrowRight size={15} strokeWidth={1.75} className="project-card__arrow" />
        </Link>

        <div className="project-card__ext">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__icon-link"
              aria-label={`${project.title} GitHub repository`}
            >
              <Github size={15} strokeWidth={1.75} />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__live-btn"
              aria-label={`${project.title} live demo`}
              whileHover={prefersReduced ? undefined : { y: -1.5 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              transition={SPRING_SNAPPY}
            >
              <span>Live Demo</span>
              <ArrowUpRight size={14} strokeWidth={1.85} className="project-card__live-icon" />
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
