# LifeVault — Product Design Specification

> Version 1.0 · Proposed design baseline · Platform: responsive web application

## 1. Product vision

LifeVault is a proposed private digital workspace for organizing important documents and personal records. Its interface should communicate calm, control, privacy and reliability. This specification assumes document storage, folders, search and account security; validate these against the actual product before implementation. Sharing, emergency access and recovery are optional features, not existing capabilities.

### Design principles
- Trust through clarity, not decorative padlocks or unsupported security claims.
- Prioritize retrieval and organization over vanity metrics.
- Make sensitive actions deliberate, reversible where possible, and understandable.
- Use progressive disclosure for advanced settings.
- Avoid excessive gradients, glassmorphism, rounded cards everywhere and generic dashboard templates.

## 2. Visual direction

**Concept: Quiet confidence.** Deep ink navigation, warm neutral surfaces, restrained teal accents, crisp typography and generous whitespace. Use a simple vault-inspired geometric mark. Product imagery should show synthetic documents, never real personal information.

### Design tokens

| Token | Light | Dark | Usage |
|---|---|---|---|
| background | #F7F8FA | #10151E | App canvas |
| surface | #FFFFFF | #18212D | Panels and dialogs |
| surface-subtle | #EEF2F5 | #222E3C | Hover and secondary surfaces |
| text-primary | #172333 | #F1F5F9 | Main text |
| text-secondary | #526174 | #AAB8C9 | Supporting text |
| border | #DCE3EA | #354456 | Decorative separators |
| control-border | #78889A | #8191A3 | Input boundaries |
| primary | #087F73 | #5EEAD4 | Primary action |
| primary-hover | #06675E | #99F6E4 | Hover |
| on-primary | #FFFFFF | #102923 | Button text |
| success | #166534 | #86EFAC | Success |
| warning | #92400E | #FCD34D | Warning |
| danger | #B91C1C | #FCA5A5 | Destructive action |
| focus | #2563EB | #93C5FD | Focus outline |

Validate contrast for every rendered state; target WCAG 2.2 AA. Never communicate status through color alone.

### Typography
Use Inter or a system sans-serif fallback. Use a monospace font only for technical identifiers.

| Role | Size / line height | Weight |
|---|---|---|
| Marketing hero | 56/64 desktop, 36/44 mobile | 650–700 |
| Page title | 32/40 | 650 |
| Section title | 24/32 | 600 |
| Card title | 18/26 | 600 |
| Body | 14/22 or 16/24 | 400 |
| Label | 14/20 | 500 |
| Metadata | 12/18 | 400 |

Use sentence case. Keep prose to approximately 65–75 characters per line.

### Geometry and motion
- Spacing: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96 px.
- Radius: 6 px inputs, 8 px buttons, 12 px cards, 16 px dialogs. Pills only for compact status labels.
- Shadows: subtle elevation for menus and dialogs; use borders for ordinary cards.
- Icons: Lucide, 20 px default, consistent stroke width; pair unfamiliar icons with labels.
- Motion: 120 ms hover, 180 ms controls, 240 ms overlays; ease-out. Respect prefers-reduced-motion. Avoid decorative looping motion.

## 3. Information architecture

| Route (proposed) | Purpose |
|---|---|
| / | Public landing page |
| /login, /register | Authentication |
| /recover | Account recovery |
| /app | Dashboard |
| /app/vault | All records |
| /app/vault/:id | Record detail and preview |
| /app/folders/:id | Folder contents |
| /app/favorites | Starred records |
| /app/trash | Recoverable deleted records, if supported |
| /app/activity | Account and vault activity |
| /app/settings/profile | Profile and preferences |
| /app/settings/security | Security and sessions |
| /app/settings/sharing | Optional sharing controls |

Primary navigation: Overview, My vault, Favorites, Activity, Settings. Put Trash under vault navigation. Keep navigation names consistent across screen sizes.

