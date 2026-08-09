# Roadmap

Phases are intentionally small — each one is a shippable slice of work, independently reviewable and testable.

---

## Phase 1 — Hello Hono (Completed)
- [x] Install and configure Hono with `tsx` dev server
- [x] Single `/` route returning "AgentClinic is open for business"
- [x] Confirm TypeScript types work end-to-end

## Phase 2 — Base Layout, Agent Directory & Ailments (Completed)
- [x] Server-side JSX layout component (header, nav, main, footer)
- [x] Basic CSS (custom properties, reset, typography, responsive navigation)
- [x] SQLite database + migrations (`agents` and `ailments` tables)
- [x] Seed data for fictional agents and ailments (e.g., "context-window claustrophobia", "prompt fatigue")
- [x] `/agents` page listing all agents
- [x] `/agents/:id` page showing a single agent's profile (name, model type, current status, presenting complaints)
- [x] `/ailments` list page linking agents to ailments

## Phase 3 — Therapies Catalog (Completed)
- [x] `therapies` table + seed data
- [x] `/therapies` list page
- [x] Map ailments → recommended therapies

## Phase 4 — Appointment Booking (Completed)
- [x] `appointments` table (agent, therapist, datetime, status)
- [x] Form to book an appointment from an agent's detail page
- [x] Basic validation and confirmation page

## Phase 5 — Staff Dashboard (Completed)
- [x] `/dashboard` with summary counts: agents, open appointments, ailments in-flight
- [x] Simple table views for staff to manage records
- [x] Mary's dashboard is now real

## Phase 6 — Polish & Accessibility (Completed)
- [x] Responsive layout for Steve's modern-browser requirement
- [x] Semantic HTML audit
- [x] Keyboard navigation and focus styles

## Phase 7 — Hardening (Completed)
- [x] Error pages (404, 500)
- [x] Input sanitization on all forms
- [x] Basic logging middleware

---

Later phases (not yet planned): auth, email notifications, therapist profiles, reporting.
