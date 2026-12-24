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

export type ServiceIconName = 'web-apps' | 'mobile-apps' | 'ai' | 'automation' | 'websites' | 'maintenance';

export interface ServiceItem {
  id: string;
  icon: ServiceIconName;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface SecurityItem {
  id: string;
  title: string;
  text: string;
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
  tagline: 'Custom Web & App Development',
  email: 'hello@example.com',
  location: '[Your city / timezone]',
  availability: '[Booking status placeholder]',
  phone: '[+00 000 000 0000]',
  summary:
    'Aveniq is an app development company focused on custom web application development, full stack development, AI solutions, and long-term software maintenance.',
};

export const navLinks: NavLinkItem[] = [
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Process', to: '/process' },
  { label: 'FAQ', to: '/', hash: '#faq' },
];

export const primaryCtaLabel = 'Start your project';

export const heroContent = {
  eyebrow: 'Custom Web & App Development',
  headline: 'Custom Web & App Development, From Idea to Launch',
  subheadline:
    'Tell us what you want to build. We handle planning, design, full stack development, launch, and ongoing software maintenance—so you have one team from start to finish.',
  primaryCta: primaryCtaLabel,
  secondaryCta: 'View our work',
  workflowTitle: 'How a project moves',
  workflowSubtitle: 'From first message to live app',
};

export const workflowSteps: WorkflowStep[] = [
  {
    id: 'idea',
    index: '01',
    title: 'Share your idea',
    detail: 'Tell us what your app should do and who will use it.',
    statusLabel: 'Reviewed',
    payload: 'step: discovery_brief',
  },
  {
    id: 'build',
    index: '02',
    title: 'Design & build',
    detail: 'We map the screens, then handle full stack development in milestones.',
    statusLabel: 'In progress',
    payload: 'step: milestone_review',
  },
  {
    id: 'launch',
    index: '03',
    title: 'Secure launch',
    detail: 'HTTPS, login checks, validation, and backups configured before release.',
    statusLabel: 'Ready',
    payload: 'step: production_deploy',
  },
  {
    id: 'maintain',
    index: '04',
    title: 'Maintain & update',
    detail: 'We monitor the app, apply updates, and add new features as you grow.',
    statusLabel: 'Active',
    payload: 'step: ongoing_support',
  },
];

export const techStack: TechItem[] = [
  { name: 'Web Apps', category: 'Custom builds' },
  { name: 'Mobile Apps', category: 'iOS & Android' },
  { name: 'Full Stack Development', category: 'End to end' },
  { name: 'AI Solutions', category: 'Practical AI' },
  { name: 'Workflow Automation', category: 'Operations' },
  { name: 'Business Websites', category: 'Fast & clear' },
  { name: 'Software Maintenance', category: 'Monitoring' },
  { name: 'Feature Updates', category: 'Post-launch' },
  { name: 'Secure Login', category: 'Access' },
  { name: 'Role-Based Access', category: 'Permissions' },
  { name: 'HTTPS & Backups', category: 'Protection' },
];

export const services: ServiceItem[] = [
  {
    id: 'web-apps',
    icon: 'web-apps',
    title: 'Web app development',
    summary:
      'Custom web application development built around your workflow—dashboards, booking tools, learning platforms, and client portals.',
    deliverables: ['Full stack development', 'Admin panels', 'User accounts'],
  },
  {
    id: 'mobile-apps',
    icon: 'mobile-apps',
    title: 'Mobile app development',
    summary:
      'Mobile apps planned, designed, built, and released for the people who use your service on the go.',
    deliverables: ['UI flows', 'API connection', 'Store release prep'],
  },
  {
    id: 'ai-solutions',
    icon: 'ai',
    title: 'AI solutions',
    summary:
      'Practical AI solutions that help your team answer questions, sort requests, or automate routine drafting with clear guardrails.',
    deliverables: ['Document Q&A', 'Smart routing', 'Human review steps'],
  },
  {
    id: 'automation',
    icon: 'automation',
    title: 'Automation',
    summary:
      'Connect your forms, email, billing, and records so repetitive handoffs run automatically and require less manual typing.',
    deliverables: ['Workflow mapping', 'Tool integrations', 'Failure alerts'],
  },
  {
    id: 'websites',
    icon: 'websites',
    title: 'Websites',
    summary:
      'Fast, accessible websites written in plain language so visitors understand what you offer and know how to get in touch.',
    deliverables: ['Mobile-first layout', 'Search basics', 'Clear enquiry flow'],
  },
  {
    id: 'maintenance',
    icon: 'maintenance',
    title: 'Maintenance and support',
    summary:
      'Ongoing software maintenance after launch—monitoring uptime, applying updates, running backups, and building new features when you need them.',
    deliverables: ['Monitoring', 'Backups & updates', 'Feature additions'],
  },
];

export const processSteps: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Idea',
    summary:
      'You contact us with what you want to build. We listen to your goals, users, and must-have features.',
    output: 'Clear project goal summary',
  },
  {
    number: '02',
    title: 'Plan',
    summary:
      'We break the work into a simple scope, screen list, and timeline so you know what is included before we begin.',
    output: 'Scope plan & milestone schedule',
  },
  {
    number: '03',
    title: 'Design',
    summary:
      'We shape the layout and user flow so you can review how the application looks and works before coding.',
    output: 'Screen layouts & flow review',
  },
  {
    number: '04',
    title: 'Develop',
    summary:
      'We handle full stack development in steady milestones, sharing progress so you can test and give feedback.',
    output: 'Working staging builds',
  },
  {
    number: '05',
    title: 'Launch',
    summary:
      'We configure HTTPS, backups, and access controls, check the app on mobile and desktop, and deploy it live.',
    output: 'Live release & handover',
  },
  {
    number: '06',
    title: 'Maintain',
    summary:
      'After launch, we stay available for software maintenance—monitoring, fixing issues, applying updates, and adding new features.',
    output: 'Monitoring, updates & support',
  },
];

