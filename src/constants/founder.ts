export interface FounderLinks {
  linkedin?: string;
  github?: string;
  email?: string;
}

export interface Founder {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  /** Optional imported photo (e.g. from `src/assets/founder.jpg`). When omitted, a neat initials avatar is shown. */
  photo?: string;
  /** Accessible alt text used when `photo` is provided. */
  photoAlt?: string;
  /** Leave any link empty to hide it on the card. */
  links: FounderLinks;
}

/**
 * Add co-founders by appending another object matching the `Founder` shape below.
 */
export const founders: Founder[] = [
  {
    id: 'suhani-akodiya',
    name: 'Suhani Akodiya',
    role: 'Founder',
    // bio: 'I founded Aveniq on a simple belief: great software starts with understanding the problem. I work closely with clients to engineer intelligent, secure products that are built to scale and keep improving long after launch.',
    bio: 'I build intelligent software that solves real problems, engineered to be secure, scalable and ready to grow with your business.',
    skills: [
      'LLM Integration',
      'AI Agents',
      'RAG Pipelines',
      'Intelligent Automation',
      'System Integration',
    ],
    links: {
      linkedin: '',
      github: '',
      email: '',
    },
  },
];
