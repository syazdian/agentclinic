# Implementation Plan — Phase 1: Hello Hono

## Task Group 1: Dependencies & Environment Setup
- [x] 1.1 Install `hono` and `@hono/node-server` dependencies in `package.json`.
- [x] 1.2 Verify `package.json` scripts (`dev`, `typecheck`, `test`) remain aligned with tech stack guidance.

## Task Group 2: Hono Server & Base Application Setup
- [x] 2.1 Instantiate Hono application in `src/index.ts`.
- [x] 2.2 Configure `@hono/node-server` `serve()` to listen on `process.env.PORT` (default 3000) when executed directly.

## Task Group 3: Minimal AgentClinic Home Page
- [x] 3.1 Create minimal HTML/JSX home page renderer/template for GET `/`.
- [x] 3.2 Add AgentClinic header/branding and tagline `"AgentClinic is open for business"`.
- [x] 3.3 Ensure response serves clean HTML with `Content-Type: text/html`.

## Task Group 4: Testing & Type Checking Verification
- [x] 4.1 Create Vitest test file `src/index.test.ts` to test GET `/` using `app.request('/')`.
- [x] 4.2 Verify response status code 200 and presence of `"AgentClinic is open for business"` in HTML response body.
- [x] 4.3 Run `npm run test` to confirm test suite passes.
- [x] 4.4 Run `npm run typecheck` to confirm TypeScript strict mode produces zero errors.

---

## Phase 2 — Base Layout

### Task Group 5: CSS Design System & Static Asset Serving
- [x] 5.1 Create `public/styles.css` with CSS custom properties (colors, typography, layout dimensions, dark mode palette, glassmorphism card styling, responsive header/footer nav).
- [x] 5.2 Configure static asset middleware in `src/index.tsx` to serve files from `public/`.

### Task Group 6: Modular Server-Side JSX Base Layout Components
- [x] 6.1 Create `src/components/Header.tsx` subcomponent with AgentClinic branding logo and navigation links (Home `/`, Agents `/agents`, Ailments `/ailments`, Therapies `/therapies`, Dashboard `/dashboard`).
- [x] 6.2 Create `src/components/Footer.tsx` subcomponent with tagline, copyright notice, and helpful links.
- [x] 6.3 Create `src/components/Main.tsx` subcomponent as the main content wrapper.
- [x] 6.4 Create `src/components/Layout.tsx` base layout component wrapping Header, Main, and Footer with standard HTML5 document structure (`<head>`, `<link rel="stylesheet" href="/public/styles.css">`, `<body>`).

### Task Group 7: Home Page Integration & Route Handling
- [x] 7.1 Refactor GET `/` in `src/index.tsx` to render using the new `Layout` component and JSX.
- [x] 7.2 Ensure `"AgentClinic is open for business"` tagline is displayed prominently within the layout.

### Task Group 8: Testing & Verification
- [x] 8.1 Update/expand Vitest integration tests in `src/index.test.ts` to verify `<header>`, `<main>`, `<footer>`, `<link rel="stylesheet" href="/public/styles.css">`, and `"AgentClinic is open for business"`.
- [x] 8.2 Run `npm run typecheck` to confirm zero TypeScript errors.
- [x] 8.3 Run `npm run test` to confirm all tests pass.



