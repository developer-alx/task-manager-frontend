<!--
Sync Impact Report
Version change: placeholder template → 1.0.0
Modified principles:
  - placeholder → TypeScript Safety and UI Contracts
  - placeholder → User Customization Boundaries
  - placeholder → Mobile-first Accessible Design
  - placeholder → Next.js SEO and Structured Metadata
  - placeholder → Build/Test Deployment Readiness
Added sections:
  - Technology & Deployment Constraints
  - Workflow & Compliance
Removed sections:
  - template placeholder content and examples
Templates reviewed:
  - ✅ .specify/templates/plan-template.md
  - ✅ .specify/templates/spec-template.md
  - ✅ .specify/templates/tasks-template.md
Follow-up:
  - ✅ Confirmed `design-system.md` exists and is the canonical design reference for this app
-->

# Task Manager Frontend Constitution

## Core Principles

### TypeScript Safety and UI Contracts

All code MUST use strict TypeScript with `strict: true` enabled. Implicit `any` is prohibited; UI props MUST be defined as named interfaces in `src/types.ts` or `src/types/*.ts`. Components MUST be functional only; class components are not allowed. Business logic for logged-in user behavior may live in UI components, but core contracts and shared types must remain clearly separated from presentational markup.

### User Customization Boundaries

All user-facing customization MUST be implemented inside `src/`. No page or personalization logic for authenticated users may be changed outside `src/`. The architecture MUST keep `config → types → components` as the primary flow: configuration data, typed contracts, then UI components.

### Mobile-first Accessible Design

UI MUST render for 320px width devices first and degrade gracefully on larger screens. Visual design MUST follow `design-system.md` as the authoritative source for colors, typography, spacing, and component rhythm. All interactive elements MUST include accessible labels; images MUST include meaningful `alt` text; text and UI contrast MUST meet WCAG AA minimum standards.

### Next.js SEO and Structured Metadata

Pages MUST use Next.js metadata and structured data patterns for local SEO, including meaningful titles, descriptions, and canonical metadata. Client and server rendering MUST preserve crawlable content for authenticated flows where possible, and SEO metadata MUST reflect the authenticated user experience for public-facing routes.

### Build/Test Deployment Readiness

The project MUST remain buildable and testable at every commit. Local development, production build, and deployment checks are mandatory before merges. Target deployment is GitHub Pages for the statically generated public site and user-facing front-end assets; any API integration MUST work through the configured local API proxy or environment-configured endpoint.

## Technology & Deployment Constraints

The stack is limited to the approved frontend technologies: Next.js, TypeScript, Tailwind CSS, and a lightweight icon library. Additional dependencies require explicit justification and a review of bundle size and runtime impact. User authentication, API integration, and SSH-based local API access MUST be managed through current repo conventions and environment configuration, not by creating new global build-time overrides.

## Workflow & Compliance

All work MUST be delivered through PRs with clear compliance checks. PRs MUST verify:

- TypeScript strictness and no implicit `any`
- Functional component only usage
- `src/`-only customization for authenticated user screens
- Accessibility labels and WCAG AA contrast
- Next.js metadata for SEO
- Successful local `npm run build`

Emergent changes or architectural exceptions MUST be documented in the PR description and approved before merge.

## Governance

This constitution is the source of truth for frontend quality, architecture, design, SEO, and deploy readiness for the Task Manager Frontend project.

Amendments require a new constitution draft, a review note in the issue or PR, and a verification step against the current implementation. Material changes to core principles, stack constraints, or deployment targets MUST increment the constitution version.

**Version**: 1.0.0 | **Ratified**: 2026-06-04 | **Last Amended**: 2026-06-04
