# AgentClinic MVP — Implementation Plan

**Branch**: `mvp`  
**Date**: 2026-08-08  
**Status**: Specification Phase  

---

## Task Breakdown & Execution Order

- [ ] **Task 1: Database Setup & Seed Scripts**
  - Install dependencies: `npm install better-sqlite3` and `npm install -D @types/better-sqlite3`.
  - Create `src/db/schema.sql` defining tables: `agents`, `ailments`, `therapies`, `agent_ailments`, `appointments`.
  - Create `src/db/seed.sql` with rich fictional domain data.
  - Create `src/db/index.ts` initializing the SQLite database and exposing query helpers.

- [ ] **Task 2: Modular Page Components & Route Handlers**
  - Implement `src/pages/Agents.tsx` and `GET /agents` route handler.
  - Implement `src/pages/AgentDetail.tsx` and `GET /agents/:id` route handler.
  - Implement `src/pages/Ailments.tsx` and `GET /ailments` route handler.
  - Implement `src/pages/Therapies.tsx` and `GET /therapies` route handler.

- [ ] **Task 3: Appointment Booking Workflow**
  - Add booking form to `src/pages/AgentDetail.tsx`.
  - Implement `POST /appointments` form handler in Hono with input validation and database insertion.
  - Add confirmation toast / view state upon successful booking.

- [ ] **Task 4: Staff Dashboard Page**
  - Implement `src/pages/Dashboard.tsx` with aggregate SQL queries (`COUNT(agents)`, `COUNT(appointments)`, etc.).
  - Display interactive summary metrics cards and appointments data table.

- [ ] **Task 5: Error Boundary & Custom 404 Pages**
  - Configure `app.notFound()` in `src/index.tsx` using `Layout` and custom 404 card.
  - Configure `app.onError()` for clean error recovery.

- [ ] **Task 6: Vitest Integration Testing**
  - Create `src/pages/Pages.test.tsx` testing route rendering for `/agents`, `/ailments`, `/therapies`, and `/dashboard`.
  - Create `src/db/db.test.ts` testing database queries and appointment insertion.
  - Verify full validation passing via `npm run validate`.
