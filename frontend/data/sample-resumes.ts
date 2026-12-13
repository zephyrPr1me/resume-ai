/**
 * Sample resumes for quickly filling the input field.
 * Used in `AnalysisTab` through `SAMPLE_RESUMES_UI`.
 */

export const sampleResumes = {
  product: `Senior Product Manager

Experience:
— 2021–Present — Product Manager, B2B SaaS (HR tech)
  • Owned the hiring product area, growing MRR 3x in 18 months
  • Launched 4 major features from discovery through release
  • Led an 8-person team (3 frontend engineers, 2 backend engineers, designer, QA, and analyst)

— 2019–2021 — Associate Product Manager, marketplace
  • Optimized the sign-up funnel, increasing conversion by 18%
  • Ran A/B tests and analyzed data using Amplitude and SQL

Skills:
— Product Discovery: CustDev, JTBD, CJM
— Analytics: SQL, Amplitude, Mixpanel, Google Analytics
— Design: Figma, prototyping
— Product Management: Scrum, OKRs, roadmap planning

Education:
Lomonosov Moscow State University, Faculty of Economics, 2019
`,

  developer: `Senior Frontend Developer

Experience:
— 2021–Present — Senior Frontend Engineer, product startup (Next.js, TypeScript)
  • Built a design system from scratch with 60+ components
  • Improved Core Web Vitals, reducing LCP from 4.2s to 1.8s
  • Mentored 3 developers and led code reviews
  • Stack: Next.js 14, React 18, TypeScript, Tailwind, Zustand, TanStack Query

— 2019–2021 — Frontend Developer, software consultancy
  • Delivered 8 end-to-end projects (React, Redux, SCSS)
  • Integrated REST and GraphQL APIs

Skills:
— React, Next.js, TypeScript
— Tailwind CSS, CSS-in-JS
— Testing: Jest, React Testing Library, Playwright
— Git, CI/CD (GitHub Actions)
— Accessibility (WCAG 2.1)

Education:
Moscow Institute of Physics and Technology, Applied Mathematics and Computer Science, 2019
`,
};

export const SAMPLE_RESUMES_UI = [
  { title: 'Product Manager', category: 'Product Management', text: sampleResumes.product },
  { title: 'Frontend Developer', category: 'Web Development', text: sampleResumes.developer },
];