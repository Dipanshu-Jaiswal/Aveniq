import type { FaqItem } from './content';

export type ServiceSlug =
  | 'ai-solutions'
  | 'product-engineering'
  | 'web-platforms'
  | 'cloud-devops'
  | 'consulting';

export interface ServiceDetailPoint {
  title: string;
  text: string;
}

export interface ServiceProcessItem {
  title: string;
  text: string;
}

export interface ServicePageData {
  slug: ServiceSlug;
  path: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  lead: string;
  ctaLabel: string;
  projectType: string;
  problems: ServiceDetailPoint[];
  deliverables: ServiceDetailPoint[];
  process: ServiceProcessItem[];
  technologies: string[];
  faqs: FaqItem[];
  finalCta: {
    title: string;
    lead: string;
    buttonLabel: string;
  };
}

export const servicePages: Record<ServiceSlug, ServicePageData> = {
  'ai-solutions': {
    slug: 'ai-solutions',
    path: '/services/ai-solutions',
    seoTitle: 'AI Solutions — RAG Pipelines, Agents & LLM Integration | Aveniq',
    seoDescription:
      'Practical AI solutions built with clear rules: RAG pipelines, AI agents, and LLM integration with validation, access boundaries, and human review.',
    eyebrow: 'AI Solutions',
    headline: 'AI that works within your rules.',
    lead: 'We integrate language models into real workflows—grounded in your documents, checked before acting, and designed with human review where it matters.',
    ctaLabel: 'Explore AI for my team',
    projectType: 'AI solutions',
    problems: [
      {
        title: 'Answers that drift or invent facts',
        text: 'Raw prompts can guess when information is missing. We ground responses in approved sources and show where each answer came from.',
      },
      {
        title: 'Manual sorting and repetitive drafting',
        text: 'Teams lose time reading long PDFs, tagging requests, and writing first drafts by hand across disconnected tools.',
      },
      {
        title: 'Unclear safety and access boundaries',
        text: 'Staff should only retrieve data meant for their role, with sensible limits on what an AI workflow can read or send.',
      },
    ],
    deliverables: [
      {
        title: 'RAG pipelines',
        text: 'Document ingestion, chunking, search indexing, and cited answers over your approved knowledge base.',
      },
      {
        title: 'AI agents & routing',
        text: 'Guided multi-step workflows that classify requests, prepare drafts, or trigger approved tool actions.',
      },
      {
        title: 'LLM integration',
        text: 'Clean backend APIs connecting models to your existing product, dashboard, or internal database.',
      },
      {
        title: 'Guardrails & review flows',
        text: 'Input validation, structured outputs, fallback messages, and approval steps before sensitive actions run.',
      },
    ],
    process: [
      { title: 'Use-case scope', text: 'Pick one focused workflow with clear inputs and expected outputs.' },
      { title: 'Data & rules', text: 'Prepare source documents, access permissions, and boundary checks.' },
      { title: 'Build & evaluate', text: 'Test answers on real example questions and tune prompts and retrieval.' },
      { title: 'Launch & monitor', text: 'Deploy with logging so quality and costs stay visible after release.' },
    ],
    technologies: ['Python', 'TypeScript', 'Node.js', 'LLM APIs', 'Vector Search', 'PostgreSQL', 'REST APIs', 'Webhooks'],
    faqs: [
      {
        id: 'ai-faq-1',
        question: 'Can AI answer only from our own documents?',
        answer: 'Yes. Using retrieval-augmented generation (RAG), answers are grounded in your approved files and can display source references.',
      },
      {
        id: 'ai-faq-2',
        question: 'Do we keep humans in the loop?',
        answer: 'Yes. For emails, updates, or decisions that need judgement, we build review steps so your team approves outputs before anything is sent.',
      },
      {
        id: 'ai-faq-3',
        question: 'Can you integrate AI into our existing app?',
        answer: 'Yes. We typically add AI features through a clean backend service that plugs into your current web app or internal tools.',
      },
      {
        id: 'ai-faq-4',
        question: 'What happens if the model does not know the answer?',
        answer: 'We configure clear fallback behaviour so the assistant states when information is missing rather than guessing.',
      },
    ],
    finalCta: {
      title: 'Ready to add practical AI to your workflow?',
      lead: 'Tell us which manual process or document problem you want to tackle first.',
      buttonLabel: 'Start your AI project',
    },
  },

  'product-engineering': {
    slug: 'product-engineering',
    path: '/services/product-engineering',
    seoTitle: 'Product Engineering — MVP to Growing SaaS | Aveniq',
    seoDescription:
      'End-to-end product engineering for founders and teams. We plan, design, build, launch, and maintain complete web applications and SaaS products.',
    eyebrow: 'Product Engineering',
    headline: 'From first MVP to growing SaaS.',
    lead: 'We turn product ideas into complete, maintainable applications—handling planning, interface design, full stack development, launch, and post-launch iteration.',
    ctaLabel: 'Build a product',
    projectType: 'Web app development',
    problems: [
      {
        title: 'Scope creep before the first release',
        text: 'Trying to build every idea at once slows launch. We narrow the first release to the core flow users actually need.',
      },
      {
        title: 'Disconnected design and engineering',
        text: 'When screens and backend logic are planned separately, rework piles up. We plan both together from day one.',
      },
      {
        title: 'Hard-to-maintain early code',
        text: 'Shortcuts made for a demo become painful later. We use typed code, clear folder structure, and readable documentation.',
      },
    ],
    deliverables: [
      {
        title: 'Product scope & user flows',
        text: 'A clear feature breakdown, screen list, and milestone plan before coding begins.',
      },
      {
        title: 'Interface & design system',
        text: 'Responsive, accessible screens built with reusable components so future pages stay consistent.',
      },
      {
        title: 'Full stack application',
        text: 'Frontend, backend APIs, database schema, authentication, and role-based permissions built together.',
      },
      {
        title: 'Launch & ongoing iteration',
        text: 'Deployment, backups, monitoring, and structured sprints for new features after release.',
      },
    ],
    process: [
      { title: 'Plan', text: 'Define the core problem, target users, and first-release scope.' },
      { title: 'Design', text: 'Review screen layouts, states, and data flows early.' },
      { title: 'Develop', text: 'Ship working staging builds in steady, visible milestones.' },
      { title: 'Launch & grow', text: 'Deploy live and continue with updates and maintenance.' },
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST APIs', 'Tailwind CSS', 'Authentication', 'CI/CD'],
    faqs: [
      {
        id: 'prod-faq-1',
        question: 'Can you help define the MVP scope with us?',
        answer: 'Yes. We break down your idea into a practical first version so you can launch clearly and gather real feedback before adding extras.',
      },
      {
        id: 'prod-faq-2',
        question: 'Do you build both frontend and backend?',
        answer: 'Yes. We handle full stack development—user interface, API layer, database design, auth, and deployment.',
      },
      {
        id: 'prod-faq-3',
        question: 'Can we add features in later phases?',
        answer: 'Yes. Products are structured with clean, modular code so new screens, integrations, and AI features fit smoothly later.',
      },
      {
        id: 'prod-faq-4',
        question: 'What happens after launch?',
        answer: 'We provide handover documentation and remain available for software maintenance, monitoring, and new feature updates.',
      },
    ],
    finalCta: {
      title: 'Have a product idea ready to build?',
      lead: 'Share a short overview of what you want to launch and we will map out the next steps.',
      buttonLabel: 'Start your product',
    },
  },

  'web-platforms': {
    slug: 'web-platforms',
    path: '/services/web-platforms',
    seoTitle: 'Web Platforms — Fast, Accessible React & Next.js Sites | Aveniq',
    seoDescription:
      'Fast, responsive, and accessible web platforms built with React, TypeScript, and Next.js for strong usability, speed, and search visibility.',
    eyebrow: 'Web Platforms',
    headline: 'Fast and accessible web apps.',
    lead: 'We build responsive websites and web platforms engineered for quick load times, clear navigation, keyboard accessibility, and clean search indexing.',
    ctaLabel: 'Build for web',
    projectType: 'Website',
    problems: [
      {
        title: 'Slow loading on mobile devices',
        text: 'Heavy scripts and unoptimized assets push visitors away before your message even appears.',
      },
      {
        title: 'Confusing layout or weak clarity',
        text: 'When visitors cannot quickly see what you offer or how to reach you, enquiries drop off.',
      },
      {
        title: 'Poor search and accessibility basics',
        text: 'Missing headings, meta descriptions, semantic HTML, or contrast issues hurt both users and search engines.',
      },
    ],
    deliverables: [
      {
        title: 'Responsive web builds',
        text: 'Mobile-first React or Next.js layouts verified across phone, tablet, and desktop screen sizes.',
      },
      {
        title: 'Technical SEO setup',
        text: 'Clean heading order, unique titles, meta descriptions, canonical URLs, sitemap, and structured data.',
      },
      {
        title: 'Accessibility polish',
        text: 'Semantic landmarks, readable contrast, keyboard navigation, and reduced-motion support.',
      },
      {
        title: 'Performance hygiene',
        text: 'Lazy-loaded routes, lean bundles, and pre-rendered public HTML where appropriate.',
      },
    ],
    process: [
      { title: 'Structure', text: 'Plan pages, clear copy hierarchy, and enquiry flows.' },
      { title: 'Design', text: 'Create a calm, consistent visual system for desktop and mobile.' },
      { title: 'Build', text: 'Implement accessible components, animations, and SEO metadata.' },
      { title: 'Verify & launch', text: 'Check responsiveness, build output, and live deployment.' },
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'Semantic HTML', 'Structured Data', 'Pre-rendering'],
    faqs: [
      {
        id: 'web-faq-1',
        question: 'Will my site work smoothly on mobile?',
        answer: 'Yes. Every layout is built mobile-first with comfortable tap targets, readable text sizes, and zero horizontal scrolling.',
      },
      {
        id: 'web-faq-2',
        question: 'Do you include SEO basics in the build?',
        answer: 'Yes. We set up proper heading order, unique titles and meta descriptions, canonical links, Open Graph tags, sitemap.xml, and robots.txt.',
      },
      {
        id: 'web-faq-3',
        question: 'Can you redesign an existing website?',
        answer: 'Yes. We can modernize your layout, improve speed, and keep your existing page URLs working cleanly.',
      },
      {
        id: 'web-faq-4',
        question: 'Do animations respect reduced-motion settings?',
        answer: 'Yes. All motion effects respect prefers-reduced-motion so users who prefer less movement get a calm static view.',
      },
    ],
    finalCta: {
      title: 'Need a faster, clearer web platform?',
      lead: 'Tell us about your site or web app goals and we will outline a straightforward plan.',
      buttonLabel: 'Start your web project',
    },
  },

  'cloud-devops': {
    slug: 'cloud-devops',
    path: '/services/cloud-devops',
    seoTitle: 'Cloud & DevOps — Deployment, CI/CD & Monitoring | Aveniq',
    seoDescription:
      'Reliable cloud deployment, CI/CD pipelines, HTTPS, monitoring, backups, and ongoing software maintenance built to keep your app running smoothly.',
    eyebrow: 'Cloud & DevOps',
    headline: 'Infrastructure ready to grow.',
    lead: 'We set up repeatable deployments, automated builds, HTTPS, backups, and monitoring so releasing updates stays calm and predictable.',
    ctaLabel: 'Plan my cloud',
    projectType: 'Maintenance and support',
    problems: [
      {
        title: 'Fragile manual deployments',
        text: 'Uploading files by hand or guessing environment settings leads to avoidable downtime during updates.',
      },
      {
        title: 'No visibility when something breaks',
        text: 'Without basic monitoring and logs, issues go unnoticed until a customer reports them.',
      },
      {
        title: 'Missing backups and update routines',
        text: 'Unbacked databases and outdated dependencies create unnecessary risk as an app grows.',
      },
    ],
    deliverables: [
      {
        title: 'Cloud deployment setup',
        text: 'Clean hosting, environment configuration, custom domains, and HTTPS configured from the start.',
      },
      {
        title: 'CI/CD pipelines',
        text: 'Automated build, type-check, and deploy workflows triggered directly from your repository.',
      },
      {
        title: 'Monitoring & alerts',
        text: 'Basic uptime checks and error logging so your team spots problems early.',
      },
      {
        title: 'Backups & maintenance',
        text: 'Scheduled database backup setups and routine dependency and security updates.',
      },
    ],
    process: [
      { title: 'Audit', text: 'Review your current hosting, domain, secrets, and release flow.' },
      { title: 'Automate', text: 'Set up repeatable build and deployment pipelines.' },
      { title: 'Protect', text: 'Configure HTTPS, role boundaries, and backup routines.' },
      { title: 'Monitor', text: 'Keep health checks, logs, and updates running smoothly.' },
    ],
    technologies: ['Docker', 'CI/CD Pipelines', 'GitHub Actions', 'HTTPS / TLS', 'Cloud Hosting', 'PostgreSQL Backups', 'Logging', 'Monitoring'],
    faqs: [
      {
        id: 'cloud-faq-1',
        question: 'Can you work with our existing hosting account?',
        answer: 'Yes. Infrastructure is configured under your own cloud accounts so you keep full ownership and control.',
      },
      {
        id: 'cloud-faq-2',
        question: 'How do automated deployments help my team?',
        answer: 'Every release runs the same build and verification steps automatically, reducing manual mistakes and speeding up updates.',
      },
      {
        id: 'cloud-faq-3',
        question: 'Do you set up database backups?',
        answer: 'Yes. We configure scheduled backups so data can be restored if an accidental deletion or issue occurs.',
      },
      {
        id: 'cloud-faq-4',
        question: 'Can you handle ongoing updates after setup?',
        answer: 'Yes. We offer ongoing software maintenance for monitoring, dependency updates, and fixes.',
      },
    ],
    finalCta: {
      title: 'Want smoother, safer deployments?',
      lead: 'Share how your app is currently hosted and what you would like to automate or improve.',
      buttonLabel: 'Plan my cloud setup',
    },
  },

  consulting: {
    slug: 'consulting',
    path: '/services/consulting',
    seoTitle: 'Technical Consulting — Architecture & Guidance | Aveniq',
    seoDescription:
      'Clear technical consulting, architecture reviews, and practical engineering guidance before and during web, mobile, or AI application development.',
    eyebrow: 'Technical Consulting',
    headline: 'Clear technical direction.',
    lead: 'Get straightforward architecture reviews, stack guidance, and scope planning before you commit budget—or a second pair of eyes during active development.',
    ctaLabel: 'Get guidance',
    projectType: 'Not sure yet',
    problems: [
      {
        title: 'Unsure which tools or stack fit',
        text: 'Choosing overly complex tools slows small teams down, while under-building creates painful rewrites.',
      },
      {
        title: 'Unclear technical risk before building',
        text: 'Integrations, data flows, and security boundaries are much cheaper to untangle on paper than mid-sprint.',
      },
      {
        title: 'Stalled or hard-to-change codebases',
        text: 'A focused review helps pinpoint bottlenecks and prioritize practical refactors without halting progress.',
      },
    ],
    deliverables: [
      {
        title: 'Architecture review',
        text: 'A plain-English evaluation of your system design, data flow, and scaling considerations.',
      },
      {
        title: 'Build roadmap & scope',
        text: 'Prioritized phases separating essential first-release work from later nice-to-haves.',
      },
      {
        title: 'Integration & AI assessment',
        text: 'Honest feedback on where automation or AI solutions add real value—and where simpler logic is better.',
      },
      {
        title: 'Ongoing advisory calls',
        text: 'Practical engineering check-ins to unblock decisions during active development.',
      },
    ],
    process: [
      { title: 'Listen', text: 'Understand your goals, current setup, and constraints.' },
      { title: 'Review', text: 'Examine architecture, workflows, risks, and trade-offs.' },
      { title: 'Recommend', text: 'Deliver clear, actionable options in plain language.' },
      { title: 'Support', text: 'Stay available as questions come up during the build.' },
    ],
    technologies: ['System Design', 'API Architecture', 'Database Modeling', 'Security Reviews', 'Performance Audits', 'AI Feasibility', 'Build vs Buy'],
    faqs: [
      {
        id: 'cons-faq-1',
        question: 'Do we need a finished spec before booking a call?',
        answer: 'No. A rough idea or list of questions is enough to start a productive conversation.',
      },
      {
        id: 'cons-faq-2',
        question: 'Will you tell us if a simpler solution works better?',
        answer: 'Yes. We recommend the simplest approach that reliably solves the problem rather than adding unnecessary complexity.',
      },
      {
        id: 'cons-faq-3',
        question: 'Can you review an existing project built by another team?',
        answer: 'Yes. We can review architecture, code structure, performance, and basic security hygiene and share prioritized recommendations.',
      },
      {
        id: 'cons-faq-4',
        question: 'Can consulting lead into full development?',
        answer: 'Yes, if you want Aveniq to build the plan afterward—or you can take the roadmap to your own internal team.',
      },
    ],
    finalCta: {
      title: 'Need clarity before your next technical decision?',
      lead: 'Tell us what you are weighing up and we will reply with practical next steps.',
      buttonLabel: 'Get technical guidance',
    },
  },
};

export const servicePageList: ServicePageData[] = Object.values(servicePages);
