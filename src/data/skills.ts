import { SkillCategory } from '../types/content';

/**
 * SKILLS & TECHNOLOGIES DATA
 * --------------------------
 * Grouped by discipline rather than arbitrary percentages.
 * Add, remove, or reorder items as your toolkit grows.
 */
export const skillsData: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    summary: 'Core languages used across coursework, problem solving, and web projects.',
    items: [
      { name: 'Python', context: 'AI/ML & scripting' },
      { name: 'JavaScript', context: 'Web interactivity' },
      { name: 'TypeScript', context: 'Typed frontend' },
      { name: 'C / C++', context: 'Academic foundations' },
      { name: 'SQL', context: 'Relational queries' },
    ],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    summary: 'Building clean, responsive, and accessible interfaces for the web.',
    items: [
      { name: 'HTML5 & Semantic Markup' },
      { name: 'Modern CSS / Flexbox / Grid' },
      { name: 'React' },
      { name: 'Responsive & Mobile-First Design' },
      { name: 'Web Accessibility Basics' },
    ],
  },
  {
    id: 'backend-development',
    title: 'Backend & Data Foundations',
    summary: 'Foundational concepts currently being learned and applied in small builds.',
    items: [
      { name: 'REST APIs & HTTP Basics', context: 'Learning' },
      { name: 'Node.js Basics', context: 'Learning' },
      { name: 'Relational Database Concepts' },
      { name: 'Static & Jamstack Deployment' },
    ],
  },
  {
    id: 'ui-ux-design',
    title: 'UI / UX Design',
    summary: 'Approaching interfaces with structure, hierarchy, and human readability.',
    items: [
      { name: 'Layout & Visual Hierarchy' },
      { name: 'Typography & Spacing Systems' },
      { name: 'Wireframing & Prototyping' },
      { name: 'Design Consistency' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    summary: 'Core specialization areas within my BCA degree and independent reading.',
    items: [
      { name: 'Machine Learning Fundamentals', context: 'BCA Specialization' },
      { name: 'Data Preprocessing & Analysis', context: 'Studying' },
      { name: 'Python Scientific Ecosystem', context: 'NumPy / Pandas' },
      { name: 'Applied AI Tooling & Exploration' },
    ],
  },
  {
    id: 'development-tools',
    title: 'Development Tools',
    summary: 'Everyday workflow tools for version control, building, and shipping.',
    items: [
      { name: 'Git & GitHub' },
      { name: 'Vite' },
      { name: 'VS Code' },
      { name: 'Vercel Deployment' },
      { name: 'Browser DevTools' },
    ],
  },
];
