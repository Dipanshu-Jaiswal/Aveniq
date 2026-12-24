export interface NavLinkItem {
  label: string;
  to: string;
  hash?: string;
}

export interface WorkflowStep {
  id: string;
  index: string;
  title: string;
  detail: string;
  statusLabel: string;
  payload: string;
}

export interface TechItem {
  name: string;
  category: string;
}

export type ServiceIconName = 'automation' | 'ai' | 'web' | 'apps' | 'seo';

export interface ServiceItem {
  id: string;
  icon: ServiceIconName;
  title: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
}

export type WorkPreviewKind = 'automation' | 'assistant' | 'commerce' | 'portal';

export interface WorkItem {
  id: string;
  title: string;
  badge: 'Concept';
  category: string;
  summary: string;
  tags: string[];
  preview: WorkPreviewKind;
  note: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  summary: string;
  output: string;
}

export interface ValuePillar {
  title: string;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const brand = {
  name: 'Aveniq',
  tagline: 'Software & AI Studio',
  email: 'hello@example.com',
  location: '[Your city / timezone]',
  availability: '[Booking status placeholder]',
  phone: '[+00 000 000 0000]',
  summary:
    'We design and engineer custom automation, AI integrations, web platforms, and apps for teams ready to replace manual bottlenecks with reliable systems.',
};

export const navLinks: NavLinkItem[] = [
  { label: 'Services', to: '/', hash: '#services' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/', hash: '#about' },
  { label: 'FAQ', to: '/', hash: '#faq' },
];

export const heroContent = {
  eyebrow: 'Software & AI Studio',
  headline: 'Ship intelligent software that removes busywork.',
  subheadline:
    'Aveniq designs and builds workflow automation, AI integrations, websites, apps, and search-ready foundations—engineered end to end.',
  primaryCta: 'Book a call',
  secondaryCta: 'Explore work',
  workflowTitle: 'Example workflow',
  workflowSubtitle: 'Concept automation loop',
};

export const workflowSteps: WorkflowStep[] = [
  {
    id: 'order',
    index: '01',
    title: 'Order received',
    detail: 'New request captured from web form or store.',
    statusLabel: 'Triggered',
    payload: 'event: order.created',
  },
  {
    id: 'check',
    index: '02',
    title: 'Smart check',
    detail: 'Fields validated, inventory and rules verified.',
    statusLabel: 'Verified',
    payload: 'rule: stock_ok · risk_low',
  },
  {
    id: 'invoice',
    index: '03',
    title: 'Invoice sent',
    detail: 'PDF invoice generated and queued via billing API.',
    statusLabel: 'Generated',
    payload: 'doc: INV-DEMO-042.pdf',
  },
  {
    id: 'update',
    index: '04',
    title: 'Team update',
    detail: 'Summary posted to Slack and CRM record synced.',
    statusLabel: 'Delivered',
    payload: 'channel: #ops-alerts',
  },
];

export const techStack: TechItem[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Vite', category: 'Tooling' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Python', category: 'AI & Data' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'OpenAI API', category: 'AI' },
  { name: 'n8n / Webhooks', category: 'Automation' },
  { name: 'Docker', category: 'Infra' },
  { name: 'REST & GraphQL', category: 'APIs' },
  { name: 'Playwright', category: 'Testing' },
  { name: 'Technical SEO', category: 'Growth' },
];

export const services: ServiceItem[] = [
  {
    id: 'automation',
    icon: 'automation',
    title: 'Automation',
    summary:
      'Connect your forms, CRMs, spreadsheets, and billing tools so repetitive handoffs run reliably in the background.',
    deliverables: ['Workflow mapping', 'Webhook pipelines', 'Error alerts'],
    featured: true,
  },
  {
    id: 'ai-integration',
    icon: 'ai',
    title: 'AI integration',
    summary:
      'Embed practical AI into daily operations—document Q&A, smart routing, drafting helpers, and structured extraction.',
    deliverables: ['Knowledge retrieval', 'Guardrails & evals', 'API orchestration'],
    featured: true,
  },
  {
    id: 'web',
    icon: 'web',
    title: 'Web',
    summary:
      'Fast, accessible marketing sites and conversion-focused landing pages crafted with clean architecture and responsive polish.',
    deliverables: ['Design systems', 'Responsive builds', 'Core Web Vitals'],
  },
  {
    id: 'apps',
    icon: 'apps',
    title: 'Apps',
    summary:
      'Custom web applications, client portals, and internal dashboards tailored to how your team actually operates.',
    deliverables: ['Auth & roles', 'Dashboards', 'Scalable APIs'],
  },
  {
    id: 'seo',
    icon: 'seo',
    title: 'SEO',
    summary:
      'Technical search foundations built right into your code—semantic markup, speed optimization, structured data, and indexing hygiene.',
    deliverables: ['Schema markup', 'Site speed', 'Metadata architecture'],
  },
];

export const workItems: WorkItem[] = [
  {
    id: 'ops-flow-concept',
    title: 'Order-to-Invoice Engine',
    badge: 'Concept',
    category: 'Automation',
    summary:
      'Demo pipeline that listens for incoming orders, validates line items, generates branded invoices, and alerts operations automatically.',
    tags: ['Webhooks', 'Queueing', 'Billing API'],
    preview: 'automation',
    note: 'Concept demo — placeholder workflow architecture.',
  },
  {
    id: 'doc-copilot-concept',
    title: 'Internal Knowledge Assistant',
    badge: 'Concept',
    category: 'AI Integration',
    summary:
      'Concept workspace allowing support and ops staff to query SOPs, policies, and product docs with grounded citations.',
    tags: ['RAG', 'Citations', 'Access Control'],
    preview: 'assistant',
    note: 'Concept demo — no live client data shown.',
  },
  {
    id: 'studio-store-concept',
    title: 'Modular Commerce Site',
    badge: 'Concept',
    category: 'Web & SEO',
    summary:
      'Concept storefront built for speed, structured product schema, clean filtering, and frictionless mobile checkout.',
    tags: ['React', 'Schema', 'Performance'],
    preview: 'commerce',
    note: 'Concept demo — sample interface layout.',
  },
  {
    id: 'client-portal-concept',
    title: 'Operations Client Portal',
    badge: 'Concept',
    category: 'Web App',
    summary:
      'Concept dashboard where customers track project milestones, approve deliverables, and review invoices in one place.',
    tags: ['TypeScript', 'Dashboards', 'Role Auth'],
    preview: 'portal',
    note: 'Concept demo — illustrative UI preview.',
  },
];

export const processSteps: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Discover',
    summary:
      'We map your goals, existing tools, and bottlenecks to define the smallest scope that delivers real value.',
    output: 'Scope brief & workflow map',
  },
  {
    number: '02',
    title: 'Design',
    summary:
      'You review interactive layouts, data flows, and system architecture before production code begins.',
    output: 'UI prototype & technical plan',
  },
  {
    number: '03',
    title: 'Build',
    summary:
      'We develop in clean, visible milestones with clear check-ins so you can test features as they take shape.',
    output: 'Working staging releases',
  },
  {
    number: '04',
    title: 'Launch',
    summary:
      'We deploy, verify performance and monitoring, hand over documentation, and stay available for iteration.',
    output: 'Production deploy & handover',
  },
];

