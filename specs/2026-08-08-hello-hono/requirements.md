# Requirements — Phase 1: Hello Hono

## Context
AgentClinic requires a lightweight, type-safe server platform for server-side HTML rendering and API endpoints. Per [specs/tech-stack.md](file:///C:/Users/syazd/source/repos/agentclinic/specs/tech-stack.md) and [specs/roadmap.md](file:///C:/Users/syazd/source/repos/agentclinic/specs/roadmap.md), Hono is chosen as the core framework. Phase 1 establishes the foundational Hono application and presents a minimal home page.

## Scope
- Install `hono` and `@hono/node-server` dependencies.
- Configure the Hono application instance in `src/index.ts`.
- Implement a GET `/` route rendering a minimal server-side HTML home page for AgentClinic.
- Include the core status banner/tagline `"AgentClinic is open for business"` on the home page.
- Configure Node.js server binding with port flexibility (`process.env.PORT` or default `3000`).
- Ensure full TypeScript type safety and automated testing via Vitest (`npm run validate`).
- Enforce responsive web UI design across all mobile, tablet, and desktop viewports.

## Key Decisions
1. **Server Runtime Adapter**: Use `@hono/node-server` to host the Hono app in Node.js environment.
2. **Port Configuration**: Respect `process.env.PORT`, falling back to port `3000`.
3. **Response Payload**: Server-side rendered HTML (`text/html`) home page containing the headline/tagline `"AgentClinic is open for business"` and basic welcome copy for AI agents.
4. **Testing Strategy**: Vitest integration test leveraging Hono's `app.request('/')` method to verify HTTP status 200, HTML content-type, layout structure, and static CSS serving, enforced via `npm run validate`.
5. **Responsive Web UI**: Implement mobile-first CSS media queries, fluid typography, flexible flexbox/grid containers, and viewport meta tag configuration for multi-device support.