## 4. Layout system

Design at 1440, 1024, 768 and 390 px; verify down to 320 CSS px. Desktop: 248 px sidebar, 64 px top bar, 32 px content padding, 12-column grid with 24 px gutters. Main content maximum 1440 px. Tablet: collapsible 72 px rail or drawer; 24 px content padding. Mobile: drawer navigation, 16 px padding, single column, compact top bar. Use 44 x 44 px touch targets where practical. No horizontal page overflow; document previews and data tables may use labeled local scrolling when necessary.

```text
DESKTOP
┌──────────────┬────────────────────────────────────────────┐
│ LifeVault    │ Search vault...             Help  Profile │
│              ├────────────────────────────────────────────┤
│ Overview     │ Your vault                    + Add item  │
│ My vault     │ Everything important, in one place.       │
│ Favorites    │                                            │
│ Activity     │ [ Documents ] [ Folders ] [ Storage ]      │
│              │                                            │
│              │ Recent records                  View all  │
│              │ Name          Category       Updated      │
│              │ ...                                        │
│ Settings     │                                            │
└──────────────┴────────────────────────────────────────────┘
```

## 5. Screen specifications

### 5.1 Landing page
Goal: explain the product and lead users to sign up or sign in.
- Header: logo, Features, Security, Sign in, Get started.
- Hero: “Everything important. One private place.” Supporting copy explains document organization without claiming unverified encryption or compliance. Primary CTA Get started; secondary CTA Explore features.
- Product preview: realistic synthetic vault screenshot, not a stock illustration.
- Features: organize, find, manage access (only if implemented).
- Security section: factual descriptions of implemented controls, link to privacy policy.
- FAQ and footer: support, privacy, terms, accessibility. No fake testimonials, certifications or customer counts.
- Mobile: stack hero text above preview; keep CTA visible without crowding.

### 5.2 Authentication and onboarding
Centered 440 px form on a quiet background; optional editorial panel on wide screens. Include visible labels, password visibility control, password-manager compatibility, inline validation and clear submit feedback. Permit paste. Support MFA/passkeys only when implemented. Recovery copy must avoid account enumeration. Onboarding: welcome, optional first folder, first upload; allow skip. Never require sample data to enter the app.

### 5.3 Dashboard
Header: “Your vault”, concise subtitle, Add item action. Show document count, folder count and storage only when accurate and useful. Recent records list with file type, name, category, updated date and action menu. Optional security reminder only for actionable account conditions. Empty state: explain the vault and offer Upload document. Do not expose document thumbnails or sensitive filenames in public marketing or notification surfaces.

### 5.4 Vault explorer
Header with breadcrumb, title and Upload action. Toolbar: search, category/type filter, sort, grid/list toggle. Default list view on desktop; compact cards on mobile. Rows: icon, filename, category, updated date, optional size, overflow menu. Selecting rows reveals bulk actions. Preserve filters when returning from details. Show result count and clear filters. Distinguish no records from no matching results. Support keyboard navigation and pagination or accessible incremental loading.

### 5.5 Upload flow
Dialog or mobile full-screen sheet: choose files or drag and drop, show supported types and limits from backend configuration, select folder, optional metadata, upload. Per-file states: queued, uploading, processing, complete, failed, canceled. Progress must reflect real state. Provide retry and cancel where supported. Prevent duplicate submissions. Handle unsupported type, size limits, network loss, quota and scanning failures. Do not mark a record available before backend processing completes.

### 5.6 Record detail
Breadcrumb, filename, type and last modified. Preview region with zoom/download controls where supported; metadata panel with folder, tags and dates. On mobile stack metadata below preview. Actions: rename, move, favorite, download, delete. Sharing is conditional on authorization and feature support. Unsupported preview: show file information and authorized download option. Avoid fetching or exposing protected preview URLs before authorization.

