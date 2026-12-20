import { AboutBlock, SiteConfig } from '../types/content';

/**
 * Central identity & narrative configuration.
 * Update this file as your education, role, and focus evolve over time.
 */
export const siteConfig: SiteConfig = {
  name: 'Aloshe Joseph',
  monogram: 'AJ',
  roleLine: 'BCA (AI & ML) Student · Software, Web & Design Learner',
  heroHeadline:
    'Building a thoughtful foundation across software, interfaces, and artificial intelligence.',
  heroDescription:
    'I am Aloshe Joseph, a Bachelor of Computer Applications student specializing in Artificial Intelligence and Machine Learning. Alongside my academic studies, I am learning web development, interface design, and how useful software is planned, built, and maintained.',
  availabilityNote:
    'Open to learning collaborations, real-world web projects, and meaningful conversations.',
  identityLedger: [
    {
      label: 'Current Study',
      value: 'BCA — Artificial Intelligence & Machine Learning',
    },
    {
      label: 'Primary Focus',
      value: 'Web Development, UI/UX & AI Foundations',
    },
    {
      label: 'Exploring',
      value: 'Real-world projects & freelance practice',
    },
    {
      label: 'Location',
      value: 'Alakode, Kannur, Kerala, India',
    },
  ],
  // Optional: place a portrait in /public/portrait.jpg and set portraitSrc: '/portrait.jpg'
  portraitSrc: undefined,
  portraitAlt: 'Portrait of Aloshe Joseph',
  copyrightStartYear: 2026,
};

export const aboutContent: {
  lead: string;
  blocks: AboutBlock[];
} = {
  lead:
    'This space is an evolving record of what I am studying, building, and trying to understand—designed to grow steadily alongside my education and work.',
  blocks: [
    {
      id: 'education',
      heading: 'Educational Background',
      body: 'I am currently pursuing a Bachelor of Computer Applications (BCA) with a specialization in Artificial Intelligence and Machine Learning at SCS First Grade College, Mangaluru. My coursework introduces core computing fundamentals—programming logic, data structures, databases, and mathematical foundations for machine learning—which I try to connect with hands-on building outside the classroom.',
    },
    {
      id: 'interests',
      heading: 'Interests in Technology',
      body: 'My curiosity sits at the intersection of software engineering, thoughtful UI/UX design, and emerging intelligent systems. I care about how technology feels to the person using it: clear structure, readable interfaces, reliable behavior, and tools that solve real problems without unnecessary complexity.',
    },
    {
      id: 'journey',
      heading: 'Learning Journey',
      body: 'I am early in my journey and treat every project as deliberate practice. Right now, I am strengthening my understanding of modern frontend development, clean component architecture, and Python-based AI/ML concepts while also exploring how freelance web projects work in practice.',
    },
    {
      id: 'approach',
      heading: 'Approach to Building',
      body: 'When starting something new, I try to prioritize clarity over cleverness—understanding the problem first, keeping layouts and code straightforward, testing assumptions, and documenting what worked and what did not so each build improves on the last.',
    },
    {
      id: 'aspirations',
      heading: 'Looking Ahead',
      body: 'Rather than locking myself into a single label or toolset too early, I want to build a durable technical and design foundation that can adapt over time—whether that leads toward software engineering, applied AI, product design, or independent work.',
    },
  ],
};
