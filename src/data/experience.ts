import { ExperienceItem } from '../types/content';

/**
 * EXPERIENCE, EDUCATION & ACTIVITIES
 * ----------------------------------
 * Accommodates education, freelance work, internships, collaborations,
 * certifications, and achievements.
 *
 * Replace or remove placeholder entries (`isPlaceholder: true`) as you gain
 * and document new milestones.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: 'bca-ai-ml',
    category: 'Education',
    title: 'Bachelor of Computer Applications (BCA) — AI & Machine Learning',
    organization: 'SCS First Grade College',
    location: 'Long Lane, Hoige Bail, Urwa, Ashoknagar, Mangaluru, Karnataka 575006',
    link: 'https://scscollege.in/',
    period: 'In Progress',
    description:
      'Undergraduate degree specializing in Artificial Intelligence and Machine Learning alongside foundational computer science, programming, and software development.',
    isPlaceholder: false,
  },
  {
    id: 'freelance-placeholder',
    category: 'Freelance',
    title: '[Placeholder: Freelance Web Development Engagement]',
    organization: 'Independent',
    period: 'Editable Entry',
    description:
      'Space reserved for real-world client websites or freelance collaborations—recording the scope, deliverables, and practical lessons from working with clients.',
    isPlaceholder: true,
  },
  {
    id: 'internship-placeholder',
    category: 'Internship',
    title: '[Placeholder: Internship or Industry Experience]',
    organization: '[Organization Name]',
    period: 'Future / Editable Entry',
    description:
      'Ready to document future internships, software engineering roles, or collaborative research projects as my career progresses.',
    isPlaceholder: true,
  },
  {
    id: 'certification-placeholder',
    category: 'Certification',
    title: '[Placeholder: Verified Coursework or Certification]',
    organization: '[Issuing Institution / Platform]',
    period: 'Editable Entry',
    description:
      'Space for completed technical certifications, workshops, or academic achievements with verifiable credentials.',
    isPlaceholder: true,
  },
];
