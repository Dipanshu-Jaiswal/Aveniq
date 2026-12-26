import type { FaqItem } from './content';
import aiHeroImage from '../../assets/AI -dashboard/AI1.png';
import AI2 from '../../assets/AI -dashboard/AI2.png';
import AI3 from '../../assets/AI -dashboard/AI3.png';
import AI4 from '../../assets/AI -dashboard/AI4.png';
import AI5 from '../../assets/AI -dashboard/AI5.png';

export interface AiCapability {
  id: string;
  label: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  imageAlt: string;
  placeholder: string;
}

export interface AiPoint {
  title: string;
  text: string;
}

export const aiSolutionsContent = {
  seo: {
    path: '/services/ai-solutions',
    title: 'AI Solutions — LLM Integration, Agents & RAG | Aveniq',
    description:
      'Editorial guide to Aveniq AI solutions: LLM integration, AI agents, RAG pipelines, and workflow automation with guardrails and human review.',
  },
  hero: {
    eyebrow: 'AI Solutions',
    headline: 'Thoughtful AI built for real operations.',
    lead: 'We design and integrate language models, retrieval pipelines, and guided automation around your documents, permissions, and review process.',
    primaryCta: 'Start an AI project',
    secondaryCta: 'See how RAG works',
    image: aiHeroImage,
    imageAlt: 'AI dashboard and assistant interface',
    placeholder: 'AI dashboard or assistant interface',
  },
  problems: [
    {
      title: 'Answers that drift from your facts',
      text: 'Unconstrained models can invent details when information is missing. Grounded retrieval keeps answers tied to approved documents.',
    },
    {
      title: 'Slow, repetitive document work',
      text: 'Teams spend hours searching SOPs, summarizing notes, and drafting routine responses across separate tools.',
    },
    {
      title: 'Unclear boundaries around data',
      text: 'Without role-based access and review gates, connecting AI to internal records creates unnecessary risk.',
    },
  ] as AiPoint[],
  capabilities: [
    {
      id: 'llm-integration',
      label: '01 · LLM Integration',
      title: 'Assistants embedded directly inside your product.',
      summary:
        'Connect language models cleanly into your existing web app, internal dashboard, or customer workflow—with structured outputs and reliable fallbacks.',
      points: ['Prompt & output validation', 'Model-agnostic backend layer', 'Clear fallback responses'],
      image: AI2,
      imageAlt: 'Chat assistant inside a business app',
      placeholder: 'Chat assistant inside a business app',
    },
    {
      id: 'ai-agents',
      label: '02 · AI Agents',
      title: 'Multi-step agents that respect your rules.',
      summary:
        'Guide requests through clear steps: classify intent, gather approved context, prepare a draft, and pause for human approval before taking sensitive action.',
      points: ['Tool-level permissions', 'Step-by-step audit logs', 'Approval gates for key actions'],
      image: AI3,
      imageAlt: 'Agent workflow with connected steps',
      placeholder: 'Agent workflow with connected steps',
    },
    {
      id: 'rag-pipelines',
      label: '03 · RAG Pipelines',
      title: 'Search your own knowledge with citations.',
      summary:
        'Turn policies, manuals, PDFs, and internal docs into a searchable index so staff and customers get answers backed by verifiable source passages.',
      points: ['Document ingestion & chunking', 'Role-scoped retrieval', 'Inline source citations'],
      image: AI4,
      imageAlt: 'Document search with cited answer',
      placeholder: 'Document search with cited answer',
    },
    {
      id: 'automation',
      label: '04 · Automation',
      title: 'Remove manual handoffs between everyday tools.',
      summary:
        'Pair practical AI steps with dependable webhooks and queues so forms, emails, tickets, and CRM records stay updated without constant copy-pasting.',
      points: ['Connected API pipelines', 'Retry & error handling', 'Clear status visibility'],
      image: AI5,
      imageAlt: 'Before and after workflow',
      placeholder: 'Before and after workflow',
    },
  ] as AiCapability[],
  guardrails: [
    {
      title: 'Human review',
      text: 'Approval checkpoints let your team verify drafts or actions before anything reaches a customer or live record.',
    },
    {
      title: 'Access control',
      text: 'Role-based permissions limit which documents, tools, and endpoints each user or workflow can reach.',
    },
    {
      title: 'Testing',
      text: 'We check prompts and retrieval against real example questions, edge cases, and missing-data scenarios.',
    },
    {
      title: 'Monitoring',
      text: 'Logging tracks errors, response quality, and usage patterns so you can spot issues early and refine over time.',
    },
  ] as AiPoint[],
  process: [
    { title: 'Discover', text: 'Map one focused workflow, source data, and risk boundaries.' },
    { title: 'Prototype', text: 'Build a working early flow so your team can try real examples.' },
    { title: 'Evaluate', text: 'Test accuracy, citations, and fallback behaviour before release.' },
    { title: 'Deploy', text: 'Ship with HTTPS, access controls, validation, and logging.' },
    { title: 'Improve', text: 'Refine prompts, sources, and steps based on real feedback.' },
  ] as AiPoint[],
  technologies: [
    'Python',
    'TypeScript',
    'Node.js',
    'React',
    'PostgreSQL',
    'Vector Search',
    'LLM APIs',
    'REST & Webhooks',
    'Evaluation Suites',
  ],
  faqs: [
    {
      id: 'ai-ed-faq-1',
      question: 'Can the assistant only answer from our own documents?',
      answer:
        'Yes. A RAG pipeline retrieves relevant passages from your approved sources first and instructs the model to answer from them, showing citations alongside the reply.',
    },
    {
      id: 'ai-ed-faq-2',
      question: 'What happens when a question is outside our knowledge base?',
      answer:
        'We design clear fallback rules so the system explains that the information is unavailable instead of guessing.',
    },
    {
      id: 'ai-ed-faq-3',
      question: 'Can we start with one small workflow first?',
      answer:
        'Yes. Starting with one well-defined task lets you validate usefulness, review quality, and expand smoothly in later phases.',
    },
    {
      id: 'ai-ed-faq-4',
      question: 'Do we keep approval control over important actions?',
      answer:
        'Yes. Any action that sends external messages or updates sensitive records can require explicit human approval.',
    },
    {
      id: 'ai-ed-faq-5',
      question: 'Can this connect to our existing app and database?',
      answer:
        'Yes. We build clean backend API layers that integrate with your current web app, CRM, or document storage without forcing a full rebuild.',
    },
  ] as FaqItem[],
  finalCta: {
    title: 'Let’s design a practical AI workflow for your team.',
    lead: 'Share the process or document challenge you want to simplify, and we will outline a clear starting plan.',
    buttonLabel: 'Start your AI project',
    projectType: 'AI solutions',
  },
};
