# Tasks: Task Manager Page

**Input**: Design documents from `/specs/001-task-manager-page/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the config and component foundation required for the page.

- [x] T001 Create `src/types/config.ts` with `SiteConfig`, `Profile`, `LinkItem`, `Theme`, and `Meta` interfaces
- [x] T002 Create `src/config/page-config.ts` with a typed `siteConfig` export and sample profile, links, theme, and metadata values
- [x] T003 Create `src/components/ProfileCard.tsx` to render profile image, name, handle, and short bio with accessible image alt text
- [x] T004 Create `src/components/LinkButton.tsx` to render an icon-labeled link button that opens in a new tab with `rel="noreferrer noopener"`
- [x] T005 Create `src/components/LinkList.tsx` to render a list of `LinkButton` components from `siteConfig.links`
- [x] T006 Create `src/components/SocialIcons.tsx` to render optional social icon links as a separate row below the main link list
- [x] T007 Update `app/globals.css` to include page-specific dark theme variables, responsive utility defaults, and `design-system.md`-inspired spacing and radius tokens

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Wire the config-driven page into the existing dashboard route and make the new page renderable.

- [x] T008 Update `app/dashboard/page.tsx` to import `siteConfig` and render `ProfileCard`, `LinkList`, and `SocialIcons` inside `ProtectedRoute`
- [x] T009 Add page layout structure in `app/dashboard/page.tsx` with mobile-first section spacing and a dark surface container
- [x] T010 Ensure `src/config/page-config.ts` is the only file required for owner customization of profile, links, and theme
- [x] T011 Add documentation comments to `src/config/page-config.ts` explaining which values the owner can edit without touching React components

---

## Phase 3: User Story 1 - Visitor sees owner profile (Priority: P1)

**Goal**: Show the logged-in visitor a clear owner profile card, not an admin panel.

**Independent Test**: Load `/dashboard` and verify the owner photo, name, handle, and short bio are visible with no admin controls.

- [x] T012 [US1] Render the owner profile card in `app/dashboard/page.tsx` using `src/components/ProfileCard.tsx`
- [x] T013 [US1] Use `siteConfig.profile` values in `src/config/page-config.ts` to populate the profile card content
- [x] T014 [US1] Verify `ProfileCard.tsx` includes accessible `aria-label` or `alt` attributes for the profile image

---

## Phase 4: User Story 2 - Visitor can navigate by clearly labeled buttons (Priority: P1)

**Goal**: Provide a list of icon-labeled buttons so visitors can navigate quickly.

**Independent Test**: Confirm the dashboard renders a button list with icons and titles for each configured link.

- [x] T015 [US2] Render the link button list in `app/dashboard/page.tsx` using `src/components/LinkList.tsx`
- [x] T016 [US2] Ensure each `LinkButton` renders the configured Lucide icon, title, and opens its `url` in a new browser tab
- [x] T017 [US2] Verify each button has a descriptive `aria-label` and visually distinct hover/focus states

---

## Phase 5: User Story 3 - Mobile-first experience (Priority: P1)

**Goal**: Make the page fully usable on small screens starting at 320px width.

**Independent Test**: Resize the browser to 320px wide and verify the page remains readable and tappable without horizontal scrolling.

    - [X] T018 [US3] Apply mobile-first responsive layout to `app/dashboard/page.tsx` and component spacing in `src/components/*.tsx`
    - [X] T019 [US3] Ensure the profile card and link buttons stack vertically with proper padding at 320px
    - [X] T020 [US3] Verify touch targets remain at least 40px high for buttons on mobile screens

---

## Phase 6: User Story 4 - Owner can customize page from one config file (Priority: P2)

**Goal**: Allow owner customization via a single `src/config/page-config.ts` file without editing component source.

**Independent Test**: Change values in `src/config/page-config.ts` and confirm the updated profile, links, or theme appear after refresh.

- [x] T021 [US4] Keep all owner-editable values centralized in `src/config/page-config.ts` and remove hardcoded content from components
- [x] T022 [US4] Implement theme variables in `app/globals.css` that are driven by `siteConfig.theme` values if theme customization is enabled
- [x] T023 [US4] Document the editable fields in `src/config/page-config.ts` so the owner can update name, photo, bio, links, and colors without touching components

---

## Phase 7: User Story 5 - Owner can deploy with a single build (Priority: P3)

**Goal**: Ensure the page builds successfully and is ready for free static hosting.

**Independent Test**: Run `npm run build` and confirm the production build completes successfully.

- [x] T024 [US5] Add a `deploy` script to `package.json` for static hosting targets such as GitHub Pages, Vercel, or Netlify
- [x] T025 [US5] Confirm `npm run build` completes successfully for the updated dashboard page and config-driven components
- [x] T026 [US5] Add or update deployment guidance in `specs/001-task-manager-page/quickstart.md` to reflect the build command and hosting options

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, quality, and documentation.

- [x] T027 [P] Validate color, typography, spacing, and radius against `design-system.md` and update `app/globals.css` accordingly
- [x] T028 [P] Run `npm run lint` and fix any TypeScript or lint issues in the new config and components
- [x] T029 [P] Verify `app/dashboard/page.tsx` continues to render correctly within `ProtectedRoute`
- [x] T030 [P] Update `specs/001-task-manager-page/quickstart.md` with exact file names and the owner configuration path

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies and can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion and blocks the user stories
- **User Stories (Phase 3+)**: Depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2)
- **User Story 2 (P1)**: Can start after Foundational (Phase 2)
- **User Story 3 (P1)**: Can start after Foundational (Phase 2)
- **User Story 4 (P2)**: Can start after Foundational (Phase 2)
- **User Story 5 (P3)**: Can start after Foundational (Phase 2)

### Parallel Opportunities

- `T003`, `T004`, `T005`, and `T006` are independent component creation tasks and can run in parallel
- `T012`, `T015`, and `T018` can be worked on concurrently once the page components are available
- `T027`, `T028`, `T029`, and `T030` are cross-cutting validation tasks that can run in parallel after implementation

---

## Phase 8: Full Stack Evolution, UI/UX Redesign & Auth Flow

**Purpose**: Align the frontend with modern SaaS UI/UX standards, PT-BR localization, Dark/Light theme support, complete authentication flow, and containerized backend integration.

- [x] T031 Integrate `next-themes` with `src/components/ThemeProvider.tsx` and `src/components/ThemeToggle.tsx` (Dark/Light mode switcher)
- [x] T032 Switch typography to Inter (sans-serif) in `app/layout.tsx` and unify interface copy to Portuguese (PT-BR)
- [x] T033 Redesign `app/dashboard/page.tsx` with compact sticky header, metrics cards (Total, Pendentes, Em progresso, Concluídas), colored status badges, and Lucide trash icon
- [x] T034 Create `app/register/page.tsx` consuming `POST /users` and link it from `app/login/page.tsx`
- [x] T035 Improve `app/login/page.tsx` contrast, add `allowedDevOrigins` in `next.config.ts`, and add subtle entrance animation (`.animate-auth-card`) in `app/globals.css` for `/login` and `/register`
- [x] T036 Run `task-manager-api` (`task_manager_api`) and PostgreSQL (`task_manager_db`) via Docker Compose and verify end-to-end task persistence
- [x] T037 Validate production build (`npm run build`) with routes `/`, `/login`, `/register`, `/dashboard`, and `/_not-found`
