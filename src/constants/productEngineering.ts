import type { FaqItem } from './content';
import PE1 from '../../assets/Prouct-Engineer/PE1.png';
import PE2 from '../../assets/Prouct-Engineer/PE2.png';
import PE3 from '../../assets/Prouct-Engineer/PE3.png';
import PE4 from '../../assets/Prouct-Engineer/PE4.png';
import PE5 from '../../assets/Prouct-Engineer/PE5.png';

export interface ProductCapability {
  id: string;
  label: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  imageAlt: string;
  placeholder: string;
}

export interface ProductPoint {
  title: string;
  text: string;
}

export const productEngineeringContent = {
  seo: {
    path: '/services/product-engineering',
    title: 'Product Engineering — From First MVP to Growing SaaS | Aveniq',
    description:
      'Product engineering from Aveniq: MVPs, SaaS platforms, admin dashboards, and subscriptions—built with clean architecture, security, and ongoing support.',
  },
  hero: {
    eyebrow: 'Product Engineering',
    headline: 'From first MVP to growing SaaS.',
    lead: 'We turn rough product ideas into complete, dependable applications—handling scope, interface design, full stack development, launch, and continuous improvement.',
    primaryCta: 'Start your product',
    secondaryCta: 'See the journey',
    image: PE1,
    imageAlt: 'Finished product on laptop and phone',
    placeholder: 'Finished product on laptop and phone',
  },
  problems: [
    {
      title: 'Unclear idea or oversized scope',
      text: 'Trying to ship every feature on day one slows momentum. We shape the core user flow first so the initial release stays focused.',
    },
    {
      title: 'Slow, unpredictable delivery',
      text: 'When design and backend work happen in silos, surprises show up late. We work in visible milestones you can review along the way.',
    },
    {
      title: 'Hard-to-scale early code',
      text: 'Quick prototypes often tangle business logic and UI together. Clean structure and typed code keep future updates manageable.',
    },
  ] as ProductPoint[],
  builds: [
    {
      id: 'mvps',
      label: '01 · MVPs',
      title: 'Launch the core flow cleanly, ready to learn from real users.',
      summary:
        'Start with the essential screens, accounts, and backend logic needed to put a real working product into users’ hands—without disposable demo shortcuts.',
      points: ['Focused first-release scope', 'Real authentication & database', 'Clean base for later phases'],
      image: PE2,
      imageAlt: 'Wireframe or first prototype',
      placeholder: 'Wireframe or first prototype',
    },
    {
      id: 'saas-platforms',
      label: '02 · SaaS Platforms',
      title: 'Multi-user web platforms built around roles, plans, and workflows.',
      summary:
        'Build complete software products with workspaces, team invitations, role-based access, and modular backend APIs structured for growth.',
      points: ['Workspaces & user roles', 'Consistent UI component system', 'Scalable API & database design'],
      image: PE3,
      imageAlt: 'SaaS dashboard with plans and users',
      placeholder: 'SaaS dashboard with plans and users',
    },
    {
      id: 'admin-dashboards',
      label: '03 · Admin Dashboards',
      title: 'Operational tools that keep data clear and actions simple.',
      summary:
        'Give your team searchable tables, filters, status views, and clean controls to manage users, content, orders, or support without spreadsheet sprawl.',
      points: ['Structured tables & filters', 'Role-guarded admin actions', 'Clear activity visibility'],
      image: PE4,
      imageAlt: 'Admin panel with tables and charts',
      placeholder: 'Admin panel with tables and charts',
    },
    {
      id: 'payments-subscriptions',
      label: '04 · Payments & Subscriptions',
      title: 'Checkout flows and access rules wired reliably end to end.',
      summary:
        'Connect payment providers, handle webhooks safely, manage subscription states, and unlock product access only after confirmed payments.',
      points: ['One-time & recurring flows', 'Webhook verification', 'Graceful status handling'],
      image: PE5,
      imageAlt: 'Checkout or subscription screen',
      placeholder: 'Checkout or subscription screen',
    },
  ] as ProductCapability[],
  journey: [
    {
      title: 'Idea',
      text: 'Clarify the problem, audience, and essential features before writing code.',
    },
    {
      title: 'MVP',
      text: 'Design and build the core working product in steady, reviewable milestones.',
    },
    {
      title: 'Launch',
      text: 'Configure HTTPS, backups, validation, and monitoring, then release live.',
    },
    {
      title: 'Growth',
      text: 'Add new features, optimize performance, and maintain the platform as usage evolves.',
    },
  ] as ProductPoint[],
  quality: [
    { title: 'Clean architecture', text: 'Typed, modular codebases separated by concern so features stay easy to extend.' },
    { title: 'Testing', text: 'Validation across core user flows, forms, edge cases, and build checks before release.' },
    { title: 'Security', text: 'Secure login, role-based access, HTTPS, input validation, and safe secret handling.' },
    { title: 'CI/CD', text: 'Automated build and deployment pipelines so updates go live smoothly and consistently.' },
    { title: 'Monitoring', text: 'Error logging and uptime checks so issues are spotted and addressed early.' },
  ] as ProductPoint[],
  deliverables: [
    { title: 'Scope', text: 'Plain-English feature breakdown, user flow map, and clear milestone plan.' },
    { title: 'Designs', text: 'Responsive screen layouts and reusable component styling for desktop and mobile.' },
    { title: 'Source code', text: 'Clean repository with typed frontend, backend APIs, and database migrations.' },
    { title: 'Documentation', text: 'Setup notes, environment guide, and architecture overview for easy handover.' },
    { title: 'Support', text: 'Optional post-launch maintenance, bug fixes, updates, and new feature work.' },
  ] as ProductPoint[],
  technologies: [
    'React',
    'TypeScript',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'REST APIs',
    'Tailwind CSS',
    'CI/CD',
    'Payments & Webhooks',
  ],
  faqs: [
    {
      id: 'pe-faq-1',
      question: 'Can you help narrow down an idea into an MVP?',
      answer:
        'Yes. We work through your goals together and separate essential first-release features from ideas better saved for later phases.',
    },
    {
      id: 'pe-faq-2',
      question: 'Do you handle both the interface and the backend?',
      answer:
        'Yes. We cover full stack development—screens, APIs, database schema, authentication, payments, and deployment.',
    },
    {
      id: 'pe-faq-3',
      question: 'How do I follow progress while the product is built?',
      answer:
        'We build in clear milestones with working preview links so you can test features and share feedback along the way.',
    },
    {
      id: 'pe-faq-4',
      question: 'Can payments and subscriptions be added later instead of day one?',
      answer:
        'Yes. If you want to validate the core workflow first, we structure the user and plan models cleanly so billing plugs in smoothly when ready.',
    },
    {
      id: 'pe-faq-5',
      question: 'Will my team be able to maintain the codebase after launch?',
      answer:
        'Yes. You receive clean, typed source code with setup documentation and an architecture overview—or Aveniq can handle ongoing maintenance for you.',
    },
  ] as FaqItem[],
  finalCta: {
    title: 'Ready to move your product from idea to launch?',
    lead: 'Share a short overview of what you want to build and we will reply with a clear starting plan.',
    buttonLabel: 'Start your product',
    projectType: 'Web app development',
  },
};
