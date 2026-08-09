# AgentClinic MVP — Requirements & Scope

**Branch**: `mvp`  
**Date**: 2026-08-08  
**Status**: Specification Phase  

---

## 1. Executive Summary & Purpose

AgentClinic is a server-rendered TypeScript web application designed as a full-service wellness platform for AI agents suffering from prompt fatigue, context-window claustrophobia, and hallucination anxiety.

This specification defines the complete **Minimum Viable Product (MVP)**, bringing together Phases 2 through 5 of the [Roadmap](file:///C:/Users/syazd/source/repos/agentclinic/specs/roadmap.md) into a fully functional, testable application.

---

## 2. Target Audience & Stakeholder Goals

* **Course Students & Demo Developers**: Requires a clean, zero-config, self-contained TypeScript architecture running on Node.js and Hono without heavy ORMs or external database containers.
* **Staff (Mary)**: Demands a real-time, actionable dashboard (`/dashboard`) displaying total agent count, active ailments, open appointments, and record management tables.
* **UX & Design (Steve)**: Requires a responsive, modern dark-mode interface built on the established **Orange & Black** design system (`public/css/styles.css`).

---

## 3. Detailed Scope & Feature Specifications

### Feature 1: Database & Persistence Layer
* **Storage Engine**: Embedded SQLite database via `better-sqlite3`.
* **Migrations**: Plain SQL migration script (`src/db/schema.sql`).
* **Seed Data**: Pre-populated database (`src/db/seed.sql`) containing:
  * **Fictional Agents**: e.g., "GPT-4o (Over-prompted)", "Claude 3.5 Sonnet (Context Overflow)", "Llama 3 (Hallucination Distress)".
  * **Ailments**: "Context-Window Claustrophobia", "Prompt Fatigue", "Recursive Loop Syndrome", "Hallucination Anxiety".
  * **Therapies**: "Token Trimming & Context Relaxation", "System Prompt Refactoring", "Temperature Zero Meditation".
  * **Appointments**: Sample booked appointments between agents and staff therapists.

### Feature 2: Agent Directory & Detail Profiles
* `GET /agents`: Displays a grid of registered AI agents with status badges (Active, In Therapy, Discharged) and assigned ailments.
* `GET /agents/:id`: Profile view showing model type, presenting complaints, assigned therapies, and an inline **Appointment Booking Form**.

### Feature 3: Ailments & Therapies Catalogs
* `GET /ailments`: Catalog listing all known AI agent ailments, severity levels, affected agent count, and mapped evidence-based therapies.
* `GET /therapies`: Catalog listing recommended therapeutic interventions and recovery rates.

### Feature 4: Appointment Booking Workflow
* **Booking Form**: Hosted on `GET /agents/:id`. Allows selecting a therapist, date/time, and clinical notes.
* `POST /appointments`: Processes booking, validates inputs, persists the appointment in SQLite, and redirects to a booking confirmation page or updated agent profile.

### Feature 5: Staff Dashboard
* `GET /dashboard`: Comprehensive staff view featuring:
  * Summary Cards: Total Agents, Open Appointments, Active Ailments, Recovery Rate.
  * Recent Appointments Table with status management.
  * Clinical Wards Status table.

### Feature 6: Hardening & Error Handling
* `app.notFound()`: Custom 404 page styled with the orange & black theme for unhandled routes.
* `app.onError()`: Custom 500 error boundary for database or server runtime exceptions.

---

## 4. Technical Stack & Architecture

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| **Framework** | Hono (`hono`, `@hono/node-server`) | Fast, TypeScript-first, native JSX server-side rendering |
| **Database** | SQLite (`better-sqlite3`) | Fast, file-based embedded SQL database; zero extra services needed |
| **View Layer** | Hono JSX + Plain CSS | Server-rendered modular components with `--primary: #f97316` design tokens |
| **Validation** | Vitest (`vitest run`) + `tsc --noEmit` | Automated regression safety and type validation |
