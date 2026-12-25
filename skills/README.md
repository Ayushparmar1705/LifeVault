# LifeVault frontend AI skills
React + TypeScript frontend; feature-based skills for token optimization. Copy skill directories into your agent-supported skills directory (for Codex commonly `.agents/skills/`). Load frontend-core plus one feature skill per task. Load backend skills only to verify relevant contracts. Actual token savings depend on the agent.

## Proposed structure (preserve actual repository layout)
```text
frontend/
  src/
    app/          # routing and providers
    components/   # reusable UI
    features/     # auth, vault, documents, storage, intelligence,
                  # sharing, lifecycle, notifications, admin
    layouts/
    services/     # shared API client
    types/
    assets/
    main.tsx
  .env.example
  package.json
```
Do not create empty folders or restructure existing code unnecessarily. Keep feature components, API functions and types together where practical.

## Readable code for a fresher
Inspect package.json, lockfile, existing routes and relevant feature files before editing. Preserve installed versions and folder conventions. Proposed stack: React + TypeScript, Vite if starting fresh; use existing router, styling and HTTP client. Do not install dependencies without a concrete need. Use functional components, descriptive names, explicit types, simple conditionals and small functions. Avoid unnecessary abstractions, global state, complex hooks and premature optimization. Explain unfamiliar hooks and non-obvious logic; do not comment every line. Keep API calls separate from UI; use local state first. Never hardcode secrets or production URLs; use environment-specific public API base URLs. Browser variables are public. Verify backend contracts; do not invent endpoints or claim integration works with mocks. Route guards are UX only; backend enforces authorization. Never log tokens, document contents or sensitive metadata. Prefer secure HttpOnly cookie sessions where supported; do not introduce persistent browser token storage. Handle loading, empty, error and success states; accessible labels, keyboard navigation, focus and responsive layouts. Implement only requested functionality; load core + relevant feature skill, and backend skill only for contract questions. Run existing lint, typecheck, tests and build as applicable; report actual results. Explain changed files, component/data flow, how to test and blockers concisely. Do not weaken security for simplicity.

## Implementation order
1. Basic app shell and API configuration.
2. Registration UI (first functionality, v0.1.0-SNAPSHOT backend milestone).
3. Login and sessions when backend is ready.
4. Vaults, documents, storage, search and versions.
5. OCR, sharing, lifecycle, notifications and admin as APIs become available.

## First prompt
Use frontend-core and frontend-auth. Implement only the user registration page. Inspect existing frontend and backend registration DTO/API contract. Write simple readable React TypeScript code, explain form state and API flow, handle validation/loading/errors/success, and run relevant checks. Do not implement login or JWT yet.

## Environment configuration
If Vite is used, use VITE_API_BASE_URL in environment-specific files, e.g. `.env.development`, `.env.preproduction`, `.env.production`; preproduction requires explicit `--mode preproduction`. These values are public, never secrets. Use gateway when available; direct local identity URL is acceptable during initial development with correctly configured CORS. Do not invent deployed URLs. Frontend release versions are independent of backend Maven versions.

## Source and assumptions
Based on LifeVault product requirements and the previously agreed microservice boundaries. React + TypeScript is documented; Vite and folder layout are proposals, not verified existing frontend choices. No frontend repository was supplied. Skills are instructions, not implemented features.
