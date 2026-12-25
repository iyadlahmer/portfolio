export interface ArchitectureLayer {
  readonly id: string;
  readonly index: string;
  readonly label: string;
  readonly detail: string;
}

export interface CodeSnippet {
  readonly label: string;
  readonly filename: string;
  readonly runtime: string;
  readonly code: string;
}

export interface ApiRouteSpec {
  readonly method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  readonly path: string;
  readonly description: string;
  readonly access: string;
}

export interface FlagshipProject {
  readonly id: string;
  readonly index: string;
  readonly name: string;
  readonly category: string;
  readonly role: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly layers: readonly [
    ArchitectureLayer,
    ArchitectureLayer,
    ArchitectureLayer,
    ArchitectureLayer,
  ];
  readonly preview?: {
    readonly src: string;
    readonly alt: string;
    readonly domain: string;
    readonly width: number;
    readonly height: number;
  };
  readonly liveUrl?: string;
  readonly githubUrl: string;
  readonly githubLabel: string;
  readonly repoNote?: string;
  readonly architectureNotes: readonly {
    readonly title: string;
    readonly body: string;
  }[];
  readonly routes?: readonly ApiRouteSpec[];
  readonly snippets: readonly CodeSnippet[];
}

export interface BentoItem {
  readonly id: string;
  readonly span: 'bento-span-7' | 'bento-span-5' | 'bento-span-6' | 'bento-span-4' | 'bento-span-8';
  readonly badge: string;
  readonly title: string;
  readonly teaser: string;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
  readonly liveUrl?: string;
  readonly repoUrl?: string;
  readonly ctaLabel?: string;
}

