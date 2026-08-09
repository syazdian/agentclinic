# AgentClinic MVP — Validation & Acceptance Plan

**Branch**: `mvp`  
**Date**: 2026-08-08  
**Status**: Specification Phase  

---

## 1. Automated Validation Protocol

All MVP code changes must pass the unified validation command prior to merging into `main`:

```bash
npm run validate
```

This command runs:
1. `npm run typecheck` (`tsc --noEmit`): Ensures zero static TypeScript compilation errors.
2. `npm run test` (`vitest run`): Executes unit and integration test suites covering:
   - Base Layout & Header Navigation (`src/components/components.test.tsx`)
   - Home Page Rendering (`src/pages/Home.test.tsx`)
   - Route Navigation & 404 Handlers (`src/index.test.ts`)
   - Database operations & Appointment Booking (`src/db/db.test.ts`)

---

## 2. Acceptance Criteria Checklist

### Data Layer
- [ ] Database automatically initializes tables (`agents`, `ailments`, `therapies`, `appointments`) on startup.
- [ ] Seed data populates fictional agents and ailments cleanly without duplicate key constraint failures.

### Navigation & Routing
- [ ] Navigating to `/` displays the Home Hero card with active status badge.
- [ ] Navigating to `/agents` displays all registered AI agents with status indicators.
- [ ] Navigating to `/agents/:id` displays the individual agent's profile and booking form.
- [ ] Navigating to `/ailments` lists all cataloged agent ailments and mapped therapies.
- [ ] Navigating to `/therapies` lists all therapeutic interventions.
- [ ] Navigating to `/dashboard` renders Mary's Staff Dashboard with live aggregate metrics.
- [ ] Navigating to an invalid route (e.g. `/unknown-path`) renders the styled 404 card with HTTP 404 status.

### Form Submissions & Data Persistence
- [ ] Submitting the Appointment Booking form on `/agents/:id` creates a new record in `appointments` table and reflects in `/dashboard`.

### User Interface & Responsiveness
- [ ] App renders seamlessly on desktop (>768px), tablet, and mobile (<480px) screens.
- [ ] Mobile hamburger toggle opens/closes navigation menu without layout overflow.
- [ ] Zero browser console errors during navigation or form submission.
