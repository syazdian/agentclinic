# Roadmap

Phases are intentionally small — each one is a shippable slice of work, independently reviewable and testable.

---

## Phase 1 — Hello Hono (Completed)
- [x] Install and configure Hono with `tsx` dev server
- [x] Single `/` route returning "AgentClinic is open for business"
- [x] Confirm TypeScript types work end-to-end

## Phase 2 — Base Layout, Agent Directory & Ailments
- [x] Server-side JSX layout component (header, nav, main, footer)
- [x] Basic CSS (custom properties, reset, typography, responsive navigation)
- [ ] SQLite database + migrations (`agents` and `ailments` tables)
- [ ] Seed data for fictional agents and ailments (e.g., "context-window claustrophobia", "prompt fatigue")
- [ ] `/agents` page listing all agents
- [ ] `/agents/:id` page showing a single agent's profile (name, model type, current status, presenting complaints)
- [ ] `/ailments` list page linking agents to ailments

## Phase 3 — Therapies Catalog
- `therapies` table + seed data
- `/therapies` list page
- Map ailments → recommended therapies

## Phase 4 — Appointment Booking
- `appointments` table (agent, therapist, datetime, status)
- Form to book an appointment from an agent's detail page
- Basic validation and confirmation page

## Phase 5 — Staff Dashboard
- `/dashboard` with summary counts: agents, open appointments, ailments in-flight
- Simple table views for staff to manage records
- Mary's dashboard is now real

## Phase 6 — Polish & Accessibility
- Responsive layout for Steve's modern-browser requirement
- Semantic HTML audit
- Keyboard navigation and focus styles

## Phase 7 — Hardening
- Error pages (404, 500)
- Input sanitization on all forms
- Basic logging middleware

---

Later phases (not yet planned): auth, email notifications, therapist profiles, reporting.
