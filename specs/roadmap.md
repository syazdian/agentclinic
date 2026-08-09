# AgentClinic Constitution — Roadmap

## Implementation Phases (Micro-Phases)

### Phase 1: Constitution & Specifications setup
- [x] Define `specs/mission.md`
- [x] Define `specs/tech-stack.md`
- [x] Define `specs/roadmap.md`

### Phase 2: Database Schema & Core Domain Models
- [ ] Initialize SQLite database setup and migration scripts.
- [ ] Create domain interfaces & schemas for:
  - `Agent` (id, name, modelType, primaryHuman, stressLevel, status)
  - `Ailment` (id, name, description, severityLevel, recommendedTherapyId)
  - `Therapy` (id, title, description, durationMinutes, tokenRecoveryRate)
  - `Appointment` (id, agentId, therapyId, scheduledAt, status, notes)

### Phase 3: Server-side APIs & Business Logic
- [ ] Build API endpoints for listing and registering AI Agents.
- [ ] Build API endpoints for managing Ailments and Therapy Catalog.
- [ ] Build API endpoints for booking, viewing, and completing Appointments.

### Phase 4: Staff & Agent Dashboards UI
- [ ] Build Agent Relief Portal (booking appointments, selecting therapies, viewing stress recovery).
- [ ] Build Clinic Staff Dashboard (overview of ailing agents, managing appointments, applying therapies).

### Phase 5: Modern UI Polish & Visual Experience
- [ ] Implement responsive dark mode theme with glassmorphism visual effects.
- [ ] Add smooth micro-animations, dynamic stress meters, and status indicators.

### Phase 6: Testing & Quality Verification
- [ ] Write unit & integration tests for database models and APIs using Vitest.
- [ ] Verify TypeScript type-checking and end-to-end user workflows.