export const securityContent = {
  eyebrow: 'Built with security in mind',
  headline: 'Practical security steps included in every build.',
  lead: 'No software can promise zero risk. Instead, we focus on the essential practices that keep user accounts, data, and live applications protected during daily use.',
  items: [
    {
      id: 'secure-login',
      title: 'Secure login',
      text: 'Protected sign-in flows with hashed passwords and safe session handling so user accounts are properly guarded.',
    },
    {
      id: 'role-based-access',
      title: 'Role-based access',
      text: 'Permissions limit each person—such as admin, staff, or customer—to only the screens and actions meant for them.',
    },
    {
      id: 'https',
      title: 'HTTPS',
      text: 'All traffic between your users and the application is encrypted in transit using HTTPS.',
    },
    {
      id: 'input-validation',
      title: 'Input validation',
      text: 'Form and request inputs are checked on both the browser and server before data is stored or processed.',
    },
    {
      id: 'backups-updates',
      title: 'Backups and updates',
      text: 'Regular backups and scheduled software updates help keep your application recoverable and current after launch.',
    },
  ] as SecurityItem[],
};

export const aboutContent = {
  eyebrow: 'About Aveniq',
  headline: 'One app development company from first idea to ongoing care.',
  description:
    'When you reach out to Aveniq, we work with you directly to plan, design, build, and launch the application you need. After release, we monitor it, handle software maintenance, and add updates as your business grows. [Add your studio background, location, or team details here.]',
  placeholderNote: 'Placeholder details — replace with your real team, location, and studio story.',
  pillars: [
    {
      title: 'Plain-English planning',
      text: 'We explain choices clearly before writing code so you always know what is being built and why.',
    },
    {
      title: 'Full stack development',
      text: 'Design, frontend, backend, database, and deployment handled together as one coordinated build.',
    },
    {
      title: 'Support after launch',
      text: 'We do not disappear once the site goes live. Monitoring, fixes, and future updates stay easy to request.',
    },
    {
      title: 'Practical AI & automation',
      text: 'We only add AI solutions or automation where they genuinely save time for your team or users.',
    },
  ] as ValuePillar[],
};

export const faqs: FaqItem[] = [
  {
    id: 'faq-cost',
    question: 'How much does a custom web or mobile app cost?',
    answer:
      'Every project is quoted after we review your goals, screens, and features. [Placeholder: add your typical starting budget or pricing range here once finalized.]',
  },
  {
    id: 'faq-timeline',
    question: 'How long will my project take from idea to launch?',
    answer:
      'Smaller websites or automation workflows take less time than full custom web application development or mobile apps. You receive a milestone schedule during the Plan stage before development starts. [Placeholder: add your typical week ranges here.]',
  },
  {
    id: 'faq-maintenance',
    question: 'Do you handle software maintenance after launch?',
    answer:
      'Yes. We can monitor your live application, run backups, fix issues, and keep dependencies updated. [Placeholder: add your monthly maintenance plan details and response window here.]',
  },
  {
    id: 'faq-updates',
    question: 'Can you add new features or updates later?',
    answer:
      'Yes. We build applications so new pages, workflows, or AI solutions can be added cleanly in future phases whenever your needs change.',
  },
  {
    id: 'faq-security',
    question: 'How do you keep my application secure?',
    answer:
      'We build with practical safeguards including secure login, role-based access, HTTPS, input validation, backups, and regular updates. No system can promise zero risk, so we also discuss any specific privacy needs during planning.',
  },
  {
    id: 'faq-ownership',
    question: 'Who owns the code and accounts when the project is done?',
    answer:
      '[Placeholder: confirm your exact code ownership and payment-completion terms in your client agreement—for example, full source-code and account handover once final payment is complete.]',
  },
];

export const projectTypes = [
  'Web app development',
  'Mobile app development',
  'AI solutions',
  'Automation',
  'Website',
  'Maintenance and support',
  'Not sure yet',
];

export const footerLinks = {
  studio: [
    { label: 'Services', to: '/services' },
    { label: 'Work', to: '/work' },
    { label: 'Process', to: '/process' },
    { label: 'Security', to: '/', hash: '#security' },
    { label: 'FAQ', to: '/', hash: '#faq' },
  ],
  connect: [
    { label: primaryCtaLabel, to: '/contact' },
    { label: 'Contact form', to: '/', hash: '#contact' },
    { label: '[LinkedIn placeholder]', href: '#contact' },
    { label: '[GitHub placeholder]', href: '#contact' },
  ],
};
