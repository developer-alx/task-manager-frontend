# Research: Task Manager Page

## Decision

Use the existing Next.js 16.2.4 + React 19 repository and implement the requested visitor page inside the current app. The page should be config-driven with a single editable source file under `src/config/page-config.ts`, while preserving the existing app architecture and installed dependencies.

## Rationale

- The project is already a Next.js application, so adapting the design to the current repo is faster and lower risk than switching to Vite.
- The installed dependencies already include `lucide-react` and `motion`, which satisfy the requested icon and animation requirements without adding unnecessary libraries.
- The feature is a content-driven page, so a local configuration contract is the right approach for owner customization and avoids component-level code changes.
- The user asked for page customization via a single file; this is best enforced by placing the config in `src/config/page-config.ts` and using typed interfaces from `src/types/config.ts`.

## Alternatives Considered

- Convert the repository to Vite + React 19: rejected because the existing app is already built on Next.js, and the request is to adapt the design rather than replatform.
- Use global state libraries like Redux/Zustand/Context API: rejected because the requirement explicitly forbids global state and the page can be stateless.
- Add `framer-motion`: the repo currently includes `motion`; use the existing animation library to avoid dependency churn, and add `framer-motion` only if the team prefers its API.
- Use a separate admin interface: rejected because the visitor experience must remain a clean profile page for non-owners.
- Reference `design-system.md`: the repo now includes a canonical dark design system file. The page should adopt the root colors, typography, spacing, and surface tokens from that design system, while limiting the implementation to the simple profile page and link buttons required by this app.

## Outcome

This plan will adapt the requested stack pattern into the present repository by aligning the configuration contract, icon usage, animation support, and responsive mobile-first behavior with the actual Next.js application structure.
