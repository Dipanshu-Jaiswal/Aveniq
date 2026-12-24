export interface PageSeo {
  path: string;
  title: string;
  description: string;
  ogType?: 'website' | 'article';
}

/**
 * Replace `[your domain]` with your live domain (for example: `https://aveniq.io`)
 * in this file, `public/sitemap.xml`, `public/robots.txt`, and `index.html`.
 */
export const SITE_URL = 'https://[your domain]';

export const pageSeo: Record<'home' | 'services' | 'work' | 'process' | 'contact', PageSeo> = {
  home: {
    path: '/',
    title: 'Aveniq — Custom Web & App Development, From Idea to Launch',
    description:
      'Aveniq is an app development company offering custom web application development, full stack development, AI solutions, automation, and software maintenance.',
  },
  services: {
    path: '/services',
    title: 'Services — Web, Mobile, AI Solutions & Maintenance | Aveniq',
    description:
      'Explore Aveniq services: custom web application development, mobile apps, AI solutions, workflow automation, websites, and ongoing software maintenance.',
  },
  work: {
    path: '/work',
    title: 'Work — Applications Built by Aveniq',
    description:
      'See shipped applications built by Aveniq, an app development company focused on full stack development, practical features, and long-term support.',
  },
  process: {
    path: '/process',
    title: 'Our Process — Idea, Plan, Design, Develop, Launch | Aveniq',
    description:
      'Learn how Aveniq turns your idea into a live app in six clear stages: Idea, Plan, Design, Develop, Launch, and ongoing software maintenance.',
  },
  contact: {
    path: '/contact',
    title: 'Start Your Project — Contact Aveniq',
    description:
      'Tell Aveniq about the web app, mobile app, website, or AI solution you want to build. We handle full stack development, launch, and maintenance.',
  },
};

export function getCanonicalUrl(path: string): string {
  const normalized = path === '/' ? '' : path.replace(/\/+$/, '');
  return `${SITE_URL}${normalized || '/'}`;
}

export function getStructuredData(path: string) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Aveniq',
    url: SITE_URL,
    email: 'hello@example.com',
    description:
      'Aveniq is an app development company specializing in custom web application development, full stack development, AI solutions, automation, and software maintenance.',
  };

  if (path === '/' || path === '/services') {
    const servicesSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Custom Web & App Development',
      provider: {
        '@type': 'Organization',
        name: 'Aveniq',
        url: SITE_URL,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Aveniq Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Web app development',
              description:
                'Custom web application development and full stack development tailored to your workflows.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Mobile app development',
              description:
                'End-to-end mobile applications designed, built, launched, and maintained for your users.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'AI solutions',
              description:
                'Practical AI solutions integrated into your product or internal tools with clear boundaries.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Automation',
              description:
                'Connected workflows that handle repetitive tasks across forms, email, billing, and records.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Websites',
              description:
                'Fast, accessible business websites built for clarity, mobile devices, and search engines.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Maintenance and support',
              description:
                'Ongoing software maintenance, monitoring, backups, updates, and feature improvements after launch.',
            },
          },
        ],
      },
    };
    return [organization, servicesSchema];
  }

  return [organization];
}
