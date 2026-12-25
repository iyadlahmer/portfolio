export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly handle: string;
}

export interface SystemSpecItem {
  readonly key: string;
  readonly value: string;
}

export interface ProfileData {
  readonly name: string;
  readonly roleLine: string;
  readonly location: string;
  readonly availability: string;
  readonly email: string;
  readonly liveSite: string;
  readonly github: string;
  readonly portfolioRepo: string;
  readonly linkedin: string;
  readonly instagram: string;
  readonly bio: string;
  readonly specs: readonly SystemSpecItem[];
  readonly socials: readonly SocialLink[];
}

export const PROFILE: ProfileData = {
  name: 'Iyad Lahmer',
  roleLine: 'Full-Stack Developer · Computer Science Engineer · Technical Content Creator',
  location: 'Algeria (UTC+1)',
  availability: 'Open to internships, junior roles & engineering collaborations',
  email: 'iyadlahmer25@gmail.com',
  liveSite: 'https://iyad-lahmer.vercel.app/',
  github: 'https://github.com/iyadlahmer',
  portfolioRepo: 'https://github.com/iyadlahmer/portfolio',
  linkedin: 'https://www.linkedin.com/in/lahmer-iyad-a92890293/',
  instagram: 'https://instagram.com/iyad.Lahmer',
  bio: 'I design and engineer full-stack web applications, transactional backend APIs, and programmatic CS explainers—grounding visual craft in strict TypeScript, database integrity, and automated verification.',
  specs: [
    { key: 'Focus', value: 'Full-Stack · Backend · Design Systems' },
    { key: 'Core Stack', value: 'Next.js 16 · React 19 · Node.js · MongoDB' },
    { key: 'Discipline', value: 'Strict TS · ACID Tx · WCAG 2.2 AA' },
    { key: 'Location', value: 'Algeria · 3rd-Year CS Engineering' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/iyadlahmer', handle: '@iyadlahmer' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lahmer-iyad-a92890293/', handle: 'lahmer-iyad' },
    { label: 'Instagram', href: 'https://instagram.com/iyad.Lahmer', handle: '@iyad.Lahmer' },
  ],
};
