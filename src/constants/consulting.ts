import type { FaqItem } from './content';
import Consulting1 from '../../assets/Consulting/Consult1.png';
import Consulting2 from '../../assets/Consulting/Consult2.png';
import Consulting3 from '../../assets/Consulting/Consult3.png';

export interface StageTab {
  id: string;
  label: string;
  headline: string;
  challenges: string[];
  howWeHelp: string[];
}

export interface ConsultingPoint {
  title: string;
  text: string;
}

export const consultingContent = {
  seo: {
    path: '/services/consulting',
    title: 'Technical Consulting — Clear Direction from Startup to Scale | Aveniq',
    description:
      'Calm, practical technical consulting: architecture reviews, tech stack selection, roadmap planning, code and security reviews, and CTO-style guidance.',
  },
  hero: {
    eyebrow: 'Technical Consulting',
    headline: 'Clear technical direction from startup to scale',
    lead: 'Practical engineering advice before you commit budget or mid-build—so your product stays simple, secure, and ready for the next stage.',
    ctaLabel: 'Get guidance',
    image: Consulting1,
    imageAlt: 'Founder and developer planning session',
    placeholder: 'Founder and developer planning session',
  },
  stages: [
    {
      id: 'idea',
      label: 'Idea',
      headline: 'Turn a rough concept into a realistic build plan.',
      challenges: [
        'Unsure which features belong in the first release',
        'Overwhelmed by framework, database, or AI choices',
        'Hard to estimate scope before speaking with developers',
      ],
      howWeHelp: [
        'Clarify the smallest version worth building first',
        'Recommend a practical, maintainable stack',
        'Map key risks, integrations, and milestones plainly',
      ],
    },
    {
      id: 'mvp',
      label: 'MVP',
      headline: 'Avoid costly shortcuts while moving toward launch.',
      challenges: [
        'Scope drifting as new ideas arrive mid-build',
        'Uncertain about auth, permissions, or data structure',
        'Want a second opinion on technical trade-offs',
      ],
      howWeHelp: [
        'Review data models, flows, and security basics early',
        'Keep the build focused on core user outcomes',
        'Flag technical debt that would slow post-launch updates',
      ],
    },
    {
      id: 'growth',
      label: 'Growth',
      headline: 'Untangle bottlenecks without halting new features.',
      challenges: [
        'Pages or workflows slowing down as usage expands',
        'Manual deployments or fragile third-party integrations',
        'Codebase becoming harder for new work to fit cleanly',
      ],
      howWeHelp: [
        'Identify high-impact performance and reliability fixes',
        'Outline CI/CD, monitoring, and backup improvements',
        'Create a phased refactor roadmap alongside feature work',
      ],
    },
    {
      id: 'scale',
      label: 'Scale',
      headline: 'Bring calm structure to larger technical decisions.',
      challenges: [
        'Coordinating multiple apps, APIs, or AI workflows',
        'Keeping access boundaries and auditability clear',
        'Planning long-term maintainability and handover',
      ],
      howWeHelp: [
        'Evaluate architecture boundaries and integration design',
        'Prioritize security hygiene and documentation standards',
        'Provide ongoing CTO-style check-ins as priorities shift',
      ],
    },
  ] as StageTab[],
  services: [
    {
      title: 'Architecture review',
      text: 'Plain-English assessment of your system design, data flows, and trade-offs before or during development.',
    },
    {
      title: 'Tech stack selection',
      text: 'Choose the simplest reliable tools for your product, budget, and future maintenance—without hype.',
    },
    {
      title: 'Roadmap planning',
      text: 'Sequence work into practical phases separating essential launch steps from later additions.',
    },
    {
      title: 'Code and security review',
      text: 'Inspect structure, validation, access boundaries, and key hygiene areas with prioritized fixes.',
    },
    {
      title: 'CTO-style guidance',
      text: 'Ongoing advisory check-ins to help founders evaluate options and unblock engineering decisions.',
    },
  ] as ConsultingPoint[],
  media: {
    architecture: {
      label: 'Architecture Review',
      title: 'See how every piece connects before you build.',
      text: 'We document data paths, API boundaries, and permission rules clearly so technical and non-technical stakeholders share one picture.',
      image: Consulting2,
      imageAlt: 'System architecture diagram',
      placeholder: 'System architecture diagram',
    },
    roadmap: {
      label: 'Roadmap Planning',
      title: 'Prioritize what matters now and park the rest.',
      text: 'A calm, sequenced roadmap helps you invest effort in the highest-value steps first and avoid expensive rework.',
      image: Consulting3,
      imageAlt: 'Product roadmap board',
      placeholder: 'Product roadmap board',
    },
  },
  howItWorks: [
    { title: 'Discovery call', text: 'Talk through your product, questions, and current constraints.' },
    { title: 'Review', text: 'Examine architecture, code, integrations, or planned scope.' },
    { title: 'Written recommendations', text: 'Receive clear, prioritized notes without unnecessary jargon.' },
    { title: 'Support', text: 'Follow up with Q&A or ongoing advisory as decisions come up.' },
  ] as ConsultingPoint[],
  deliverables: [
    {
      title: 'Architecture notes',
      text: 'Clear summary of recommended structure, data flow, and tool choices with plain-English reasoning.',
    },
    {
      title: 'Risk list',
      text: 'Key security, integration, or maintenance risks flagged early along with practical mitigation steps.',
    },
    {
      title: 'Prioritised roadmap',
      text: 'Sequenced action plan separating immediate fixes, first-release essentials, and future phases.',
    },
  ] as ConsultingPoint[],
  faqs: [
    {
      id: 'c-faq-1',
      question: 'Do we need a finished technical spec before talking?',
      answer: 'No. A rough idea, an existing app, or a short list of questions is all you need to start.',
    },
    {
      id: 'c-faq-2',
      question: 'Will you recommend simpler tools if a complex stack is unnecessary?',
      answer: 'Yes. The goal is reliable software that fits your needs, not adding tools just because they are trendy.',
    },
    {
      id: 'c-faq-3',
      question: 'Can you review code built by another developer or agency?',
      answer: 'Yes. We can review structure, performance basics, and security hygiene and share prioritized written feedback.',
    },
    {
      id: 'c-faq-4',
      question: 'Are we locked into hiring Aveniq to build afterward?',
      answer: 'Not at all. You can take the written recommendations and roadmap to your own team, or ask Aveniq to implement them.',
    },
    {
      id: 'c-faq-5',
      question: 'Can we book ongoing advisory check-ins?',
      answer: 'Yes. If you want regular guidance as your product evolves, we can set up a simple advisory rhythm.',
    },
  ] as FaqItem[],
  finalCta: {
    title: 'Want a clear second opinion before your next step?',
    lead: 'Share a short note about what you are planning or reviewing, and we will follow up calmly and directly.',
    buttonLabel: 'Get guidance',
    projectType: 'Not sure yet',
  },
};
