/**
 * Примеры вакансий для быстрого заполнения поля "Вакансия".
 * Используются в `loadSampleJob()` на главной странице.
 *
 * ── Как добавлять новые ──────────────────────────────────────────────
 * 1. Добавь запись в объект `sampleJobs` с уникальным ключом.
 * 2. В `SAMPLE_JOBS` (массив) подтяни её для выпадающего списка/кнопок.
 * 3. Если нужен только один «дефолтный» — используется `SAMPLE_JOB`.
 */

export interface SampleJob {
  id: string;
  label: string;
  text: string;
}

export const sampleJobs: Record<string, string> = {
  developer: `Senior Frontend Developer (React / TypeScript)

О компании:
Мы — продуктовый стартап в сфере HR-tech, помогаем компаниям нанимать инженеров быстрее и точнее. Ищем сильного фронтенд-разработчика в продуктовую команду.

Задачи:
— Разработка и развитие клиентской части продукта на Next.js 14+ (App Router)
— Проектирование архитектуры UI-компонентов и дизайн-системы
— Оптимизация производительности (Core Web Vitals, SSR/ISR, code-splitting)
— Интеграция с REST/GraphQL API, работа с авторизацией (OAuth, JWT)
— Участие в код-ревью, менторство мидлов
— Плотная работа с дизайнерами и бэкенд-командой

Требования:
— 4+ года коммерческой разработки на React
— Уверенное знание TypeScript (generics, utility-types, строгий режим)
— Опыт с Next.js (SSR, SSG, ISR, App Router)
— Tailwind CSS или другой utility-first подход
— Понимание accessibility (WCAG), семантической вёрстки
— Опыт с тестами (Jest, React Testing Library, Playwright)
— Git, code-review, CI/CD

Будет плюсом:
— Опыт с Zustand / Redux Toolkit / TanStack Query
— Знакомство с Node.js и NestJS
— Опыт работы в продуктовых командах по Scrum

Условия:
— Удалёнка, гибкий график
— Зарплата: 250 000 — 350 000 ₽ на руки (обсуждается по итогам интервью)
— ДМС, оплата конференций и курсов
— Современный стек, продуктовые задачи, без легаси
`,

  backend: `Backend Developer (Python / FastAPI)

О команде:
Разрабатываем B2B-платформу для автоматизации найма. Бэкенд на Python + FastAPI, PostgreSQL, Redis, Docker, AWS.

Задачи:
— Проектирование и разработка REST API на FastAPI
— Работа с очередями (Celery / RQ), фоновыми задачами
— Оптимизация запросов к PostgreSQL, миграции (Alembic)
— Интеграция с внешними сервисами (OpenAI, HH API, Telegram Bot API)
— Покрытие кода тестами (pytest, покрытие 80%+)
— Участие в архитектурных решениях

Требования:
— 3+ года опыта с Python (3.10+)
— FastAPI или Django/DRF
— PostgreSQL: индексы, EXPLAIN, транзакции
— Docker, docker-compose
— Понимание асинхронности (asyncio, async/await)
— Опыт с SQLAlchemy 2.x / Pydantic v2

Будет плюсом:
— Опыт с LLM-интеграциями (OpenAI, Anthropic)
— Знание Kubernetes
— Опыт с ML-пайплайнами

Условия:
— Удалёнка или гибрид (Москва)
— Вилка: 220 000 — 320 000 ₽
— ДМС, техника, оплата обучения
`,

  fullstack: `Fullstack-разработчик (TypeScript / Next.js / Node.js)

Ищем fullstack-инженера в небольшую продуктовую команду (5 человек). Продукт — SaaS для управления проектами.

Стек:
— Frontend: Next.js 14 (App Router), TypeScript, Tailwind, shadcn/ui
— Backend: Node.js, Fastify, Prisma, PostgreSQL
— Инфра: Docker, GitHub Actions, Vercel

Задачи:
— Разработка новых фич end-to-end (от UI до базы)
— Проектирование схемы БД и API
— Работа с авторизацией и ролями (RBAC)
— Написание тестов (Vitest, Playwright)
— Деплой и мониторинг

Требования:
— 3+ года fullstack-опыта
— Уверенный TypeScript на обеих сторонах
— Опыт с Prisma или аналогичной ORM
— Понимание HTTP, REST, авторизации
— Git, code-review

Будет плюсом:
— Опыт с tRPC / GraphQL
— Знание Stripe API
— Опыт в стартапах

Условия:
— Полная удалёнка
— Вилка: 200 000 — 300 000 ₽
— Гибкий график, оплата коворкинга
`,

  ml: `ML Engineer (LLM / NLP)

Мы разрабатываем AI-ассистента для HR-команд. Ищем ML-инженера, который поможет строить пайплайны на базе LLM.

Задачи:
— Разработка и оптимизация промптов (OpenAI, Anthropic, open-source модели)
— Построение RAG-пайплайнов (эмбеддинги, векторный поиск)
— Файн-тюнинг моделей (LoRA, PEFT)
— Оценка качества моделей (eval-фреймворки, метрики)
— Интеграция ML-сервисов в backend (FastAPI)
— Работа с экспериментами и A/B-тестами

Требования:
— 2+ года опыта в ML/NLP
— Python (PyTorch, transformers, langchain или аналоги)
— Опыт с LLM API и промпт-инжинирингом
— Понимание векторных БД (Qdrant, Pinecone, pgvector)
— Опыт деплоя моделей в прод

Будет плюсом:
— Публикации / kaggle / open-source вклад
— Опыт с vLLM, TGI, Ollama

Условия:
— Удалёнка
— Вилка: 250 000 — 400 000 ₽
— Оплата GPU-ресурсов и экспериментов
`,
};

/**
 * Список для отображения в UI (кнопки «Пример вакансии», dropdown и т.п.).
 * Порядок сохраняется.
 */
export const SAMPLE_JOBS: SampleJob[] = [
  { id: 'developer', label: 'Frontend (React)', text: sampleJobs.developer },
  { id: 'backend',   label: 'Backend (Python)',  text: sampleJobs.backend },
  { id: 'fullstack', label: 'Fullstack (TS)',    text: sampleJobs.fullstack },
  { id: 'ml',        label: 'ML Engineer (LLM)', text: sampleJobs.ml },
];

/** Дефолтный пример — используется в `loadSampleJob()` на главной. */
export const SAMPLE_JOB = sampleJobs.developer;

/** Быстрый поиск по id (если понадобится в будущем). */
export const getSampleJob = (id: string): string | undefined => sampleJobs[id];