export const FLAGSHIP_PROJECTS: readonly FlagshipProject[] = [
  {
    id: 'orbit-infinity',
    index: '01',
    name: 'ORBIT — INFINITY',
    category: 'Frontend Craft & Design Systems',
    role: 'High-Craft Frontend, Design Systems & Interactive Web Platform',
    summary:
      'Retrofuturistic Swiss aerospace editorial experience built server-first on Next.js App Router with React Server Components, procedural HTML5 Canvas artwork, tokenized CSS v4, and native browser primitives.',
    highlights: [
      'Server-first RSC architecture with isolated client islands (countdown, theme toggle, procedural Canvas visuals).',
      'Zero runtime CSS-in-JS using semantic Tailwind CSS v4 custom properties and dual editorial dark/light themes.',
      'Native <dialog> reservation modal with backdrop blur, focus restoration, constraint validation, and WCAG 2.2 AA contrast.',
    ],
    stack: [
      'Next.js (App Router)',
      'React 19',
      'Strict TypeScript',
      'Tailwind CSS v4',
      'RSC',
      'HTML5 Canvas',
      'Native <dialog>',
      'CSS @container',
    ],
    layers: [
      {
        id: 'orbit-l4',
        index: 'L4',
        label: 'Swiss-Editorial UI & Canvas',
        detail: 'Poster typography, halftone EVA astronaut Canvas & CRT radar',
      },
      {
        id: 'orbit-l3',
        index: 'L3',
        label: 'RSC & Client Islands',
        detail: 'Server-first shell with isolated countdown, theme & schematic widgets',
      },
      {
        id: 'orbit-l2',
        index: 'L2',
        label: 'Tokenized CSS v4 / Zero-Runtime',
        detail: 'Semantic :root tokens, @container queries & FOUC-free theme sync',
      },
      {
        id: 'orbit-l1',
        index: 'L1',
        label: 'Native <dialog> & WCAG 2.2 AA',
        detail: 'Constraint validation, :has(:invalid), focus restoration & reduced motion',
      },
    ],
    preview: {
      src: '/previews/orbit-hero.svg',
      alt: 'ORBIT — INFINITY retrofuturistic space tourism editorial interface preview',
      domain: 'orbit-infinity.vercel.app',
      width: 1200,
      height: 750,
    },
    liveUrl: 'https://orbit-infinity.vercel.app',
    githubUrl: 'https://github.com/iyadlahmer/orbit-infinity',
    githubLabel: 'View Repo',
    architectureNotes: [
      {
        title: 'Server-First Architecture',
        body: 'Static editorial sections render as React Server Components with zero top-level client context providers. Interactive islands communicate via a lightweight typed CustomEvent bus.',
      },
      {
        title: 'FOUC-Free Theme Sync',
        body: 'Uses useSyncExternalStore wired to MutationObserver on data-theme and prefers-color-scheme media events, keeping server and client snapshots consistent.',
      },
      {
        title: 'Drift-Free Timing',
        body: 'The launch countdown listens to visibilitychange and recomputes remaining time from target epoch milliseconds so backgrounded tabs never drift.',
      },
    ],
    snippets: [
      {
        label: 'Theme Snapshot Hook',
        filename: 'src/components/ThemeToggle.tsx',
        runtime: 'TypeScript · React 19',
        code: `function subscribeTheme(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  mq.addEventListener('change', callback);
  return () => {
    observer.disconnect();
    mq.removeEventListener('change', callback);
  };
}`,
      },
    ],
  },
  {
    id: 'sable-and-loom',
    index: '02',
    name: 'Sable & Loom',
    category: 'Full-Stack Systems & Monorepo',
    role: 'End-to-End Full-Stack Architecture',
    summary:
      'Production npm-workspaces e-commerce monorepo pairing a Next.js 16 & React 19 storefront with a hardened Express, Mongoose, and MongoDB replica-set API featuring shared Zod validation and Argon2/JWT authentication.',
    highlights: [
      'Shared @sable/shared package delivers end-to-end Zod schema validation and strict TypeScript contracts across API and UI.',
      'Dual-token HttpOnly cookie auth with Argon2id hashing, lockout guards, SHA-256 refresh rotation, and replay family revocation.',
      'Atomic MongoDB replica-set checkout transactions with deadlock-safe variant sorting, Vitest integration tests, and Playwright E2E.',
    ],
    stack: [
      'npm Workspaces',
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Express',
      'Mongoose',
      'MongoDB',
      'Zod',
      'Argon2',
      'JWT',
      'Vitest',
      'Playwright E2E',
    ],
    layers: [
      {
        id: 'sable-l4',
        index: 'L4',
        label: 'Next.js 16 & React 19 UI',
        detail: 'SSR catalog, CSP nonces, editorial showcase & localStorage fallback',
      },
      {
        id: 'sable-l3',
        index: 'L3',
        label: 'Express API, Zod & Argon2/JWT',
        detail: 'Helmet, tiered rate limits, refresh rotation & Pino redaction',
      },
      {
        id: 'sable-l2',
        index: 'L2',
        label: 'MongoDB & Mongoose Models',
        detail: 'ACID rs0 checkout, lock-sorted SKU decrements & ETag caching',
      },
      {
        id: 'sable-l1',
        index: 'L1',
        label: 'Vitest & Playwright E2E',
        detail: 'Rollback specs, IDOR authorization checks & full checkout flows',
      },
    ],
    preview: {
      src: '/previews/sable-storefront.png',
      alt: 'Sable & Loom full-stack editorial apparel storefront preview',
      domain: 'sable-and-loom-eight.vercel.app',
      width: 1200,
      height: 750,
    },
    liveUrl: 'https://sable-and-loom-eight.vercel.app',
    githubUrl: 'https://github.com/iyadlahmer/sable-and-loom',
    githubLabel: 'View Repo',
    repoNote: 'Private repository on @iyadlahmer — live showcase deployed on Vercel.',
    architectureNotes: [
      {
        title: 'Replay Family Revocation',
        body: 'Passwords use Argon2id (19 MiB memory cost) with constant-work dummy checks on unknown emails. Replaying any rotated opaque refresh token immediately revokes the entire token family.',
      },
      {
        title: 'Deadlock-Safe ACID Checkout',
        body: 'Orders execute inside session.withTransaction with cart lines sorted deterministically by variantId prior to conditional atomic stock decrements (stock >= quantity).',
      },
      {
        title: 'Guest-to-User Cart Merge & Caching',
        body: 'Anonymous sable_guest_cart items merge into the authenticated cart clamped to live SKU stock, while catalog endpoints emit weak ETags for 304 Not Modified responses.',
      },
    ],
    routes: [
      { method: 'POST', path: '/api/auth/register', description: 'Argon2id signup & guest cart merge', access: 'Public · Rate-Limited' },
      { method: 'POST', path: '/api/auth/refresh', description: 'Rotate opaque refresh token / revoke replay', access: 'Cookie' },
      { method: 'GET', path: '/api/products', description: 'Filter, cursor pagination & weak ETag', access: 'Public' },
      { method: 'POST', path: '/api/orders', description: 'Multi-document ACID checkout transaction', access: 'Auth' },
      { method: 'GET', path: '/api/orders/:id', description: 'Receipt with owner/admin IDOR check', access: 'Owner/Admin' },
    ],
    snippets: [
      {
        label: 'ACID Checkout Transaction',
        filename: 'apps/api/src/services/order.service.ts',
        runtime: 'TypeScript · Mongoose Session',
        code: `await session.withTransaction(async () => {
  const sortedItems = [...cartItems].sort((a, b) =>
    a.variantId.toString().localeCompare(b.variantId.toString())
  );
  for (const item of sortedItems) {
    const updated = await productRepository.decrementStockIfAvailable(
      item.variantId,
      item.quantity,
      session
    );
    if (!updated) {
      throw new AppError(409, 'INSUFFICIENT_STOCK', 'Stock depleted');
    }
  }
  await orderRepository.createInSession(payload, session);
  await cartRepository.clearCartItems(cart._id, session);
});`,
      },
    ],
  },
  {
    id: 'vidly',
    index: '03',
    name: 'Vidly',
    category: 'Backend Engineering & REST API',
    role: 'Backend Systems & Transactional Integrity',
    summary:
      'Production-patterned Node.js & Express movie rental REST API featuring atomic MongoDB replica-set rental transactions, JWT authentication, bcrypt hashing, Joi validation, structured Winston logging, and Jest + Supertest integration coverage.',
    highlights: [
      'Atomic MongoDB replica-set transactions guarantee movie stock and rental records never fall out of sync.',
      'Centralized Express error middleware paired with Winston file/console structured logging for unhandled rejections.',
      'Comprehensive Jest + Supertest integration suites verifying HTTP status codes, auth guards, and persistence.',
    ],
    stack: [
      'Node.js',
      'Express',
      'MongoDB Replica Set',
      'Mongoose',
      'JWT',
      'bcrypt',
      'Joi',
      'Winston',
      'Jest',
      'Supertest',
    ],
    layers: [
      {
        id: 'vidly-l4',
        index: 'L4',
        label: 'REST Route Layer',
        detail: 'Modular endpoints for genres, movies, customers, rentals & users',
      },
      {
        id: 'vidly-l3',
        index: 'L3',
        label: 'JWT Auth, Joi & Winston',
        detail: 'Role guards, early payload rejection & structured error logging',
      },
      {
        id: 'vidly-l2',
        index: 'L2',
        label: 'MongoDB Replica-Set Transactions',
        detail: 'Atomic rental creation & inventory decrement workflows',
      },
      {
        id: 'vidly-l1',
        index: 'L1',
        label: 'Jest & Supertest Suite',
        detail: 'Automated HTTP contract & database persistence verification',
      },
    ],
    githubUrl: 'https://github.com/iyadlahmer',
    githubLabel: 'GitHub (@iyadlahmer)',
    repoNote: 'Backend REST service verified locally through Jest & Supertest integration suites.',
    architectureNotes: [
      {
        title: 'Strict Middleware Pipeline',
        body: 'Incoming requests pass through JSON parsing, Helmet/security headers, Joi schema validation, JWT authentication, and admin RBAC checks before touching Mongoose models.',
      },
      {
        title: 'Structured Observability',
        body: 'Winston captures request errors, unhandled promise rejections, and uncaught exceptions with clean JSON metadata while centralized error middleware hides stack traces from clients.',
      },
    ],
    routes: [
      { method: 'GET', path: '/api/genres', description: 'List all movie genres', access: 'Public' },
      { method: 'POST', path: '/api/genres', description: 'Create validated genre', access: 'Auth (Admin)' },
      { method: 'GET', path: '/api/movies', description: 'Retrieve movie catalog', access: 'Public' },
      { method: 'POST', path: '/api/rentals', description: 'Atomic rental + stock decrement', access: 'Auth' },
      { method: 'POST', path: '/api/auth', description: 'Verify bcrypt hash & issue JWT', access: 'Public' },
    ],
    snippets: [
      {
        label: 'JWT Auth Middleware',
        filename: 'middleware/auth.js',
        runtime: 'Node.js · Express',
        code: `module.exports = function (req, res, next) {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).send('Access denied. No token provided.');

  try {
    req.user = jwt.verify(token, process.env.VIDLY_JWT_KEY);
    next();
  } catch {
    res.status(400).send('Invalid token.');
  }
};`,
      },
    ],
  },
];

