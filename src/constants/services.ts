export interface LedgerService {
  number: string;
  category: string;
  headline: string;
  description: string;
  ctaLabel: string;
  to: string;
  /** Matches an option from `projectTypes` in `src/constants/content.ts`. */
  projectType: string;
}

export const engineeringLedger: LedgerService[] = [
  {
    number: '01',
    category: 'AI Solutions',
    headline: 'AI that works within your rules.',
    description:
      'RAG pipelines, AI agents and LLM integration, with guardrails and human review.',
    ctaLabel: 'Explore AI',
    to: '/services/ai-solutions',
    projectType: 'AI solutions',
  },
  {
    number: '02',
    category: 'Product Engineering',
    headline: 'From first MVP to growing SaaS.',
    description:
      'We plan, design, build and launch complete products, then keep improving them.',
    ctaLabel: 'Build a product',
    to: '/services/product-engineering',
    projectType: 'Web app development',
  },
  {
    number: '03',
    category: 'Web Platforms',
    headline: 'Fast and accessible web apps.',
    description:
      'React and Next.js applications built for speed, usability and search visibility.',
    ctaLabel: 'Build for web',
    to: '/services/web-platforms',
    projectType: 'Website',
  },
  {
    number: '04',
    category: 'Cloud & DevOps',
    headline: 'Infrastructure ready to grow.',
    description: 'Cloud deployment, CI/CD pipelines, monitoring and backups.',
    ctaLabel: 'Plan my cloud',
    to: '/services/cloud-devops',
    projectType: 'Maintenance and support',
  },
  {
    number: '05',
    category: 'Technical Consulting',
    headline: 'Clear technical direction.',
    description: 'Architecture reviews and guidance before and during development.',
    ctaLabel: 'Get guidance',
    to: '/services/consulting',
    projectType: 'Not sure yet',
  },
];
