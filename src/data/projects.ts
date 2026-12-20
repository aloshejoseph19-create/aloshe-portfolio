import { ProjectItem } from '../types/content';

/**
 * PROJECT ARCHIVE DATA
 * --------------------
 * To add a new project, append an object matching `ProjectItem` to this array.
 *
 * Categories:
 *   'E-commerce / Fashion' | 'Client Website' | 'Personal Project' |
 *   'Web Application' | 'UI/UX Experiment' | 'Programming' | 'AI / ML' | 'Software'
 *
 * Nature (distinguishes real client work vs experiments/demos):
 *   'Client Work' | 'Personal Experiment' | 'Demonstration' | 'Academic / Learning'
 *
 * Status:
 *   'Completed' | 'In Progress' | 'Concept' | 'Archived' | 'Template'
 *
 * Note: Entries marked `isPlaceholder: true` are clearly labeled sample templates
 * ready for you to replace with your real projects, screenshots, and links.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: 'personal-digital-presence',
    title: 'Personal Digital Presence (v1)',
    summary:
      'An editorial, content-driven personal website and living project archive designed for long-term maintainability.',
    category: 'Personal Project',
    nature: 'Personal Experiment',
    status: 'Completed',
    year: '2026',
    technologies: ['React', 'TypeScript', 'Vite', 'Modern CSS', 'React Router'],
    overview:
      'Designed and built as a long-term digital identity rather than a short-lived template. Content is separated into typed data modules so new projects, skills, and learning notes can be added cleanly over years.',
    intent:
      'Create a calm, durable web space that answers who I am, what I have built and learned, and what I am currently exploring—without exaggerations or fragile visual trends.',
    learnings: [
      'Structuring a React + TypeScript codebase with strict separation between content data and UI components.',
      'Designing an editorial typographic hierarchy and responsive layout system without heavy CSS frameworks.',
      'Respecting accessibility, keyboard navigation, and reduced-motion preferences from the start.',
    ],
    highlights: [
      'Content-driven architecture with typed schemas',
      'Filterable project archive with dedicated detail pages',
      'Light and dark editorial themes',
    ],
    previewLabel: '01 / LIVING ARCHIVE ARCHITECTURE',
    githubUrl: undefined,
    liveUrl: undefined,
    featured: true,
    isPlaceholder: false,
  },
  {
    slug: 'trendora-fashions',
    title: 'Trendora Fashions',
    summary:
      'E-commerce storefront for Trendora Kids Hub showcasing organic childrenswear, heirloom wooden toys, multi-facet catalog filtering, and WhatsApp-assisted shopping.',
    category: 'E-commerce / Fashion',
    nature: 'Client Work',
    status: 'Completed',
    year: '2026',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Lucide Icons', 'Vercel'],
    overview:
      'Live web storefront at trendorafashions.shop presenting Trendora Kids Hub—a curated catalog of GOTS-certified organic cotton childrenswear, non-toxic wooden toys, and baby essentials. Built with multi-criteria browsing by category, age group (Baby, Toddler, Kids), gender, size, color swatches, and price range.',
    intent:
      '[Placeholder: Add project background, client requirements, and specific design goals for the Trendora Fashions storefront.]',
    learnings: [
      'Structuring multi-facet e-commerce filtering across age groups, categories, sizes, and price ranges with Next.js App Router.',
      'Designing a bright, readable editorial product showcase pairing Tailwind CSS utility architecture with clear trust and certification signals.',
      '[Placeholder: Add project-specific engineering or client delivery takeaways.]',
    ],
    highlights: [
      'Responsive storefront with promotional banner, cart provider, and direct WhatsApp ordering integration',
      'Multi-facet product discovery (category, age bracket, gender, size, and price filter)',
      'Deployed on Vercel with Next.js App Router',
    ],
    previewLabel: '02 / E-COMMERCE STOREFRONT',
    previewVariant: 'trendora-storefront',
    liveUrl: 'https://www.trendorafashions.shop/',
    githubUrl: undefined,
    featured: true,
    isPlaceholder: false,
  },
  {
    slug: 'client-website-placeholder',
    title: '[Placeholder: Client Website Project]',
    summary:
      'Template slot for a completed client website—replace with the client name, scope, visual preview, and live link when ready.',
    category: 'Client Website',
    nature: 'Client Work',
    status: 'Template',
    year: '2026',
    technologies: ['HTML / CSS', 'TypeScript', 'Responsive Layout', 'SEO Basics'],
    overview:
      'This entry demonstrates how completed freelance or client websites appear in the archive, clearly distinguished from personal experiments and class demonstrations.',
    intent:
      'Document the client’s goals, constraints, design decisions, and measurable outcome honestly once a real engagement is published.',
    learnings: [
      '[Replace with key technical or communication lessons learned during the project]',
      '[Replace with how responsive layout or accessibility challenges were solved]',
    ],
    highlights: [
      'Clearly categorized as Client Work',
      'Supports desktop/mobile screenshots in /public/projects/',
    ],
    previewLabel: 'TEMPLATE / CLIENT WORK SLOT',
    featured: true,
    isPlaceholder: true,
  },
  {
    slug: 'ai-ml-notebook-placeholder',
    title: '[Placeholder: AI / ML Study Project]',
    summary:
      'Template slot for a Python or machine learning experiment from BCA coursework or self-directed study.',
    category: 'AI / ML',
    nature: 'Academic / Learning',
    status: 'Template',
    year: '2026',
    technologies: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Jupyter'],
    overview:
      'Designed to hold academic or self-study machine learning builds—such as data exploration, classification baselines, or small applied tools—alongside honest notes on model behavior and limitations.',
    intent:
      'Bridge theoretical AI & ML coursework with reproducible code, clear problem framing, and documented evaluation.',
    learnings: [
      '[Replace with dataset preparation, baseline metrics, or model trade-offs observed]',
      '[Replace with what you would improve in the next iteration]',
    ],
    previewLabel: 'TEMPLATE / AI & ML STUDY SLOT',
    featured: true,
    isPlaceholder: true,
  },
  {
    slug: 'ui-ux-experiment-placeholder',
    title: '[Placeholder: Interface & Typography Study]',
    summary:
      'Template slot for a focused UI/UX experiment, component system, or interactive web application prototype.',
    category: 'UI/UX Experiment',
    nature: 'Demonstration',
    status: 'Template',
    year: '2026',
    technologies: ['Figma', 'CSS Grid', 'Interaction Design', 'Accessibility'],
    overview:
      'A dedicated format for smaller design and frontend studies—exploring navigation patterns, form ergonomics, or readable layout systems before applying them to full applications.',
    intent:
      'Practice visual restraint, spacing rhythm, and interactive clarity in focused, self-contained prototypes.',
    learnings: [
      '[Replace with usability insights or layout refinements discovered while prototyping]',
    ],
    previewLabel: 'TEMPLATE / UI/UX STUDY SLOT',
    featured: false,
    isPlaceholder: true,
  },
];