### 5.7 Search
Global search opens a dedicated results view or keyboard-accessible command dialog. Search filenames and permitted metadata; content search only if compatible with the security architecture. Show query, filters, result count, loading, empty and error states. Escape closes dialog; restore focus. Never reveal inaccessible records through suggestions or counts.

### 5.8 Activity and settings
Activity: chronological list of real account events, timestamp and relevant action; do not fabricate audit entries. Settings: Profile, Appearance, Security, optional Sharing. Security screen: MFA status, active sessions, revoke session, password change and recovery information when supported. Sensitive changes may require recent authentication. Clearly distinguish current session from other sessions. Destructive account deletion lives in a separate danger section with explicit consequences.

### 5.9 Optional sharing and emergency access
Do not implement until authorization, revocation, recovery and threat model are agreed. Sharing UI should show recipient, permission, expiry and revoke action. Default to restricted access. Emergency access must explain consent, waiting periods and cancellation if supported. Never imply access is guaranteed when encryption or recovery rules prevent it.

## 6. Component library

| Component | Variants / behavior |
|---|---|
| Button | Primary, secondary, ghost, danger; default, hover, focus, disabled, loading |
| Input | Text, password, search; label, hint, error, disabled, read-only |
| Select / combobox | Keyboard navigation, selected, empty, disabled |
| File row / card | Default, selected, hover, unavailable, processing |
| Status badge | Neutral, success, warning, danger; icon + text |
| Dialog / sheet | Focus trap, escape where safe, restore focus, explicit actions |
| Toast | Success or error, accessible announcement; persistent inline error for critical failures |
| Tabs | Active, inactive, focus; keyboard navigation |
| Menu | Labeled trigger, keyboard navigation, destructive items separated |
| Skeleton | Match final layout; reduced-motion support |
| Empty state | Contextual title, explanation, one primary action |
| Pagination | Previous/next, current page, accessible labels |
| Progress | Determinate when known; indeterminate otherwise |

Use native semantics first. Prefer one primary CTA per region. Tooltips supplement labels, never replace essential instructions. Do not use disabled controls without explaining prerequisites when unclear.

## 7. UX state matrix

| State | Required behavior |
|---|---|
| Loading | Skeleton or progress; preserve layout |
| Empty | Explain what belongs here and offer next action |
| No results | Preserve query; clear filters action |
| Error | Plain-language cause when known, retry or support path |
| Offline | Show connection state; never imply unsaved work was saved |
| Unauthorized | No sensitive metadata; safe navigation |
| Session expired | Reauthenticate; preserve non-sensitive UI state where safe |
| Destructive action | Explain impact, confirm irreversible actions, undo when supported |
| Success | Confirm actual completion, not merely request initiation |

## 8. Security and privacy UX

This is a design specification, not a security architecture or compliance certification. Coordinate with backend/security engineers.
- Never claim end-to-end encryption, zero knowledge, HIPAA/GDPR compliance or biometric protection without verification.
- Enforce authorization on the server; hiding UI is not access control.
- Use secure session handling; do not store sensitive records or tokens in insecure browser storage. Review caching, service workers and preview URLs.
- Redact sensitive content from analytics, logs, URLs and notifications. Use synthetic fixtures.
- Explain deletion, retention, backup and recovery using actual backend behavior.
- Design session expiry, step-up authentication, upload validation and access revocation with the backend team.
- Never show raw stack traces or secrets in error messages.

## 9. Accessibility acceptance criteria

Target WCAG 2.2 AA: normal text contrast 4.5:1, large text 3:1, meaningful non-text controls 3:1. Visible focus, logical tab order, skip link, landmarks, semantic headings, labeled inputs, accessible names for icon buttons, status announcements and error associations. Support 200% zoom, 320 px reflow, keyboard-only operation and reduced motion. Test with VoiceOver or NVDA and automated axe checks. Automated checks alone do not establish conformance.

## 10. Frontend implementation proposal

