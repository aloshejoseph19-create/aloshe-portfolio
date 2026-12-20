import { ProjectItem } from '../types/content';
import './ProjectPreview.css';

interface ProjectPreviewProps {
  project: ProjectItem;
}

function TrendoraStorefrontPreview() {
  return (
    <div className="project-preview" aria-hidden="true">
      <div className="trendora-preview">
        {/* Miniature Browser Chrome */}
        <div className="trendora-preview__chrome">
          <div className="trendora-preview__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="trendora-preview__url">trendorafashions.shop</span>
          <span className="trendora-preview__badge">LIVE</span>
        </div>

        {/* Verified Storefront Announcement Bar */}
        <div className="trendora-preview__promo">
          <span className="trendora-preview__promo-pill">Special</span>
          <span className="trendora-preview__promo-text">
            SPRING SALE · 20% OFF organic dresses · Free shipping ₹999+
          </span>
        </div>

        {/* Storefront Body */}
        <div className="trendora-preview__viewport">
          <div className="trendora-preview__nav">
            <div className="trendora-preview__brand">
              <span className="trendora-preview__wordmark">TRENDORA</span>
              <span className="trendora-preview__submark">kids hub</span>
            </div>
            <div className="trendora-preview__nav-links">
              <span>Age</span>
              <span>Toys</span>
              <span>Sale</span>
            </div>
          </div>

          <div className="trendora-preview__hero">
            <div className="trendora-preview__copy">
              <span className="trendora-preview__eyebrow">New Spring &amp; Summer Edit 2026</span>
              <div className="trendora-preview__headline">
                Dressed for Wonder, Built for Pure Everyday Play.
              </div>
              <div className="trendora-preview__chips">
                <span>100% GOTS Cotton</span>
                <span>Montessori Toys</span>
                <span>FSC Wood</span>
              </div>
            </div>

            <div className="trendora-preview__card">
              <div className="trendora-preview__card-swatch">
                <span className="trendora-preview__tag">Trending</span>
              </div>
              <div className="trendora-preview__card-meta">
                <span className="trendora-preview__card-title">Oversized Pullover</span>
                <span className="trendora-preview__card-price">₹1,299</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  if (project.imageSrc) {
    return (
      <div className="project-preview">
        <img
          src={project.imageSrc}
          alt={project.imageAlt ?? `${project.title} preview`}
          className="project-preview__img"
          loading="lazy"
        />
      </div>
    );
  }

  if (project.previewVariant === 'trendora-storefront') {
    return <TrendoraStorefrontPreview />;
  }

  return (
    <div className="project-preview" aria-hidden="true">
      <div className="project-preview__blueprint">
        <div className="project-preview__top">
          <span>{project.previewLabel ?? project.category}</span>
          <span>{project.year}</span>
        </div>
        <div className="project-preview__center">{project.title}</div>
        <div className="project-preview__bottom">
          <span>{project.nature}</span>
          <span>{project.isPlaceholder ? 'Visual Slot' : 'Documentation'}</span>
        </div>
      </div>
    </div>
  );
}
