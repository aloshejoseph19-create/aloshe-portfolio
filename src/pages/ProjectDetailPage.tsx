import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MaskedText } from '../components/MaskedText';
import { PageTransition } from '../components/PageTransition';
import { ProjectPreview } from '../components/ProjectPreview';
import { projectsData } from '../data/projects';
import { siteConfig } from '../data/site';
import { DEFAULT_SEO, useDocumentMeta } from '../hooks/useDocumentMeta';
import { EASE_EDITORIAL, SPRING_SNAPPY, VIEWPORT_ITEM } from '../motion/presets';
import './ProjectDetailPage.css';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const prefersReduced = useReducedMotion();

  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : undefined;

  useDocumentMeta(
    project
      ? {
          title: `${project.title} — ${siteConfig.name}`,
          description: project.summary,
          canonicalPath: `/projects/${project.slug}`,
          robots: project.isPlaceholder ? 'noindex, follow' : 'index, follow',
        }
      : {
          title: `Project Not Found — ${siteConfig.name}`,
          description: DEFAULT_SEO.description,
          canonicalPath: '/',
          robots: 'noindex, follow',
        },
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <PageTransition>
        <div className="container project-detail">
          <Link to="/#projects" className="project-detail__back">
            <ArrowLeft size={16} strokeWidth={1.75} className="project-detail__back-icon" />
            <span>Back to Projects</span>
          </Link>
          <h1 className="project-detail__title">Project not found</h1>
          <p className="project-detail__summary">
            The requested project entry does not exist or may have been renamed in{' '}
            <code>src/data/projects.ts</code>.
          </p>
        </div>
      </PageTransition>
    );
  }

  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : undefined;

  return (
    <PageTransition>
      <article className="container project-detail">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        >
          <Link to="/#projects" className="project-detail__back">
            <ArrowLeft size={16} strokeWidth={1.75} className="project-detail__back-icon" />
            <span>Back to Projects Archive</span>
          </Link>
        </motion.div>

        <header className="project-detail__header">
          <motion.div
            className="project-detail__badges"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: EASE_EDITORIAL }}
          >
            <span
              className={`badge ${
                project.nature === 'Client Work' ? 'badge--client' : 'badge--accent'
              }`}
            >
              {project.nature}
            </span>
            <span className="badge">{project.category}</span>
            <span className="badge">{project.status}</span>
            <span className="badge">{project.year}</span>
            {project.isPlaceholder && (
              <span className="badge badge--placeholder">Editable Template Entry</span>
            )}
          </motion.div>

          <MaskedText
            as="h1"
            className="project-detail__title"
            text={project.title}
            delay={0.12}
            stagger={0.05}
            trigger="mount"
          />

          <motion.p
            className="project-detail__summary"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_EDITORIAL }}
          >
            {project.summary}
          </motion.p>

          {(project.liveUrl || project.githubUrl) && (
            <motion.div
              className="project-detail__actions"
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.32, ease: EASE_EDITORIAL }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <span>View Live Demo</span>
                  <ExternalLink size={15} strokeWidth={1.75} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <Github size={15} strokeWidth={1.75} />
                  <span>GitHub Repository</span>
                </a>
              )}
            </motion.div>
          )}
        </header>

        <motion.div
          className="project-detail__visual"
          initial={
            prefersReduced
              ? false
              : { opacity: 0, scale: 0.98, clipPath: 'inset(0 0 8% 0)' }
          }
          animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
        >
          <ProjectPreview project={project} />
        </motion.div>

        <div className="project-detail__grid">
          <motion.aside
            className="project-detail__meta"
            aria-label="Project metadata"
            initial={prefersReduced ? false : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ITEM}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          >
            <div>
              <div className="meta-block__label">Category</div>
              <div className="meta-block__value">{project.category}</div>
            </div>
            <div>
              <div className="meta-block__label">Project Nature</div>
              <div className="meta-block__value">{project.nature}</div>
            </div>
            <div>
              <div className="meta-block__label">Status</div>
              <div className="meta-block__value">{project.status}</div>
            </div>
            <div>
              <div className="meta-block__label">Year</div>
              <div className="meta-block__value">{project.year}</div>
            </div>
            <div>
              <div className="meta-block__label">Technologies</div>
              <ul className="project-card__tech">
                {project.technologies.map((tech) => (
                  <li key={tech} className="tech-pill">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>

          <div className="project-detail__prose">
            <motion.section
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ITEM}
              transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
            >
              <h2 className="detail-section__heading">Overview</h2>
              <p className="detail-section__text">{project.overview}</p>
            </motion.section>

            <motion.section
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ITEM}
              transition={{ duration: 0.52, delay: 0.08, ease: EASE_EDITORIAL }}
            >
              <h2 className="detail-section__heading">Intent &amp; Problem Framing</h2>
              <p className="detail-section__text">{project.intent}</p>
            </motion.section>

            {project.highlights && project.highlights.length > 0 && (
              <motion.section
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ITEM}
                transition={{ duration: 0.52, delay: 0.12, ease: EASE_EDITORIAL }}
              >
                <h2 className="detail-section__heading">Key Aspects</h2>
                <ul className="detail-list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.section>
            )}

            <motion.section
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ITEM}
              transition={{ duration: 0.52, delay: 0.16, ease: EASE_EDITORIAL }}
            >
              <h2 className="detail-section__heading">What Was Learned</h2>
              <ul className="detail-list">
                {project.learnings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.section>
          </div>
        </div>

        <nav className="project-detail__nav" aria-label="Adjacent projects">
          {prevProject ? (
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -3 }}
              whileTap={prefersReduced ? undefined : { scale: 0.99 }}
              transition={SPRING_SNAPPY}
            >
              <Link to={`/projects/${prevProject.slug}`} className="project-nav-card">
                <span className="project-nav-card__dir">← Previous</span>
                <span className="project-nav-card__title">{prevProject.title}</span>
              </Link>
            </motion.div>
          ) : (
            <div className="project-nav-spacer" aria-hidden="true" />
          )}

          {nextProject && (
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -3 }}
              whileTap={prefersReduced ? undefined : { scale: 0.99 }}
              transition={SPRING_SNAPPY}
            >
              <Link
                to={`/projects/${nextProject.slug}`}
                className="project-nav-card project-nav-card--next"
              >
                <span className="project-nav-card__dir">Next →</span>
                <span className="project-nav-card__title">{nextProject.title}</span>
              </Link>
            </motion.div>
          )}
        </nav>
      </article>
    </PageTransition>
  );
}
