/**
 * Примеры резюме для быстрой загрузки в поле ввода.
 * Используются в `AnalysisTab` через `SAMPLE_RESUMES_UI`.
 */

export const sampleResumes = {
  product: `Senior Product Manager

Опыт работы:
— 2021–наст. время — Product Manager, B2B SaaS (HR-tech)
  • Отвечал за направление «Найм» — рост MRR x3 за 18 месяцев
  • Запустил 4 крупных фичи с нуля: от ресёрча до релиза
  • Работал с командой из 8 человек (3 фронта, 2 бэка, дизайнер, QA, аналитик)

— 2019–2021 — Associate Product Manager, маркетплейс
  • Оптимизировал воронку регистрации — конверсия +18%
  • Вёл A/B-тесты, анализировал данные в Amplitude и SQL

Навыки:
— Product Discovery: CustDev, JTBD, CJM
— Аналитика: SQL, Amplitude, Mixpanel, Google Analytics
— Дизайн: Figma, прототипирование
— Управление: Scrum, OKR, роадмаппинг

Образование:
МГУ, Экономический факультет, 2019
`,

  developer: `Senior Frontend Developer

Опыт работы:
— 2021–наст. время — Senior Frontend, продуктовый стартап (Next.js, TypeScript)
  • Разрабатывал дизайн-систему с нуля (60+ компонентов)
  • Оптимизировал Core Web Vitals: LCP с 4.2s до 1.8s
  • Менторил 3 разработчиков, проводил код-ревью
  • Стек: Next.js 14, React 18, TypeScript, Tailwind, Zustand, TanStack Query

— 2019–2021 — Frontend Developer, аутсорс
  • 8 проектов под ключ (React, Redux, SCSS)
  • Интеграции с REST и GraphQL API

Навыки:
— React, Next.js, TypeScript
— Tailwind CSS, CSS-in-JS
— Тесты: Jest, React Testing Library, Playwright
— Git, CI/CD (GitHub Actions)
— Accessibility (WCAG 2.1)

Образование:
МФТИ, ПМИ, 2019
`,
};

export const SAMPLE_RESUMES_UI = [
  { title: 'Product Manager', category: 'Управление продуктом', text: sampleResumes.product },
  { title: 'Frontend Developer', category: 'Веб-разработка', text: sampleResumes.developer },
];