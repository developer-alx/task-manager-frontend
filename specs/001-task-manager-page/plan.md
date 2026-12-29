# Implementation Plan: Task Manager Page

**Branch**: `[001-task-manager-page]` | **Date**: 2026-06-04 | **Spec**: `specs/001-task-manager-page/spec.md`

**Input**: Feature specification from `specs/001-task-manager-page/spec.md`

## Summary

Implement a mobile-first Task Manager visitor landing page inside the existing Next.js 16.2.4 application. The solution will use strict TypeScript, Tailwind CSS 4, lucide-react icons, and a single `src/`-based configuration file for owner customization. The page will render an owner profile card and a list of clearly labeled navigation buttons that open in new tabs, while maintaining build readiness for GitHub Pages, Vercel, or Netlify. The implementation will derive its visual tokens from `design-system.md`, using the dark canvas palette, type scale, and surface elevation tokens appropriate for a compact profile page.

## Technical Context

**Language/Version**: TypeScript 5, React 19, Next.js 16.2.4

**Primary Dependencies**: next, react, react-dom, tailwindcss 4, lucide-react, motion, tailwind-merge, next-themes

**Design System**: `design-system.md` is the canonical visual reference for color, typography, spacing, radius, and surface tokens.

**Storage**: local file-based config only (`src/config/page-config.ts`)

**Testing**: `npm run build`, TypeScript strict mode typecheck, ESLint

**Target Platform**: Web browser, mobile-first responsive frontend, static-hostable frontend

**Project Type**: frontend web application

**Performance Goals**: load in under 2 seconds on simulated 3G; render cleanly at 320px width; no page-level global state overhead

**Constraints**: no Redux/Zustand/Context API global state; owner customization confined to one config file; all user-facing customization inside `src/`; links open in new tab; WCAG AA accessibility for labels and contrast

**Scale/Scope**: one authenticated visitor landing page with owner profile, social link buttons, and theme config

## Constitution Check

- `strict: true` is in `tsconfig.json`
- UI customization will be driven from `src/config/page-config.ts`
- All page UI changes remain in `src/`, complying with the project constitution
- Page metadata will use Next.js metadata patterns for SEO
- Build and static deployment readiness will be validated before merge

## Project Structure

### Documentation (this feature)

```text
specs/001-task-manager-page/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── page-config.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── config/
│   └── page-config.ts
├── types/
│   └── config.ts
├── components/
│   ├── ProfileCard.tsx
│   ├── LinkButton.tsx
│   ├── LinkList.tsx
│   └── SocialIcons.tsx
└── styles/
    └── globals.css

app/
└── page.tsx
```

**Structure Decision**: Use `src/` for owner customization and reusable component contracts, with the page entrypoint in `app/page.tsx` because this is an existing Next.js app.

## Complexity Tracking

No constitution violations are expected. The feature is a single-page UI enhancement with a config-driven content contract and no new backend or global state layer.

## Evolution Update (SaaS Redesign & Full Stack Integration)

The project has evolved beyond the initial config-driven profile landing page into a full-stack Task Manager SaaS interface:
- **Routes**: `/login`, `/register`, `/dashboard`, `/`
- **Theming & Typography**: Inter (sans-serif) + Light/Dark mode via `next-themes` (`ThemeProvider`, `ThemeToggle`)
- **Localization**: Unified in Portuguese (PT-BR)
- **Motion**: Subtle CSS entrance animation (`.animate-auth-card`) on `/login` and `/register`
- **Backend Integration**: REST API (`task_manager_api`) + PostgreSQL 15 (`task_manager_db`) running in Docker Compose on port `3333`
