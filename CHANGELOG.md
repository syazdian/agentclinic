# Changelog

All notable changes to the AgentClinic project will be documented in this file.

## 2026-08-08

- Completed AgentClinic MVP implementation on `mvp` branch featuring Agent Directory, Ailments Catalog, Therapies Catalog, Appointment Booking, and Staff Dashboard.
- Integrated embedded SQLite database (`better-sqlite3`) with schema migrations (`src/db/schema.sql`), domain seed data (`src/db/seed.sql`), and type-safe query helpers (`src/db/index.ts`).
- Created modular JSX page components (`Agents.tsx`, `AgentDetail.tsx`, `Ailments.tsx`, `Therapies.tsx`, `Dashboard.tsx`, `NotFound.tsx`) and Hono route handlers.
- Implemented interactive Appointment Booking form (`POST /agents/:id/book`) persisting scheduled clinical sessions in SQLite.
- Enhanced accessibility & UX across components (WCAG AA contrast, keyboard focus rings, skip navigation, screen reader ARIA attributes, and `Escape` key drawer menu handler).
- Expanded integration test suite (`src/index.test.ts`) covering all MVP routes, form submissions, and 404 handlers (14/14 tests passing).
- Updated brand design system to Orange & Black palette (`--primary: #f97316`, `--bg-color: #08080a`, `--accent: #ff9100`) in `public/css/styles.css`.
- Refactored component props definitions across all JSX components (`Header`, `Footer`, `Main`, `Layout`, `Home`) to use explicit, exported TypeScript `type` definitions (`HeaderProps`, `FooterProps`, `MainProps`, `LayoutProps`, `HomeProps`).
- Updated roadmap documentation (`specs/roadmap.md`) reflecting phase execution and next architectural steps.
- Added interactive responsive hamburger navigation menu with smooth dropdown animations and active route highlighting (`src/components/Header.tsx`).
- Created custom `changelog` skill in `.agents/skills/changelog/SKILL.md` to automate pre-merge changelog maintenance.
- Configured unified validation script (`npm run validate`) executing both static type checking (`tsc --noEmit`) and Vitest test runner.
- Added comprehensive Vitest unit test suites (`src/components/components.test.tsx` and `src/pages/Home.test.tsx`).
- Updated product & feature specifications (`specs/tech-stack.md`, `specs/2026-08-08-hello-hono/requirements.md`, `specs/2026-08-08-hello-hono/validation.md`) to mandate responsive design standards.
- Reorganized codebase into dedicated `public/css/styles.css` stylesheet and `src/pages/Home.tsx` component.
- Completed Phase 1 (Hello Hono) and Phase 2 (Base Layout) with `@hono/node-server`, modular JSX layout components (`Header`, `Main`, `Footer`, `Layout`), and Vitest integration testing.
- Initialized AgentClinic project specs (`mission.md`, `tech-stack.md`, `roadmap.md`).
