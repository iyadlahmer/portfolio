export interface CapabilityGroup {
  readonly title: string;
  readonly summary: string;
  readonly tools: readonly string[];
}

export interface CapabilityTab {
  readonly id: string;
  readonly code: string;
  readonly label: string;
  readonly headline: string;
  readonly description: string;
  readonly groups: readonly CapabilityGroup[];
}

export const CAPABILITY_TABS: readonly CapabilityTab[] = [
  {
    id: 'fullstack',
    code: '01',
    label: 'Full-Stack Web',
    headline: 'Server-first interfaces with strict end-to-end contracts',
    description:
      'Building fast, accessible web applications where semantic HTML, tokenized design systems, and shared TypeScript schemas keep frontend and backend locked in sync.',
    groups: [
      {
        title: 'App Frameworks & UI',
        summary: 'React Server Components, isolated client islands, and clean routing architecture.',
        tools: ['Next.js 16 (App Router)', 'React 19', 'Vite 8', 'HTML5 Canvas'],
      },
      {
        title: 'Design Systems & CSS',
        summary: 'Zero-runtime semantic tokens, fluid typography, container queries, and dual themes.',
        tools: ['Tailwind CSS v4', 'CSS Custom Properties', '@container / :has()', 'WCAG 2.2 AA'],
      },
      {
        title: 'Language & Contracts',
        summary: 'Strict type safety and shared validation schemas across npm-workspaces monorepos.',
        tools: ['TypeScript (Strict)', 'Zod 4', 'ES2022+', 'npm Workspaces'],
      },
    ],
  },
  {
    id: 'backend',
    code: '02',
    label: 'Backend & Systems',
    headline: 'Transactional APIs designed for integrity and observability',
    description:
      'Engineering layered Node.js services with atomic database transactions, hardened authentication, early input rejection, and structured JSON logging.',
    groups: [
      {
        title: 'Runtime & API Architecture',
        summary: 'Layered Router → Middleware → Controller → Service → Repository pipelines.',
        tools: ['Node.js', 'Express', 'REST Semantics', 'ETag / 304 Caching'],
      },
      {
        title: 'Data & Transactions',
        summary: 'Document modeling, replica-set ACID transactions, and relational fundamentals.',
        tools: ['MongoDB (Replica Set)', 'Mongoose', 'Cursor Pagination', 'SQL Fundamentals'],
      },
      {
        title: 'Security & Logging',
        summary: 'Memory-hard password hashing, cookie refresh rotation, and redacted logs.',
        tools: ['Argon2id & bcrypt', 'JWT + Replay Revocation', 'Joi & Helmet', 'Pino & Winston'],
      },
    ],
  },
  {
    id: 'creative-qa',
    code: '03',
    label: 'Creative & QA',
    headline: 'Automated verification paired with visual technical storytelling',
    description:
      'Shipping code backed by automated integration and browser E2E tests while distilling complex computer science concepts into concise programmatic animations.',
    groups: [
      {
        title: 'Automated Testing',
        summary: 'Unit, HTTP integration, rollback, and end-to-end verification suites.',
        tools: ['Vitest', 'Jest', 'Supertest', 'Playwright E2E'],
      },
      {
        title: 'Creative Engineering',
        summary: 'Code-driven short-form videos illustrating algorithms and software failures.',
        tools: ['Remotion', 'React Animations', 'Audio Pipelines', 'Technical Writing'],
      },
      {
        title: 'CS Core & Tooling',
        summary: 'Academic foundations supporting reliable engineering habits.',
        tools: ['C++ & Java', 'DSA & Big-O', 'Git & GitHub', 'Vercel'],
      },
    ],
  },
];
