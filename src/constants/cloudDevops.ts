import type { FaqItem } from './content';
import Devops1 from '../../assets/Dev-Ops/CE1.png';
import Devops2 from '../../assets/Dev-Ops/CE2.png';
import Devops3 from '../../assets/Dev-Ops/CE3.png';

export interface SimplePoint {
  title: string;
  text: string;
}

export const cloudDevopsContent = {
  seo: {
    path: '/services/cloud-devops',
    title: 'Cloud & DevOps — CI/CD, Containers & Monitoring | Aveniq',
    description:
      'Repeatable cloud setup, CI/CD pipelines, containers, monitoring, and backup routines to help keep your web and mobile applications dependable.',
  },
  hero: {
    eyebrow: 'Cloud & DevOps',
    headline: 'Infrastructure that keeps releases calm and predictable.',
    lead: 'We set up repeatable cloud deployments, automated pipelines, backups, and practical monitoring so your team can ship updates without guesswork.',
    primaryCta: 'Plan my cloud',
    secondaryCta: 'See the pipeline',
    image: Devops1,
    imageAlt: 'Cloud architecture diagram',
    placeholder: 'Cloud architecture diagram',
  },
  problems: [
    {
      title: 'Manual deployments',
      text: 'Copying files by hand or changing server settings from memory makes every release stressful and easy to break.',
    },
    {
      title: 'Avoidable downtime',
      text: 'Without staging checks, HTTPS setup, or rollback steps, small updates can take live apps offline unexpectedly.',
    },
    {
      title: 'No visibility into issues',
      text: 'When logs and health checks are missing, teams only hear about errors after users run into them.',
    },
  ] as SimplePoint[],
  pipeline: [
    { title: 'Code', text: 'Reviewed changes pushed to your repository branch.' },
    { title: 'Build', text: 'Clean production bundle compiled in a repeatable environment.' },
    { title: 'Test', text: 'Type checks and core verification run before anything ships.' },
    { title: 'Deploy', text: 'Automated release with environment variables and HTTPS.' },
    { title: 'Monitor', text: 'Logs, health checks, and backup routines watch after release.' },
  ] as SimplePoint[],
  services: [
    {
      title: 'Cloud setup',
      text: 'Hosting environments, custom domains, HTTPS, environment separation, and role-scoped access configured cleanly.',
    },
    {
      title: 'CI/CD pipelines',
      text: 'Automated build, verification, and deployment workflows triggered directly from your repository.',
    },
    {
      title: 'Containers',
      text: 'Dockerized services that behave consistently between local development, staging, and production.',
    },
    {
      title: 'Monitoring',
      text: 'Practical uptime checks and error logging so issues surface quickly with useful context.',
    },
    {
      title: 'Backups',
      text: 'Scheduled database backup routines designed so your data stays recoverable if something goes wrong.',
    },
  ] as SimplePoint[],
  featureMedia: {
    cicd: {
      label: 'Automated Delivery',
      title: 'Consistent pipelines from commit to live release.',
      text: 'Every update passes through the same build and verification steps automatically—reducing manual mistakes and making rollbacks straightforward.',
      image: Devops2,
      imageAlt: 'Deployment pipeline screen',
      placeholder: 'Deployment pipeline screen',
    },
    monitoring: {
      label: 'Operational Visibility',
      title: 'Spot issues early with clear logs and checks.',
      text: 'Straightforward health checks and structured logs help diagnose errors quickly without digging blindly through servers.',
      image: Devops3,
      imageAlt: 'Server metrics dashboard',
      placeholder: 'Server metrics dashboard',
    },
  },
  checklist: [
    'HTTPS enabled across all domains and APIs',
    'Secrets stored safely outside the code repository',
    'Least-privilege access for team members and services',
    'Separate staging and production environment settings',
    'Automated build and type-check gates before deploy',
    'Scheduled database backup configuration',
    'Error logging and basic uptime monitoring',
    'Routine dependency and security updates',
  ],
  technologies: [
    'Docker',
    'GitHub Actions',
    'CI/CD Pipelines',
    'Cloud Hosting',
    'HTTPS / TLS',
    'PostgreSQL Backups',
    'Structured Logging',
    'Health Monitoring',
  ],
  orbit: {
    heading: 'Cloud and DevOps tools, chosen for your project.',
    centerPill: 'CLOUD · DEVOPS',
    centerImage: '',
    centerImageAlt: 'Cloud infrastructure or DevOps team illustration',
    centerPlaceholder: 'Square image: cloud infrastructure or DevOps team illustration',
    innerRing: [
      { id: 'aws', label: 'AWS', short: 'AWS', file: 'aws' },
      { id: 'gcp', label: 'Google Cloud', short: 'GCP', file: 'google-cloud' },
      { id: 'azure', label: 'Azure', short: 'AZ', file: 'azure' },
    ],
    outerRing: [
      { id: 'docker', label: 'Docker', short: 'DK', file: 'docker' },
      { id: 'kubernetes', label: 'Kubernetes', short: 'K8s', file: 'kubernetes' },
      { id: 'github-actions', label: 'GitHub Actions', short: 'GHA', file: 'github-actions' },
      { id: 'jenkins', label: 'Jenkins', short: 'JK', file: 'jenkins' },
      { id: 'terraform', label: 'Terraform', short: 'TF', file: 'terraform' },
    ],
  },
  faqs: [
    {
      id: 'cd-faq-1',
      question: 'Will everything be set up under our own cloud accounts?',
      answer: 'Yes. Hosting, domains, and repository pipelines live under your own accounts so your team keeps full ownership.',
    },
    {
      id: 'cd-faq-2',
      question: 'Can you automate deploys for an app that already exists?',
      answer: 'Yes. We can audit your current build steps and introduce repeatable CI/CD pipelines without disrupting daily work.',
    },
    {
      id: 'cd-faq-3',
      question: 'Do we need Docker for every project?',
      answer: 'No. We only recommend containers when they simplify consistency, background workers, or multi-service deployments.',
    },
    {
      id: 'cd-faq-4',
      question: 'How do backups help if data is accidentally deleted?',
      answer: 'Scheduled backups keep recoverable snapshots of your database so you can restore cleanly rather than losing records.',
    },
    {
      id: 'cd-faq-5',
      question: 'Do you help maintain things after initial setup?',
      answer: 'Yes. We offer ongoing software maintenance for monitoring, dependency updates, and pipeline improvements.',
    },
  ] as FaqItem[],
  finalCta: {
    title: 'Want calmer, more repeatable deployments?',
    lead: 'Share how your application is hosted today and what you want to automate or protect.',
    buttonLabel: 'Plan my cloud setup',
    projectType: 'Maintenance and support',
  },
};
