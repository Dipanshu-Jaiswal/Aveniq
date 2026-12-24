export interface Project {
  id: string;
  name: string;
  description: string;
  /** Optional list of key features to display on the card. */
  features?: string[];
  /** Optional live URL. When omitted, the "View live" button is hidden. */
  liveUrl?: string;
  /** Optional label shown in the top-right corner of the cover (e.g. "Live", "In progress"). */
  status?: string;
  /** Optional cover visual variant for the CSS cover. */
  coverVariant?: 'default' | 'edtech';
  /** Optional screenshot URL. When omitted, a clean CSS cover using the project name is shown. */
  image?: string;
  /** Accessible alt text used when `image` is provided. */
  imageAlt?: string;
}

/**
 * Add more projects by appending one object matching the `Project` shape below.
 */
export const projects: Project[] = [
  {
    id: 'thinkly',
    name: 'Thinkly',
    description: '[Add a one- or two-sentence description of what Thinkly does.]',
    liveUrl: 'https://thinkly-amber.vercel.app/',
    status: 'Live',
    coverVariant: 'default',
  },
  {
    id: 'studynotion',
    name: 'StudyNotion (EdTech platform)',
    description:
      'An online learning platform where instructors can launch and sell their courses, and students can explore a course, buy it and start learning.',
    features: [
      'Instructors create, publish and sell courses',
      'Students browse and preview courses before buying',
      'Video lectures and live classes',
      'Online payment, with course access after a successful payment',
    ],
    coverVariant: 'edtech',
  },
];
