import { useEffect } from 'react';

export const SITE_URL = 'https://aloshe-portfolio.vercel.app';

export const DEFAULT_SEO = {
  title: 'Aloshe Joseph | BCA AI & ML Student & Web Developer in Kerala, India',
  description:
    'Portfolio of Aloshe Joseph, a BCA AI & ML student and web developer in Kerala, India. Explore web development projects, skills, and learning journey.',
  canonicalPath: '/',
  robots: 'index, follow',
};

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
}

function setMetaTag(attr: 'name' | 'property', key: string, value: string) {
  const selector = `meta[${attr}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

function setCanonicalLink(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

/**
 * Synchronizes document title, canonical URL, robots directive,
 * and Open Graph / Twitter metadata for the active SPA route.
 */
export function useDocumentMeta({
  title,
  description,
  canonicalPath,
  robots = 'index, follow',
}: DocumentMetaOptions) {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', robots);
    setCanonicalLink(canonicalUrl);

    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);

    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
  }, [title, description, canonicalPath, robots]);
}
