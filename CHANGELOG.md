# Changelog

All notable changes to the AgentClinic project will be documented in this file.

## 2026-08-08

- Added interactive responsive hamburger navigation menu with smooth dropdown animations and active route highlighting (`src/components/Header.tsx`).
- Created custom `changelog` skill in `.agents/skills/changelog/SKILL.md` to automate pre-merge changelog maintenance.
- Configured unified validation script (`npm run validate`) executing both static type checking (`tsc --noEmit`) and Vitest test runner.
- Added comprehensive Vitest unit test suites (`src/components/components.test.tsx` and `src/pages/Home.test.tsx`).
- Updated product & feature specifications (`specs/tech-stack.md`, `specs/2026-08-08-hello-hono/requirements.md`, `specs/2026-08-08-hello-hono/validation.md`) to mandate responsive design standards.
- Reorganized codebase into dedicated `public/css/styles.css` stylesheet and `src/pages/Home.tsx` component.
- Completed Phase 1 (Hello Hono) and Phase 2 (Base Layout) with `@hono/node-server`, modular JSX layout components (`Header`, `Main`, `Footer`, `Layout`), and Vitest integration testing.
- Initialized AgentClinic project specs (`mission.md`, `tech-stack.md`, `roadmap.md`).
