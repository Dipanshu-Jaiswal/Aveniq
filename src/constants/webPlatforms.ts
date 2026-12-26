import type { FaqItem } from './content';
import web1 from '../../assets/Web-platform/PE1.png';
import web2 from '../../assets/Web-platform/PE2.png';
import web3 from '../../assets/Web-platform/PE3.png';
import web4 from '../../assets/Web-platform/PE4.png';
import web5 from '../../assets/Web-platform/PE5.png';

export interface WebBuildItem {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  summary: string;
  features: [string, string, string];
  projectType: 'Website' | 'Web app development';
  image: string;
  imageAlt: string;
  placeholder: string;
}

export interface SimplePoint {
  title: string;
  text: string;
}

export const webPlatformsContent = {
  seo: {
    path: '/services/web-platforms',
    title: 'Web Platforms — Fast, Accessible Websites & Web Apps | Aveniq',
    description:
      'Responsive business websites, web apps, e-commerce, and customer portals engineered for speed, accessibility, and clear search visibility.',
  },
  hero: {
    eyebrow: 'Web Platforms',
    headline: 'Web platforms built to load fast and convert clearly.',
    lead: 'From crisp business websites to customer portals and storefronts, we engineer responsive React and Next.js experiences with strong accessibility and search fundamentals.',
    primaryCta: 'Build for web',
    secondaryCta: 'Explore builds',
    image: web1,
    imageAlt: 'Website on laptop and phone',
    placeholder: 'Website on laptop and phone',
  },
  problems: [
    {
      title: 'Slow on everyday devices',
      text: 'Bloated scripts, unoptimized images, and unnecessary packages leave mobile visitors staring at a blank screen.',
    },
    {
      title: 'Hard to use or navigate',
      text: 'Cluttered layouts, tiny tap targets, and confusing copy make visitors leave before understanding what you offer.',
    },
    {
      title: 'Not found on Google',
      text: 'Missing meta tags, broken heading order, or client-only rendering make it harder for search engines to read your pages.',
    },
  ] as SimplePoint[],
  builds: [
    {
      id: 'business-sites',
      label: 'Business Sites',
      shortLabel: 'Business sites',
      title: 'Company websites that explain your work clearly.',
      summary: 'Focused messaging, clean layout rhythm, mobile-first reading, and an enquiry path visitors can find immediately.',
      features: [
        'Mobile-first responsive layout',
        'Clear enquiry path on every page',
        'Structured headings and search metadata',
      ],
      projectType: 'Website',
      image: web2,
      imageAlt: 'Company website home page',
      placeholder: 'Company website home page',
    },
    {
      id: 'web-apps',
      label: 'Web Apps',
      shortLabel: 'Web apps',
      title: 'Interactive applications tailored to your team.',
      summary: 'Dashboards, booking tools, and browser-based workflows engineered with typed components and clean API integration.',
      features: [
        'Typed, reusable component architecture',
        'Clean API and database integration',
        'Role-aware screens and validation',
      ],
      projectType: 'Web app development',
      image: web3,
      imageAlt: 'Web app dashboard',
      placeholder: 'Web app dashboard',
    },
    {
      id: 'ecommerce',
      label: 'E-commerce',
      shortLabel: 'E-commerce',
      title: 'Storefronts designed for smooth browsing and checkout.',
      summary: 'Fast catalog filtering, clear product pages, mobile-friendly carts, and payment flows wired securely.',
      features: [
        'Fast catalog browsing and filtering',
        'Mobile-friendly cart and checkout flow',
        'Payment verification before fulfillment',
      ],
      projectType: 'Website',
      image: web4,
      imageAlt: 'Product listing and checkout',
      placeholder: 'Product listing and checkout',
    },
    {
      id: 'portals',
      label: 'Portals',
      shortLabel: 'Portals',
      title: 'Self-service customer and partner login portals.',
      summary: 'Protected account areas where users review status, download documents, manage requests, or track billing.',
      features: [
        'Protected sign-in and account access',
        'Clear status, documents, and requests',
        'Permissions scoped by user role',
      ],
      projectType: 'Web app development',
      image: web5,
      imageAlt: 'Customer login portal',
      placeholder: 'Customer login portal',
    },
  ] as WebBuildItem[],
  pillars: [
    {
      title: 'Performance',
      text: 'Route-level code splitting, lean assets, lazy loading, and static pre-rendering where public speed matters most.',
    },
    {
      title: 'Accessibility',
      text: 'Semantic landmarks, readable contrast, keyboard navigation, comfortable tap targets, and reduced-motion support.',
    },
    {
      title: 'SEO',
      text: 'One H1 per page, unique titles and meta descriptions, canonical links, Open Graph tags, sitemap.xml, and structured data.',
    },
  ] as SimplePoint[],
  process: [
    { title: 'Structure', text: 'Map pages, audience journeys, and content hierarchy.' },
    { title: 'Design', text: 'Shape clear visual rhythm for desktop, tablet, and phone.' },
    { title: 'Build', text: 'Engineer responsive components, interactions, and SEO tags.' },
    { title: 'Launch', text: 'Check builds, pre-rendered HTML, and live deployment.' },
  ] as SimplePoint[],
  technologies: [
    'React',
    'Next.js',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'Semantic HTML',
    'Structured Data',
    'Pre-rendering',
  ],
  faqs: [
    {
      id: 'wp-faq-1',
      question: 'Will my website be easy to read on phones?',
      answer: 'Yes. Layouts are built mobile-first with clear font sizing, comfortable spacing, and zero horizontal scrolling.',
    },
    {
      id: 'wp-faq-2',
      question: 'Are technical SEO basics included?',
      answer: 'Yes. Every public page gets a unique title, meta description, proper heading order, canonical link, and sitemap entry.',
    },
    {
      id: 'wp-faq-3',
      question: 'Can you rebuild an older website without changing URLs?',
      answer: 'Yes. We can preserve existing routes so links and bookmarks continue working smoothly after launch.',
    },
    {
      id: 'wp-faq-4',
      question: 'Can you connect forms, payments, or external tools?',
      answer: 'Yes. We integrate enquiry flows, payment providers, CRMs, and custom APIs cleanly.',
    },
    {
      id: 'wp-faq-5',
      question: 'Do animations work smoothly for users who prefer less motion?',
      answer: 'Yes. All motion effects respect the browser’s prefers-reduced-motion setting.',
    },
  ] as FaqItem[],
  finalCta: {
    title: 'Ready to build a sharper web platform?',
    lead: 'Tell us what kind of site, store, or web app you need and we will reply with a clear plan.',
    buttonLabel: 'Start your web project',
    projectType: 'Website',
  },
};