Adapt to the existing stack. If starting fresh, React + TypeScript + Tailwind CSS + accessible Radix/shadcn primitives is a reasonable option. Next.js is optional, not required. Keep tokens centralized and use semantic variables rather than hard-coded colors.

```css
:root {
  --background: #F7F8FA;
  --surface: #FFFFFF;
  --foreground: #172333;
  --muted-foreground: #526174;
  --border: #DCE3EA;
  --control-border: #78889A;
  --primary: #087F73;
  --primary-foreground: #FFFFFF;
  --danger: #B91C1C;
  --focus: #2563EB;
  --radius: 8px;
}
[data-theme="dark"] {
  --background: #10151E;
  --surface: #18212D;
  --foreground: #F1F5F9;
  --muted-foreground: #AAB8C9;
  --border: #354456;
  --control-border: #8191A3;
  --primary: #5EEAD4;
  --primary-foreground: #102923;
  --danger: #FCA5A5;
  --focus: #93C5FD;
}
:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

```text
src/
  components/ui/          # shared primitives
  components/layout/      # app shell, sidebar, header
  features/auth/
  features/vault/         # explorer, upload, detail
  features/search/
  features/settings/
  styles/                 # tokens and global styles
  lib/                    # typed API clients and helpers
  tests/                  # component and end-to-end tests
```

Keep server data separate from transient UI state. Use typed API contracts. Do not replace existing auth or API integrations for visual reasons. Lazy-load heavy previews; avoid loading every document on initial render. Target field p75 LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1, measured on representative devices and networks.

## 11. Figma deliverables

Create pages: 00 Cover, 01 Foundations, 02 Components, 03 Desktop, 04 Mobile, 05 Flows, 06 Handoff. Use variables for light/dark tokens, Auto Layout, named variants and reusable components. Prototype sign-in → first upload → search → record detail → delete/recover where supported. Annotate API-dependent states, responsive behavior and accessibility. Export icons as SVG where needed, not entire screens as images.

## 12. Implementation milestones

1. Audit existing routes, components, APIs, features and security constraints.
2. Implement tokens, typography, buttons, inputs, overlays and responsive shell.
3. Redesign vault explorer, dashboard and record detail using actual data.
4. Implement upload, search, auth and settings states.
5. Build public landing page and verify product claims.
6. Test responsive layouts, accessibility, performance and security-sensitive UX.
7. Review visual regression screenshots and resolve defects before release.

## 13. Definition of done

- [ ] Existing functional workflows preserved; unsupported features omitted.
- [ ] Shared tokens and components used consistently in both themes.
- [ ] Every screen has loading, empty, error and success states where applicable.
- [ ] Desktop, tablet and mobile layouts verified with long filenames and realistic data volumes.
- [ ] Keyboard and screen-reader flows manually tested.
- [ ] Upload, search, rename, move, delete and recovery tested where supported.
- [ ] No mock data, fake security claims, broken links or nonfunctional buttons in production.
- [ ] Security-sensitive flows reviewed by responsible engineers.
- [ ] Performance and visual regression checks completed.

## 14. AI coding agent instructions

Read this file and inspect the existing repository before changing code. Identify the actual framework, routes, API contracts, auth model and implemented features. Produce a short implementation plan and flag conflicts with this specification. Preserve business logic and working integrations. Implement the shared design system first, then redesign screens incrementally. Use real data and explicit loading/error states. Do not invent backend endpoints, security guarantees or features. Use synthetic fixtures only in development. Run available lint, typecheck, tests and builds; report failures and unverified assumptions. Verify screenshots at desktop and mobile widths. Prefer a coherent, accessible product over decorative complexity.

## 15. Open decisions

Confirm target users, exact feature list, brand assets, existing technology stack, file limits, storage model, authentication, encryption and recovery architecture, retention policy, supported languages and applicable legal requirements. This document is a proposed UI/UX baseline, not a completed Figma file, implemented application or audited security design.
