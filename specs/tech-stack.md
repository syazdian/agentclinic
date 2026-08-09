# AgentClinic Constitution — Tech Stack

## Technology Architecture

- **Framework**: Next.js (App Router) full-stack web application framework.
- **Language**: TypeScript (Strict Mode enabled).
- **Database**: SQLite (relational database for storing agents, ailments, therapies, and appointments).
- **Styling & UI**: Modern CSS with custom theme variables, dark mode styling, and glassmorphism visual effects.
- **Testing & Tooling**: Vitest for unit & integration testing, TypeScript `tsc` for type verification.

## Core Modules & Boundaries

- `src/lib/db`: SQLite database client, schema definitions, and migration scripts.
- `src/models`: Type definitions and data mappers for Agents, Ailments, Therapies, and Appointments.
- `src/app/api`: Server-side API endpoints for agent registration, therapy catalog, and appointment booking.
- `src/app`: Next.js page routes and interactive React server/client components for Agent & Staff Dashboards.