export const aboutContent = {
  eyebrow: 'About Aveniq',
  headline: 'Built like a product team, priced like a focused studio.',
  description:
    'Aveniq is an independent software and AI studio helping founders and growing teams turn complex workflows into calm, dependable software. [Add your studio origin story, founding year, or team bio here.]',
  placeholderNote: 'Placeholder details — replace with your real team, location, and studio highlights.',
  pillars: [
    {
      title: 'Clarity before code',
      text: 'Every engagement starts with a plain-English spec and visual flow so there are no surprises halfway through.',
    },
    {
      title: 'Practical AI, not hype',
      text: 'We only recommend AI where it saves measurable effort or improves quality—with human review built in.',
    },
    {
      title: 'Built to hand over cleanly',
      text: 'Typed codebases, clear documentation, and zero unnecessary lock-in so your team owns what we build.',
    },
    {
      title: 'Direct senior communication',
      text: 'You talk directly with the people designing and engineering your product—no layers of account managers.',
    },
  ] as ValuePillar[],
};

export const faqs: FaqItem[] = [
  {
    id: 'faq-timeline',
    question: 'How long does a typical project take?',
    answer:
      'Smaller automation workflows or focused websites typically take a few weeks. Custom web apps and multi-step AI integrations take longer depending on scope, integrations, and review cycles. After our discovery call, you receive a milestone schedule before any work starts.',
  },
  {
    id: 'faq-pricing',
    question: 'How do you price projects?',
    answer:
      'We work with clear fixed-scope proposals for well-defined builds, or monthly sprint retainers for ongoing iteration. Pricing placeholders and exact bands can be discussed on your intro call based on your goals.',
  },
  {
    id: 'faq-ownership',
    question: 'Do we own the code and accounts?',
    answer:
      'Yes. Once final payment is settled, you own the source code, designs, and documentation. Third-party services and cloud accounts are always set up under your own ownership.',
  },
  {
    id: 'faq-ai-data',
    question: 'How do you handle data privacy with AI features?',
    answer:
      'We follow least-privilege access, use API providers configured not to train on customer payloads where supported, and keep sensitive records scoped with clear boundaries. We review security requirements with you during Discovery.',
  },
  {
    id: 'faq-existing-stack',
    question: 'Can you work with our existing website or tools?',
    answer:
      'Yes. Many projects plug directly into your current CRM, email, billing, or internal databases via APIs and webhooks—no need to rebuild everything from scratch unless it makes sense.',
  },
  {
    id: 'faq-after-launch',
    question: 'What happens after launch?',
    answer:
      'We include a handover walkthrough and documentation so your team feels confident using the system. If you want ongoing monitoring, updates, or new features, we offer flexible support retainers.',
  },
];

export const projectTypes = [
  'Automation',
  'AI integration',
  'Website',
  'Web app',
  'SEO & performance',
  'Not sure yet',
];

export const footerLinks = {
  studio: [
    { label: 'Services', to: '/services' },
    { label: 'Work', to: '/work' },
    { label: 'Process', to: '/process' },
    { label: 'About', to: '/', hash: '#about' },
    { label: 'FAQ', to: '/', hash: '#faq' },
  ],
  connect: [
    { label: 'Book a call', to: '/', hash: '#contact' },
    { label: 'Contact page', to: '/contact' },
    { label: '[LinkedIn placeholder]', href: '#contact' },
    { label: '[GitHub placeholder]', href: '#contact' },
  ],
};
