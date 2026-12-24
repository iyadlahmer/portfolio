export const portfolioData = {
  personal: {
    name: "Iyad Lahmer",
    role: "Aspiring Backend Developer",
    statusLabel: "Computer Science Student · Aspiring Backend Developer",
    headline: "Building my way into backend engineering.",
    supportingText:
      "I'm a Computer Science student focused on backend development, learning to build reliable APIs and understand the systems behind modern web applications. I enjoy solving problems, exploring how things work, and turning what I learn into practical projects.",
    location: "Algeria",
    university: "3rd-Year Computer Science Bachelor's Student",
    email: "iyadlahmer25@gmail.com",
    github: "https://github.com/iyadlahmer",
    portfolioRepo: "https://github.com/iyadlahmer/portfolio",
    instagram: "https://instagram.com/iyad.Lahmer",
    linkedin: "https://www.linkedin.com/in/lahmer-iyad-a92890293/",
    ctaPrimary: { label: "Explore My Projects", href: "#projects" },
    ctaSecondary: { label: "Get In Touch", href: "#contact" },
  },

  about: {
    title: "About Me",
    subtitle: "A disciplined computer science student turning theory into working systems.",
    paragraphs: [
      "I am currently in my third year of a Computer Science bachelor's degree in Algeria. My university curriculum gave me a strong foundation in algorithmic thinking, data structures, databases, and object-oriented programming through languages like C++ and Java.",
      "As I explored different facets of software engineering, I discovered a clear focus: backend web development. I am fascinated by what happens behind the user interface—how requests flow through routers and middleware, how data is validated and modeled, and how secure authentication protects sensitive information.",
      "Today, I spend my time outside the lecture hall deepening my understanding of modern JavaScript, asynchronous architecture, Node.js, and Express. Rather than rushing through surface-level tutorials, I prioritize understanding core mechanics: why things fail, how to structure code cleanly, and how to write tests that give confidence in what I build.",
      "I am still in the early stages of my software journey, driven by curiosity, engineering discipline, and a genuine eagerness to contribute to real-world codebases as an intern or junior backend developer."
    ],
    principles: [
      {
        title: "Solid Foundations First",
        description: "Understanding language runtimes, data structures, and the HTTP protocol before relying on high-level abstractions."
      },
      {
        title: "Clean & Honest Code",
        description: "Writing readable, maintainable logic with explicit error handling, validation, and structured logging."
      },
      {
        title: "Test What You Build",
        description: "Using automated tests (Jest, Supertest) to verify API contracts and catch regressions early."
      },
      {
        title: "Continuous Learning Loop",
        description: "Translating course concepts into hands-on projects, embracing technical feedback, and iterating."
      }
    ]
  },

  skills: {
    categories: [
      {
        id: "backend",
        name: "Backend Development",
        description: "Core architectural stack for web services and APIs",
        items: [
          { name: "Node.js", status: "Hands-on", note: "Event loop, async I/O, npm-workspaces monorepos, layered services" },
          { name: "Express.js", status: "Hands-on", note: "REST routing, middleware pipelines, controller/service/repository separation" },
          { name: "RESTful API Design", status: "Hands-on", note: "HTTP semantics, status codes, ETag/304 caching, structured error contracts" }
        ]
      },
      {
        id: "databases",
        name: "Databases & Data Modeling",
        description: "Data persistence, schema design, and query basics",
        items: [
          { name: "MongoDB", status: "Hands-on", note: "Document modeling, Replica Set ACID transactions (withTransaction), indexes" },
          { name: "Mongoose", status: "Hands-on", note: "Schemas, ObjectId relations, atomic updates, keyset cursor pagination" },
          { name: "SQL & Relational DBs", status: "Academic Study", note: "Relational modeling, normalization, basic queries" }
        ]
      },
      {
        id: "auth-quality",
        name: "Authentication, Validation & Testing",
        description: "Security and testing tools used in practical learning projects",
        items: [
          { name: "Argon2id & bcrypt", status: "Hands-on", note: "Memory-hard password hashing, timing-safe dummy checks, lockout guards" },
          { name: "JWT & Refresh Rotation", status: "Hands-on", note: "HttpOnly cookie sessions, SHA-256 hashed refresh tokens, replay family revocation" },
          { name: "Zod 4 & Joi", status: "Hands-on", note: "Shared monorepo runtime validation and strict payload sanitization" },
          { name: "Vitest, Jest & Supertest", status: "Hands-on", note: "Automated unit and HTTP integration suites with transaction rollback tests" },
          { name: "Pino & Winston", status: "Hands-on", note: "Structured JSON logging with automatic redaction of cookies, tokens, and hashes" }
        ]
      },
      {
        id: "languages",
        name: "Programming Languages & Web",
        description: "Languages studied academically and actively practiced",
        items: [
          { name: "TypeScript (Strict)", status: "Hands-on", note: "Shared monorepo contracts, strict null checks, end-to-end type safety" },
          { name: "JavaScript (ES6+)", status: "Hands-on", note: "Promises, async/await, closures, ESM & CommonJS modules" },
          { name: "C++", status: "Academic Study", note: "Memory concepts, pointers, OOP fundamentals" },
          { name: "Java", status: "Academic Study", note: "Classes, interfaces, inheritance, object design" },
          { name: "Python", status: "Academic Study", note: "Basic scripting, algorithmic problem solving" },
          { name: "HTML & CSS", status: "Foundational", note: "Semantic structure, responsive layout principles" }
        ]
      },
      {
        id: "practices",
        name: "Development Practices & CS Core",
        description: "Foundational computer science principles",
        items: [
          { name: "Object-Oriented Programming", status: "Core Foundation", note: "Encapsulation, polymorphism, abstraction" },
          { name: "Data Structures & Algorithms", status: "Academic Focus", note: "Arrays, lists, search, sorting, Big-O analysis" },
          { name: "API Testing & Debugging", status: "Applied Practice", note: "Automated test suites, Postman request verification" },
          { name: "Logging & Error Handling", status: "Applied Practice", note: "Centralized error middleware, logging unhandled exceptions" },
          { name: "Git & GitHub", status: "Practiced", note: "Version control, commit hygiene, repository workflows" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "sable-and-loom",
      title: "Sable & Loom — Full-Stack Apparel Commerce Monorepo",
      subtitle: "TypeScript monorepo pairing an ACID-transactional Express & MongoDB backend with a Next.js 16 storefront.",
      stackLabel: "TypeScript Monorepo · Express 4 + Mongoose 9 + Next.js 16",
      status: "Deployed Showcase · Full-Stack & Backend Architecture",
      statusType: "active",
      liveUrl: "https://sable-and-loom-eight.vercel.app",
      githubUrl: "https://github.com/iyadlahmer/sable-and-loom",
      githubLabel: "Source Repository",
      repoVisibilityNote: "Private repository on @iyadlahmer (code walkthrough & live demo below)",
      context: "Built as an end-to-end engineering project in an npm-workspaces monorepo (@sable/shared, @sable/api, @sable/web) to practice production-grade authentication security, multi-document database transactions, and shared runtime validation.",
      howItWorks:
        "@sable/shared defines a single source of truth of Zod 4 schemas and TypeScript types shared by both backend and frontend. Visitors browse multi-variant garments (size, colorway swatch, SKU, stock), manage a guest or signed-in bag via HttpOnly cookies (with automatic guest-to-user cart merging on login), and check out through an atomic MongoDB replica-set transaction. On Vercel, the storefront runs a zero-database showcase mode (localStorage-persisted bag & wishlist against the 10-piece catalog) so reviewers and interviewers can test the UI immediately.",
      preview: {
        screenshot: "/previews/sable-storefront.png",
        domain: "sable-and-loom-eight.vercel.app",
        sampleItems: [
          {
            name: "Kestrel Double-Faced Overcoat",
            category: "Outerwear",
            price: "$890",
            meta: "620gsm Biella Virgin Wool · 7 SKU variants",
            image: "/previews/sable-kestrel.webp"
          },
          {
            name: "Marrow Cashmere Saddle Knit",
            category: "Knitwear",
            price: "$440",
            meta: "4-Ply Scottish Cashmere · 7 SKU variants",
            image: "/previews/sable-marrow.webp"
          },
          {
            name: "Verge Unstructured Atelier Blazer",
            category: "Tailoring",
            price: "$680",
            meta: "High-Twist Wool-Silk · 6 SKU variants",
            image: "/previews/sable-verge.webp"
          }
        ]
      },
      technologies: [
        "TypeScript 5.9",
        "Node.js",
        "Express 4",
        "MongoDB (Replica Set)",
        "Mongoose 9",
        "Argon2id",
        "JWT + Refresh Rotation",
        "Zod 4",
        "Pino",
        "Helmet",
        "Vitest & Supertest",
        "Next.js 16",
        "React 19"
      ],
      backendDeepDive: [
        {
          title: "Dual-Token Cookie Auth & Replay Family Revocation",
          file: "apps/api/src/services/auth.service.ts",
          details:
            "Passwords are hashed with Argon2id (19 MiB memory cost, timeCost: 2), with constant-work dummy hashing on unknown emails to mitigate timing enumeration and a 15-minute lockout after 5 failed attempts. Sessions pair a short-lived HS256 JWT access cookie (sable_access, 15m) with a 48-byte opaque refresh cookie (sable_refresh, scoped to /api/auth, HttpOnly, Secure, SameSite=Lax) stored only as a SHA-256 hash. Every refresh rotates the token inside a familyId; replaying any previously rotated token immediately revokes the entire token family."
        },
        {
          title: "ACID Multi-Document Checkout & Deadlock Prevention",
          file: "apps/api/src/services/order.service.ts",
          details:
            "Checkout executes inside a MongoDB rs0 replica-set transaction (session.withTransaction). Cart items are deterministically sorted by variantId before acquiring document locks to prevent cross-transaction deadlocks under concurrent orders. Each SKU runs a conditional atomic update (stock: { $gte: quantity }, $inc: { stock: -quantity }); if any SKU falls short, the service throws a structured 409 INSUFFICIENT_STOCK error (with exact sku, requested, available) and rolls back the entire transaction cleanly."
        },
        {
          title: "Guest-to-User Cart Merge, Keyset Pagination & ETag Caching",
          file: "cart.service.ts · product.repository.ts",
          details:
            "Anonymous shoppers receive an opaque sable_guest_cart cookie whose items merge atomically into their user cart upon registration or sign-in (clamped to live SKU stock). Catalog queries escape regex input against ReDoS/injection, support both offset and Base64URL compound cursor pagination ({ sortValue, _id } tie-breaker), and emit weak ETag headers for 304 Not Modified conditional caching."
        },
        {
          title: "Defense-in-Depth Middleware & Replica-Set Integration Suite",
          file: "app.ts · tests/api.integration.test.ts",
          details:
            "Layered Router → validateRequest(Zod) → Controller → Service → Repository pipeline hardened with Helmet (CSP, HSTS, CORP), allowlisted CORS, tiered rate limits (10 req/window on /api/auth/*, 180 req/window on /api/*), and Pino JSON logging with automatic redaction of cookies, headers, hashes, and tokens. Verified by 7 end-to-end Vitest + Supertest suites covering cookie flags, replay detection, rate limiting, ETag 304, guest cart merge, concurrent out-of-stock rollback, IDOR prevention, and admin RBAC."
        }
      ],
      frontendSummary: [
        "Next.js 16 App Router & React 19: Server-rendered catalog and garment detail pages with JSON-LD Product/BreadcrumbList schema, responsive AVIF/WebP <picture> art direction, and CSS Modules tokenized for light/dark editorial themes.",
        "CSP Nonces & Runtime Contract Verification: Per-request cryptographic CSP nonces (src/proxy.ts) and a typed apiClient that queues concurrent 401 responses behind a single silent /api/auth/refresh flight and validates every response against @sable/shared Zod schemas.",
        "Zero-Database Vercel Showcase Mode: Live preview on Vercel backed by the built-in 10-garment catalog and localStorage cart/wishlist persistence so visitors can explore without backend cold starts or database setup."
      ],
      codeSnippets: [
        {
          label: "ACID Checkout Transaction",
          filename: "apps/api/src/services/order.service.ts",
          runtime: "TypeScript · Mongoose Transaction",
          code: `await session.withTransaction(async () => {
  const cart = await cartRepository.findByOwner({ kind: 'user', userId }, session);
  const cartItems = await cartRepository.findCartItems(cart._id, session);
  if (cartItems.length === 0) {
    throw new AppError(400, 'CART_EMPTY', 'Your garment bag is empty');
  }

  // Deterministic sort by variantId prevents cross-transaction lock contention
  const sortedItems = [...cartItems].sort((a, b) =>
    a.variantId.toString().localeCompare(b.variantId.toString())
  );

  for (const cartItem of sortedItems) {
    const decremented = await productRepository.decrementStockIfAvailable(
      cartItem.variantId,
      cartItem.quantity,
      session
    );

    if (!decremented) {
      throw new AppError(409, 'INSUFFICIENT_STOCK', \`Insufficient stock for \${garmentName}\`, {
        variantId: cartItem.variantId.toString(),
        sku: skuLabel,
        requested: cartItem.quantity,
        available,
      });
    }
    // ...compute lineTotal from authoritative Product.price inside session
  }

  const { order, items } = await orderRepository.createInSession(payload, session);
  await cartRepository.clearCartItems(cart._id, session);
  createdOrder = toOrder(order, items);
});`
        },
        {
          label: "Refresh Replay Detection",
          filename: "apps/api/src/services/auth.service.ts",
          runtime: "TypeScript · Argon2id & Token Family",
          code: `async refresh(rawRefreshToken: string) {
  const tokenHash = hashOpaqueToken(rawRefreshToken); // SHA-256 hex digest
  const existing = await refreshTokenRepository.findByTokenHash(tokenHash);

  if (!existing) {
    throw new AppError(401, 'INVALID_REFRESH_TOKEN', 'Session refresh token is invalid');
  }

  if (existing.revokedAt !== null) {
    // Token reuse detected — revoke entire token family immediately
    await refreshTokenRepository.revokeFamily(existing.familyId);
    throw new AppError(401, 'REFRESH_TOKEN_REUSED', 'Session was revoked due to token replay');
  }

  if (existing.expiresAt.getTime() <= Date.now()) {
    await refreshTokenRepository.revokeByTokenHash(tokenHash);
    throw new AppError(401, 'REFRESH_TOKEN_EXPIRED', 'Session refresh token has expired');
  }

  const user = await userRepository.findById(existing.userId);
  const { accessToken, refreshToken } = await issueTokenPair(user, existing.familyId);
  await refreshTokenRepository.markRotated(existing._id, hashOpaqueToken(refreshToken));

  return { user: toAuthUser(user), accessToken, refreshToken };
}`
        },
        {
          label: "Supertest Rollback Spec",
          filename: "apps/api/tests/api.integration.test.ts",
          runtime: "TypeScript · Vitest + Supertest",
          code: `// Reduce v2 stock below cart quantity to force mid-transaction failure
await ProductVariantModel.updateOne({ _id: v2.id }, { $set: { stock: 1 } }).exec();
const ordersCountBefore = await OrderModel.countDocuments().exec();

const conflictCheckoutRes = await request(app)
  .post('/api/orders')
  .set('Cookie', toCookieHeader(claireJar))
  .send({ shippingAddress });

expect(conflictCheckoutRes.status).toBe(409);
expect(conflictCheckoutRes.body.error.code).toBe('INSUFFICIENT_STOCK');
expect(conflictCheckoutRes.body.error.details.sku).toBe(v2.sku);

// Verify v1 stock was completely rolled back and no order was created
const v1AfterRollback = await ProductVariantModel.findById(v1.id).exec();
expect(v1AfterRollback?.stock).toBe(originalV1Stock);
expect(await OrderModel.countDocuments().exec()).toBe(ordersCountBefore);

// IDOR check: another customer cannot read Claire's confirmed order
const idorRes = await request(app)
  .get(\`/api/orders/\${createdOrder.id}\`)
  .set('Cookie', toCookieHeader(julienJar));
expect(idorRes.status).toBe(403);
expect(idorRes.body.error.code).toBe('FORBIDDEN');`
        }
      ],
      routes: [
        { method: 'GET', path: '/api/health', desc: 'Service liveness probe', access: 'Public' },
        { method: 'POST', path: '/api/auth/register', desc: 'Argon2id signup, guest cart merge, issue HttpOnly token cookies', access: 'Public · Rate-Limited' },
        { method: 'POST', path: '/api/auth/login', desc: 'Timing-safe credential check, lockout guard & session cookies', access: 'Public · Rate-Limited' },
        { method: 'POST', path: '/api/auth/refresh', desc: 'Rotate opaque refresh token or revoke family on replay', access: 'Cookie: sable_refresh' },
        { method: 'POST', path: '/api/auth/logout', desc: 'Revoke refresh token hash & clear auth cookies', access: 'Public' },
        { method: 'GET', path: '/api/auth/me', desc: 'Resolve current authenticated principal', access: 'Auth' },
        { method: 'GET', path: '/api/products', desc: 'Filter, escaped search, sort, cursor/page pagination & ETag', access: 'Public' },
        { method: 'GET', path: '/api/products/:slug', desc: 'Garment detail with SKU variant matrix & 304 support', access: 'Public' },
        { method: 'GET', path: '/api/cart/items', desc: 'Fetch guest or user garment bag with computed totals', access: 'Guest / Auth' },
        { method: 'POST', path: '/api/cart/items', desc: 'Add SKU variant with stock cap validation', access: 'Guest / Auth' },
        { method: 'PATCH', path: '/api/cart/items/:variantId', desc: 'Update line quantity (0 removes item)', access: 'Guest / Auth' },
        { method: 'DELETE', path: '/api/cart/items/:variantId', desc: 'Remove SKU line from bag', access: 'Guest / Auth' },
        { method: 'GET', path: '/api/wishlist', desc: 'List saved wardrobe items', access: 'Auth' },
        { method: 'POST', path: '/api/wishlist/:productId', desc: 'Bookmark garment idempotently', access: 'Auth' },
        { method: 'DELETE', path: '/api/wishlist/:productId', desc: 'Remove garment from saved wardrobe', access: 'Auth' },
        { method: 'POST', path: '/api/orders', desc: 'Multi-document ACID transaction: lock-sorted stock decrement & receipt', access: 'Auth' },
        { method: 'GET', path: '/api/orders', desc: 'Paginated customer order history', access: 'Auth' },
        { method: 'GET', path: '/api/orders/:id', desc: 'Order receipt with owner-or-admin authorization check', access: 'Auth (Owner/Admin)' },
        { method: 'POST', path: '/api/admin/products', desc: 'Create catalog garment + variants in transaction', access: 'Auth (Admin)' }
      ]
    },
    {
      id: "orbit-infinity",
      title: "ORBIT — INFINITY — Retrofuturistic Space Tourism Experience",
      subtitle: "High-craft Swiss aerospace editorial landing page and booking flow built with Next.js 16 App Router, React 19, and Tailwind CSS v4.",
      stackLabel: "Next.js 16 · React 19 · Strict TypeScript · Tailwind CSS v4",
      status: "Deployed Showcase · Frontend & Web Platform Architecture",
      statusType: "active",
      liveUrl: "https://orbit-infinity.vercel.app",
      liveLabel: "Live Demo",
      githubUrl: "https://github.com/iyadlahmer/orbit-infinity",
      githubLabel: "Source Repository",
      snippetRuntime: "TypeScript · React 19",
      preview: {
        screenshot: "/previews/orbit-hero.svg",
        domain: "orbit-infinity.vercel.app",
        panelTitle: "Featured Expeditions",
        panelMeta: "3 orbital corridors",
        ctaLabel: "Explore ORBIT — INFINITY on Vercel",
        sampleItems: [
          {
            name: "Low Earth Orbit Station",
            category: "CAT. NO. 01-LEO",
            price: "$450,000",
            meta: "420 km · 3 Days · 16 Sunrises/Day",
            image: "/previews/orbit-leo.svg"
          },
          {
            name: "Lunar Orbital Gateway",
            category: "CAT. NO. 02-LUN",
            price: "$1,250,000",
            meta: "384,400 km · 7 Days · Far-Side Pass",
            image: "/previews/orbit-lunar.svg"
          },
          {
            name: "Tranquility Base",
            category: "CAT. NO. 03-TRQ",
            price: "12 Days",
            meta: "Surface Landing · 0.16g EVA · Pad 39-A",
            image: "/previews/orbit-tranquility.svg"
          }
        ]
      },
      context: "Designed and engineered as a server-first, web-platform-native showcase exploring 1960s–70s Swiss aerospace poster typography, procedural HTML5 Canvas artwork, and accessible native HTML interactive primitives.",
      howItWorks:
        "Static layout and editorial sections render strictly as React Server Components, with 'use client' isolated to interactive leaf widgets (theme toggle, live launch countdown, scroll progress rail, procedural halftone/CRT canvases, exploded-view spacecraft scrubber, and booking modal). A lightweight typed custom event bus connects CTA buttons and tear-away boarding passes to the native <dialog> reservation flow without wrapping the entire page in a client context provider.",
      description:
        "ORBIT — INFINITY pairs archival bone-paper editorial styling (#F6F5F0 & electric cobalt #0B24FB) with an Orbital Obsidian dark theme (#090B10 & #3B5BFF). Every interactive primitive leans on native browser capabilities—HTML <dialog> with backdrop blur and focus restoration, HTML constraint validation with CSS :has(:invalid) states, and CSS @container queries for responsive destination cards—while respecting WCAG 2.2 AA contrast and prefers-reduced-motion.",
      technologies: [
        "Next.js 16",
        "React 19",
        "TypeScript (Strict)",
        "Tailwind CSS v4",
        "HTML5 Canvas",
        "Native <dialog>",
        "CSS @container",
        "CSS :has()",
        "WCAG 2.2 AA"
      ],
      keyFeatures: [
        {
          name: "Server-First Architecture",
          details: "Zero top-level client providers; React Server Components serve all static sections while interactive leaf components stay isolated with zero 'any' types."
        },
        {
          name: "Dual Editorial Themes",
          details: "Archival Editorial (light) and Orbital Obsidian (dark) driven by semantic :root tokens, prefers-color-scheme, localStorage persistence, and a FOUC-free init script."
        },
        {
          name: "Procedural Canvas Art",
          details: "Custom HTML5 Canvas halftone EVA astronaut with GPU pointer parallax, Earthrise poster with drifting stars, and a CRT orbital telemetry radar inside a <dialog>."
        },
        {
          name: "Exploded-View Schematic",
          details: "Interactive 4-layer Orbital-07 SVG diagram with an accessible 0%–100% range scrubber, Assembled/Exploded toggles, and a live technical specification panel."
        },
        {
          name: "Tear-Away Boarding Passes",
          details: "Perforated ticket cards with semicircular notches, monospace barcodes, and a detach micro-animation opening the reservation modal pre-filled to that tier."
        },
        {
          name: "Native <dialog> Booking Flow",
          details: "Backdrop blur, Escape/backdrop dismissal, focus restoration, native constraint validation with CSS :has(:invalid), aria-live feedback, and printable/copyable manifest IDs."
        }
      ],
      codeSnippets: [
        {
          label: "Theme Sync (useSyncExternalStore)",
          filename: "src/components/ThemeToggle.tsx",
          runtime: "TypeScript · React 19",
          code: `function getThemeSnapshot(): Theme {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === "dark" || explicit === "light") {
    return explicit;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribeTheme(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", callback);

  return () => {
    observer.disconnect();
    mq.removeEventListener("change", callback);
  };
}`
        },
        {
          label: "Drift-Free Countdown",
          filename: "src/components/LaunchCountdown.tsx",
          runtime: "TypeScript · visibilitychange Sync",
          code: `const sync = () => {
  setParts(computeRemaining(targetMs));
};

sync();
const intervalId = window.setInterval(sync, 1000);

const handleVisibility = () => {
  if (document.visibilityState === "visible") {
    sync();
  }
};

document.addEventListener("visibilitychange", handleVisibility);

return () => {
  window.clearInterval(intervalId);
  document.removeEventListener("visibilitychange", handleVisibility);
};`
        },
        {
          label: "Native <dialog> Booking",
          filename: "src/components/ReservationModal.tsx",
          runtime: "TypeScript · Native HTML <dialog>",
          code: `const handleOpenRequest = (event: Event) => {
  const custom = event as CustomEvent<BookingRequestDetail>;
  if (custom.detail?.tierId) {
    const exists = EXPEDITION_TIERS.some((t) => t.id === custom.detail.tierId);
    if (exists) setTierId(custom.detail.tierId);
  }

  previousFocusRef.current = document.activeElement as HTMLElement | null;
  setStatus("idle");
  setAttempted(false);
  if (!dialog.open) dialog.showModal();
};

const handleClose = () => {
  previousFocusRef.current?.focus(); // Restore keyboard focus
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setAttempted(true);
  if (!formRef.current?.checkValidity()) {
    setStatus("error");
    return;
  }
  setStatus("loading");
};`
        }
      ]
    },
    {
      id: "vidly",
      title: "Vidly — Movie Rental REST API",
      subtitle: "A comprehensive backend learning project implementing authentication, validation, and testing.",
      stackLabel: "Node.js & Express REST API",
      status: "Active Development · Learning Project",
      statusType: "active",
      snippetRuntime: "Node.js CommonJS",
      context: "Inspired by an in-depth Node.js and Express backend engineering course, built to apply practical backend concepts.",
      description:
        "Vidly is a backend RESTful service simulating a movie rental business. It features CRUD routes for managing genres, movies, customers, and rental transactions, backed by MongoDB and Mongoose. The project incorporates token-based authentication, request schema validation, role-based access control, centralized error handling, and an automated test suite.",
      technologies: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "bcrypt",
        "Joi",
        "Jest",
        "Supertest",
        "Winston"
      ],
      keyFeatures: [
        {
          name: "Resource Routing",
          details: "Modular REST endpoints for genres, movies, customers, rentals, and users."
        },
        {
          name: "Authentication & Security",
          details: "User registration and login using bcrypt for password hashing and JSON Web Tokens for authorization."
        },
        {
          name: "Authorization Middleware",
          details: "Protecting sensitive modification/deletion routes with role verification (e.g., admin check)."
        },
        {
          name: "Request Validation",
          details: "Joi schema validation on incoming payloads before reaching database logic to reject invalid inputs early."
        },
        {
          name: "Error Handling & Logging",
          details: "Centralized Express error middleware with Winston logging unhandled rejections and exceptions to log files."
        },
        {
          name: "Automated Testing",
          details: "Integration tests with Jest and Supertest verifying HTTP status codes and database persistence."
        }
      ],
      codeSnippets: [
        {
          label: "Auth Middleware",
          filename: "middleware/auth.js",
          language: "javascript",
          code: `const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).send('Access denied. No token provided.');

  try {
    const decoded = jwt.verify(token, process.env.VIDLY_JWT_KEY);
    req.user = decoded;
    next();
  } catch (ex) {
    res.status(400).send('Invalid token.');
  }
};`
        },
        {
          label: "Integration Test",
          filename: "tests/integration/genres.test.js",
          language: "javascript",
          code: `const request = require('supertest');
const { Genre } = require('../../models/genre');
let server;

describe('/api/genres', () => {
  beforeEach(() => { server = require('../../index'); });
  afterEach(async () => {
    await server.close();
    await Genre.deleteMany({});
  });

  it('should return all genres', async () => {
    await Genre.collection.insertMany([
      { name: 'action' },
      { name: 'comedy' },
    ]);

    const res = await request(server).get('/api/genres');
    expect(res.status).toBe(200);
    expect(res.body.some(g => g.name === 'action')).toBeTruthy();
  });
});`
        }
      ],
      routes: [
        { method: 'GET', path: '/api/genres', desc: 'Fetch all available movie genres', access: 'Public' },
        { method: 'POST', path: '/api/genres', desc: 'Create a new movie genre (Joi validated)', access: 'Auth (Admin)' },
        { method: 'GET', path: '/api/movies', desc: 'Retrieve paginated movie listings', access: 'Public' },
        { method: 'POST', path: '/api/customers', desc: 'Register a new customer profile', access: 'Auth' },
        { method: 'POST', path: '/api/rentals', desc: 'Record a rental and decrement movie stock', access: 'Auth' },
        { method: 'POST', path: '/api/users', desc: 'Register user with bcrypt hashed password', access: 'Public' },
        { method: 'POST', path: '/api/auth', desc: 'Authenticate credentials and return JWT token', access: 'Public' }
      ],
      githubUrl: "https://github.com/iyadlahmer",
      githubLabel: "GitHub (@iyadlahmer)",
      liveDemoNote: "Learning API project — primarily run locally or through automated test suites."
    }
  ],

  roadmap: [
    {
      title: "Planned Project: Data Structures & Algorithms Lab",
      badge: "Upcoming / In Planning",
      description: "A documented collection of algorithmic problem solutions and custom data structure implementations in C++ and JavaScript, focusing on efficiency and time/space complexity.",
      tags: ["C++", "JavaScript", "Algorithms", "Data Structures"]
    },
    {
      title: "Planned Project: Relational Database Backed Service",
      badge: "Upcoming / In Planning",
      description: "A future backend service connecting to a relational database (PostgreSQL/SQL), demonstrating normalized schemas, multi-table joins, transactions, and connection pools.",
      tags: ["Node.js", "PostgreSQL", "SQL", "REST API"]
    }
  ],

  learningJourney: {
    title: "My Learning Journey",
    subtitle: "A step-by-step roadmap showing where I started, what I am actively mastering, and what lies ahead.",
    steps: [
      {
        step: "01",
        phase: "Foundations & Academic Core",
        status: "Completed / Ongoing Studies",
        description: "Gained core algorithmic thinking, object-oriented concepts, and problem-solving through C++, Java, and university computer science coursework.",
        topics: ["C++ & Java", "OOP Principles", "Data Structures & Big-O", "Database Fundamentals"]
      },
      {
        step: "02",
        phase: "JavaScript & Modern Runtimes",
        status: "Core Competency Built",
        description: "Transitioned to modern web technologies, focusing on JavaScript ES6+, asynchronous programming, the event loop, Promises, and Node.js fundamentals.",
        topics: ["Asynchronous JS", "Event Loop", "Node.js Modules", "HTTP Basics"]
      },
      {
        step: "03",
        phase: "Backend Architecture & REST APIs",
        status: "Current Active Focus",
        description: "Building structured web APIs with Express.js, handling routing, middleware pipelines, MongoDB document persistence, and Mongoose schema modeling.",
        topics: ["Express.js Routing", "MongoDB & Mongoose", "Middleware Design", "REST Conventions"]
      },
      {
        step: "04",
        phase: "Security, Validation & Automated Testing",
        status: "Current Hands-On Practice",
        description: "Adding software engineering rigor to backend projects: token authentication, cryptographic password hashing, strict payload validation, and automated testing.",
        topics: ["JWT & bcrypt", "Joi Validation", "Jest & Supertest", "Winston Logging"]
      },
      {
        step: "05",
        phase: "Next Horizons: SQL & System Design",
        status: "Next on the Roadmap",
        description: "Deepening relational database skills with PostgreSQL, exploring caching with Redis, containerization with Docker, and foundational system design principles.",
        topics: ["PostgreSQL & SQL", "Caching & Redis", "Docker Basics", "System Architecture"]
      }
    ]
  }
};