export const BENTO_ITEMS: readonly BentoItem[] = [
  {
    id: 'moul-lcode',
    span: 'bento-span-7',
    badge: 'Creative Engineering · Content',
    title: 'Moul-Lcode (مول الكود)',
    teaser:
      'Programmatic short-form animated CS explainers built in code—breaking down algorithms, loops, functions, and real-world software failures like Ariane 5.',
    highlights: [
      'Deterministic frame-accurate scenes authored with Remotion and React components.',
      'Automated audio narration and visual pacing pipelines built for rapid educational publishing.',
      'Covers core CS fundamentals plus engineering post-mortems (e.g., Ariane 5 overflow bug).',
    ],
    tags: ['Remotion', 'React', 'TypeScript', 'Programmatic Video', 'Audio Pipelines'],
    repoUrl: 'https://github.com/iyadlahmer',
    ctaLabel: 'GitHub Profile',
  },
  {
    id: 'engineering-ethos',
    span: 'bento-span-5',
    badge: 'Identity · Focus',
    title: 'Systems First, Zero Fluff',
    teaser:
      '3rd-year Computer Science student in Algeria turning academic foundations in algorithms, databases, and C++/Java into production web systems.',
    highlights: [
      'Prioritizes HTTP semantics, transactional safety, and predictable error contracts over hype.',
      'Builds with strict TypeScript, zero runtime CSS-in-JS, and accessible native HTML primitives.',
      'Measures quality by passing integration tests, Core Web Vitals, and WCAG 2.2 AA compliance.',
    ],
    tags: ['CS Engineering', 'HTTP & REST', 'Strict TS', 'WCAG 2.2 AA'],
    repoUrl: 'https://github.com/iyadlahmer',
    ctaLabel: 'Follow on GitHub',
  },
  {
    id: 'dsa-lab',
    span: 'bento-span-6',
    badge: 'Roadmap · C++ & JS',
    title: 'Data Structures & Algorithms Lab',
    teaser:
      'Upcoming documented repository of core data structures and algorithmic patterns with time/space complexity benchmarks.',
    highlights: [
      'Custom linked structures, trees, graphs, and sorting implementations in C++ and JavaScript.',
      'Paired with visual complexity notes connecting theory directly to Moul-Lcode episodes.',
    ],
    tags: ['C++', 'JavaScript', 'Big-O', 'Benchmarking'],
    repoUrl: 'https://github.com/iyadlahmer',
    ctaLabel: 'Track Progress',
  },
  {
    id: 'postgres-service',
    span: 'bento-span-6',
    badge: 'Roadmap · Relational DB',
    title: 'PostgreSQL Transactional Service',
    teaser:
      'Next backend milestone exploring normalized SQL schemas, indexing strategies, connection pooling, and multi-table transactions.',
    highlights: [
      'Strict migration workflow with explicit foreign keys, constraints, and query plan analysis.',
      'Containerized local development environment with automated integration tests.',
    ],
    tags: ['PostgreSQL', 'Node.js', 'SQL', 'Docker'],
    repoUrl: 'https://github.com/iyadlahmer',
    ctaLabel: 'GitHub',
  },
];
