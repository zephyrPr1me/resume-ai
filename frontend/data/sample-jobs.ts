/**
 * Sample job descriptions for quickly filling the job input.
 * Used by `loadSampleJob()` on the home page.
 *
 * ── Adding a new sample ───────────────────────────────────────────────
 * 1. Add an entry with a unique key to the `sampleJobs` object.
 * 2. Add it to the `SAMPLE_JOBS` array for the dropdown and buttons.
 * 3. If only one default sample is needed, use `SAMPLE_JOB`.
 */

export interface SampleJob {
  id: string;
  label: string;
  text: string;
}

export const sampleJobs: Record<string, string> = {
  developer: `Senior Frontend Developer (React / TypeScript)

About the company:
We are an HR tech product startup helping companies hire engineers faster and more effectively. We are looking for an experienced frontend developer to join our product team.

Responsibilities:
— Build and maintain the product's frontend with Next.js 14+ (App Router)
— Design the architecture of UI components and the design system
— Optimize performance (Core Web Vitals, SSR/ISR, code splitting)
— Integrate REST/GraphQL APIs and work with authentication (OAuth, JWT)
— Participate in code reviews and mentor mid-level developers
— Collaborate closely with designers and the backend team

Requirements:
— 4+ years of professional React development experience
— Strong TypeScript skills (generics, utility types, strict mode)
— Experience with Next.js (SSR, SSG, ISR, App Router)
— Experience with Tailwind CSS or another utility-first approach
— Understanding of accessibility (WCAG) and semantic HTML
— Experience with testing (Jest, React Testing Library, Playwright)
— Git, code-review, CI/CD

Nice to have:
— Experience with Zustand / Redux Toolkit / TanStack Query
— Familiarity with Node.js and NestJS
— Experience working in Scrum product teams

Benefits:
— Remote work with flexible hours
— Salary: RUB 250,000–350,000 net (negotiable after interviews)
— Private health insurance and a budget for conferences and courses
— Modern stack, product-focused work, and no legacy code
`,

  backend: `Backend Developer (Python / FastAPI)

About the team:
We are building a B2B hiring automation platform. Our backend stack includes Python, FastAPI, PostgreSQL, Redis, Docker, and AWS.

Responsibilities:
— Design and build REST APIs with FastAPI
— Work with task queues (Celery / RQ) and background jobs
— Optimize PostgreSQL queries and manage migrations (Alembic)
— Integrate external services (OpenAI, HeadHunter API, Telegram Bot API)
— Write tests with pytest and maintain 80%+ test coverage
— Contribute to architectural decisions

Requirements:
— 3+ years of Python experience (3.10+)
— Experience with FastAPI or Django/DRF
— PostgreSQL: indexes, EXPLAIN, transactions
— Docker, docker-compose
— Understanding of asynchronous programming (asyncio, async/await)
— Experience with SQLAlchemy 2.x / Pydantic v2

Nice to have:
— Experience integrating LLMs (OpenAI, Anthropic)
— Knowledge of Kubernetes
— Experience with ML pipelines

Benefits:
— Remote or hybrid work (Moscow)
— Salary range: RUB 220,000–320,000
— Private health insurance, equipment, and a learning budget
`,

  fullstack: `Fullstack Developer (TypeScript / Next.js / Node.js)

We are looking for a fullstack engineer to join a small product team of 5. The product is a project management SaaS.

Tech stack:
— Frontend: Next.js 14 (App Router), TypeScript, Tailwind, shadcn/ui
— Backend: Node.js, Fastify, Prisma, PostgreSQL
— Infrastructure: Docker, GitHub Actions, Vercel

Responsibilities:
— Build new features end to end, from the UI to the database
— Design database schemas and APIs
— Work with authentication and roles (RBAC)
— Write tests (Vitest, Playwright)
— Deploy and monitor the application

Requirements:
— 3+ years of fullstack experience
— Strong TypeScript skills on both the frontend and backend
— Experience with Prisma or a similar ORM
— Understanding of HTTP, REST, and authentication
— Git, code-review

Nice to have:
— Experience with tRPC / GraphQL
— Knowledge of the Stripe API
— Startup experience

Benefits:
— Fully remote
— Salary range: RUB 200,000–300,000
— Flexible hours and coworking reimbursement
`,

  ml: `ML Engineer (LLM / NLP)

We are building an AI assistant for HR teams and are looking for an ML engineer to help develop LLM-powered pipelines.

Responsibilities:
— Develop and optimize prompts (OpenAI, Anthropic, open-source models)
— Build RAG pipelines (embeddings, vector search)
— Fine-tune models (LoRA, PEFT)
— Evaluate model quality using evaluation frameworks and metrics
— Integrate ML services into the backend (FastAPI)
— Run experiments and A/B tests

Requirements:
— 2+ years of ML/NLP experience
— Python (PyTorch, transformers, LangChain, or similar)
— Experience with LLM APIs and prompt engineering
— Understanding of vector databases (Qdrant, Pinecone, pgvector)
— Experience deploying models to production

Nice to have:
— Publications, Kaggle experience, or open-source contributions
— Experience with vLLM, TGI, or Ollama

Benefits:
— Remote work
— Salary range: RUB 250,000–400,000
— GPU resources and experiment costs covered
`,
};

/**
 * Ordered list displayed in the UI (sample job buttons, dropdown, etc.).
 */
export const SAMPLE_JOBS: SampleJob[] = [
  { id: 'developer', label: 'Frontend (React)', text: sampleJobs.developer },
  { id: 'backend',   label: 'Backend (Python)',  text: sampleJobs.backend },
  { id: 'fullstack', label: 'Fullstack (TS)',    text: sampleJobs.fullstack },
  { id: 'ml',        label: 'ML Engineer (LLM)', text: sampleJobs.ml },
];

/** Default sample used by `loadSampleJob()` on the home page. */
export const SAMPLE_JOB = sampleJobs.developer;

/** Look up a sample by ID. */
export const getSampleJob = (id: string): string | undefined => sampleJobs[id];
