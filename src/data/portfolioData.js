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
    github: "https://github.com/iyadlahmer25-ux",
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
          { name: "Node.js", status: "Actively Learning", note: "Event loop, asynchronous I/O, CommonJS & ES modules" },
          { name: "Express.js", status: "Actively Learning", note: "REST routing, middleware pipelines, error handlers" },
          { name: "RESTful API Design", status: "Hands-on", note: "HTTP verbs, status codes, resource endpoints" }
        ]
      },
      {
        id: "databases",
        name: "Databases & Data Modeling",
        description: "Data persistence, schema design, and query basics",
        items: [
          { name: "MongoDB", status: "Hands-on", note: "Document store, collections, CRUD operations" },
          { name: "Mongoose", status: "Hands-on", note: "Schema definition, validations, relations with ObjectId" },
          { name: "SQL & Relational DBs", status: "Academic Study", note: "Relational modeling, normalization, basic queries" }
        ]
      },
      {
        id: "auth-quality",
        name: "Authentication, Validation & Testing",
        description: "Security and testing tools used in practical learning projects",
        items: [
          { name: "JWT (JSON Web Tokens)", status: "Hands-on", note: "Stateless authentication, claims, verification middleware" },
          { name: "bcrypt", status: "Hands-on", note: "Cryptographic password hashing and salt generation" },
          { name: "Joi", status: "Hands-on", note: "Payload schema validation and sanitization" },
          { name: "Jest", status: "Hands-on", note: "Unit testing, assertions, test runners" },
          { name: "Supertest", status: "Hands-on", note: "End-to-end HTTP integration testing for API routes" },
          { name: "Winston", status: "Hands-on", note: "Structured application logging and error reporting" }
        ]
      },
      {
        id: "languages",
        name: "Programming Languages & Web",
        description: "Languages studied academically and actively practiced",
        items: [
          { name: "JavaScript (ES6+)", status: "Actively Learning", note: "Promises, async/await, closures, modern syntax" },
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
      id: "vidly",
      title: "Vidly — Movie Rental REST API",
      subtitle: "A comprehensive backend learning project implementing authentication, validation, and testing.",
      status: "Active Development · Learning Project",
      statusType: "active",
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
      githubUrl: "https://github.com/iyadlahmer25-ux/vidly-api",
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
