# Quickstart: Task Manager Page

## Prerequisites

- Node.js 20 or later
- npm installed
- Repository dependencies installed

## Setup

```bash
cd c:/Users/alxtr/Documents/task-manager-frontend
npm install
```

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000` in a browser.

## Owner Configuration Path

All owner-editable page content lives in a **single file**:

```text
src/config/page-config.ts
```

Type definitions for that file:

```text
src/types/config.ts
```

Visual tokens (colors, spacing, radius, typography) are defined in:

```text
app/globals.css
design-system.md
```

### Project File Map

| Path | Role |
|------|------|
| `src/config/page-config.ts` | **Owner config** — profile, links, social links, content copy, theme, meta |
| `src/types/config.ts` | TypeScript interfaces (`SiteConfig`, `Profile`, `LinkItem`, `Theme`, `PageContent`, `Meta`) |
| `app/dashboard/page.tsx` | Dashboard route; wraps content in `ProtectedRoute` |
| `app/globals.css` | Design-system tokens and dashboard utility classes |
| `src/components/ProfileCard.tsx` | Profile card renderer |
| `src/components/LinkButton.tsx` | Single link button |
| `src/components/LinkList.tsx` | Link button grid |
| `src/components/SocialIcons.tsx` | Social icon row |
| `src/components/ProtectedRoute.tsx` | Auth guard for `/dashboard` |
| `src/hooks/useAuth.ts` | Auth hook used by the dashboard logout action |
| `src/contexts/AuthContext.tsx` | Auth provider mounted in `app/layout.tsx` |
| `app/layout.tsx` | Root layout and global styles import |
| `app/login/page.tsx` | Login route |
| `design-system.md` | Canonical color, typography, spacing, and radius reference |

## Validation Scenarios

1. Verify the owner profile card displays the photo, name, handle, and short bio.
2. Verify the link list renders clearly labeled buttons with icons.
3. Tap a link and confirm it opens in a new browser tab.
4. Resize the browser to `320px` width and verify the page remains readable, tappable, and without horizontal scrolling.
5. Confirm the project builds successfully:

```bash
npm run build
```

6. Sign in and open `/dashboard` — confirm `ProtectedRoute` renders the config-driven page when a token exists, and redirects to `/login` when it does not.

## Customize Page Content

Edit **`src/config/page-config.ts`** only. Do not change React components for content updates.

Update:

- `profile`: `name`, `handle`, `role`, `bio`, `imageUrl`, `imageAlt`
- `links[]`: `title`, `url`, `icon` (Lucide import at top of file), `description`
- `socialLinks[]`: same shape as `links[]`
- `content`: `dashboardHeading`, `dashboardDescription`, `quickLinksHeading`, `quickLinksDescription`, `linkOpenLabel`
- `theme`: `background`, `surface`, `text`, `accent`, `accentForeground`, `customizationEnabled`
- `meta`: `title`, `description`, `locale`, `author`

Then refresh the page or rerun the production build.

## Build for Production

Run the production build:

```bash
npm run build
```

Or use the deploy alias (same build step used before publishing):

```bash
npm run deploy
```

On success, Next.js writes optimized output to `.next/`. Use that artifact with a Next.js-compatible host.

## Deploy

The project ships with a single deploy entry point:

```bash
npm run deploy
```

This runs `npm run build` and prepares the app for static or managed hosting. Choose one target below.

### Vercel (recommended for Next.js)

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Use these defaults:
   - **Build command**: `npm run deploy` (or `npm run build`)
   - **Output directory**: leave empty (Vercel detects Next.js automatically)
   - **Install command**: `npm install`
4. Deploy. Vercel serves the dashboard at `/dashboard` with server rendering support.

### Netlify

1. Push the repository to a Git provider.
2. Create a site at [app.netlify.com](https://app.netlify.com).
3. Configure:
   - **Build command**: `npm run deploy`
   - **Publish directory**: `.next`
   - Add the official [Netlify Next.js plugin](https://docs.netlify.com/frameworks/next-js/overview/) (`@netlify/plugin-nextjs`) in `netlify.toml` or the Netlify UI.
4. Deploy from the connected branch.

Example `netlify.toml`:

```toml
[build]
  command = "npm run deploy"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### GitHub Pages

GitHub Pages serves static files only. For this Next.js app, prefer Vercel or Netlify. If you must use GitHub Pages:

1. Enable static export in `next.config.ts` (`output: "export"`) — note this may limit server features such as dynamic routes.
2. Run:

```bash
npm run deploy
```

3. Publish the generated `out/` folder with [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages) or upload it manually in repository **Settings → Pages**.

> **Tip**: For auth-protected routes like `/dashboard`, managed Next.js hosts (Vercel/Netlify) are simpler than pure static export.

## Verify Deployment Readiness

After `npm run deploy` completes without errors:

- `.next/` exists and contains the production bundle
- `/dashboard` renders the config-driven profile, links, and theme inside `ProtectedRoute`
- Owner changes in `src/config/page-config.ts` appear after rebuild
