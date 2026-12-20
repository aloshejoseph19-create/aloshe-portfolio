import { ContactChannel, ExploringItem } from '../types/content';

/**
 * CURRENTLY EXPLORING
 * -------------------
 * Update `lastUpdated` and `exploringItems` anytime your study focus shifts.
 */
export const exploringMeta = {
  lastUpdated: 'December 2026',
  intro:
    'A living snapshot of subjects, tools, and questions I am actively studying or experimenting with right now.',
};

export const exploringItems: ExploringItem[] = [
  {
    id: 'frontend-architecture',
    domain: 'Web Engineering',
    topic: 'Maintainable React & TypeScript Architecture',
    description:
      'Practicing clean component boundaries, predictable state management, accessible markup, and CSS systems that hold up without unnecessary libraries.',
    started: 'Ongoing',
    notes: 'Applying directly to personal builds and freelance readiness.',
  },
  {
    id: 'ml-foundations',
    domain: 'AI & Machine Learning',
    topic: 'Core Machine Learning Concepts & Python Workflows',
    description:
      'Building intuition around data preparation, supervised learning fundamentals, model evaluation, and how mathematical ideas translate into code.',
    started: 'BCA Specialization',
    notes: 'Focusing on clarity over black-box usage.',
  },
  {
    id: 'editorial-ux',
    domain: 'UI / UX Design',
    topic: 'Typography, Layout Rhythm & Calm Interfaces',
    description:
      'Studying how editorial grids, whitespace, and clear visual hierarchy make web applications easier to read and navigate across screen sizes.',
    started: 'Ongoing',
    notes: 'Observing timeless print and web design principles.',
  },
  {
    id: 'client-delivery',
    domain: 'Real-World Practice',
    topic: 'End-to-End Freelance Web Delivery',
    description:
      'Learning how to scope requirements clearly, communicate timelines honestly, deploy reliably, and hand over maintainable websites.',
    started: 'Exploring',
    notes: 'Preparing for real-world client collaborations.',
  },
];

/**
 * CONTACT CHANNELS
 * ----------------
 * Replace placeholder values and hrefs with your actual handles and email.
 */
export const contactChannels: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'aloshejoseph503@gmail.com',
    href: 'mailto:aloshejoseph503@gmail.com',
    note: 'Direct email for web projects, learning collaborations, or inquiries.',
    icon: 'mail',
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/your-handle [Placeholder]',
    href: undefined, // Replace with 'https://www.linkedin.com/in/...'
    note: 'Connect with your LinkedIn profile URL.',
    icon: 'linkedin',
    isPlaceholder: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/aloshejoseph19-create',
    href: 'https://github.com/aloshejoseph19-create',
    note: 'Code repositories, web projects, and learning experiments.',
    icon: 'github',
    isPlaceholder: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    displayValue: '@your-handle [Placeholder]',
    href: undefined, // Replace with 'https://instagram.com/...'
    note: 'Optional social or visual journal link.',
    icon: 'instagram',
    isPlaceholder: true,
  },
  {
    id: 'other',
    label: 'Other Platform',
    displayValue: 'x.com / read.cv / personal link [Placeholder]',
    href: undefined,
    note: 'Use for any other professional platform as your presence grows.',
    icon: 'globe',
    isPlaceholder: true,
  },
];
