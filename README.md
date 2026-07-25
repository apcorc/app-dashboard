# App Hub

Personal app-switcher portal for launching utility apps, trackers, and bookmarks from one catalog. Built with React, Vite, TypeScript, and Tailwind CSS. Fully client-side — the catalog is driven by a static manifest.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local development server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run unit tests (navigation helpers) |

## Adding a new app to the catalog

The catalog lives in [`src/data/manifest.ts`](src/data/manifest.ts) (typed TypeScript seed; not a separate JSON file at runtime). Edit that file to register apps.

### 1. Add an `AppTile` entry

Append an object to the `apps` array:

```ts
{
  id: 'my-new-app',
  title: 'My New App',
  description: 'Short summary shown on the tile.',
  iconName: 'Sparkles', // Lucide icon name registered in AppIcon
  pathOrUrl: '/my-new-app', // internal sub-path OR full https URL
  githubUrl: 'https://github.com/you/my-new-app', // optional
  tags: ['utilities', 'productivity'],
  requiresAuth: false,
  isExternal: false, // set true for outside-domain bookmarks
}
```

### 2. Field reference

| Field | Required | Notes |
|-------|----------|-------|
| `id` | yes | Stable unique string |
| `title` | yes | Tile heading |
| `description` | yes | Short supporting copy |
| `iconName` | yes | Lucide name; must be mapped in [`src/components/AppIcon.tsx`](src/components/AppIcon.tsx) |
| `pathOrUrl` | yes | Internal path (`/my-app`) or absolute `http(s)` URL |
| `githubUrl` | no | Opens in a new tab as “Source” |
| `tags` | yes | Used by search and filter chips |
| `requiresAuth` | yes | `true` shows locked tile (not clickable) |
| `isExternal` | no | Force external-link behavior (`target="_blank"`) |

### 3. Register the icon (if new)

If `iconName` is not already in the map, import it from `lucide-react` and add it in [`src/components/AppIcon.tsx`](src/components/AppIcon.tsx).

### 4. Host the app (for internal sub-paths)

Internal tiles navigate with a normal full-page `<a href="/my-new-app">`. The hub SPA does **not** own those routes — your host must serve the real app (or proxy to it) at that path. See [Hosting sub-path apps](#hosting-sub-path-apps-alongside-the-hub).

External bookmarks use absolute URLs (and/or `isExternal: true`) and open in a new tab.

## Hosting sub-path apps alongside the hub

Deploy the Vite `dist/` output as the site root. Configure your edge so that:

1. Known app prefixes (e.g. `/mail-cleaner`) are served or proxied to those apps.
2. Remaining requests fall back to the hub SPA (`/index.html`) when needed.

Sample configs live in [`deploy/`](deploy/):

| Platform | Sample |
|----------|--------|
| Vercel | [`deploy/vercel.json`](deploy/vercel.json) |
| Cloudflare Pages | [`deploy/cloudflare/_redirects`](deploy/cloudflare/_redirects) |
| Nginx | [`deploy/nginx.conf.example`](deploy/nginx.conf.example) |

Copy the sample that matches your host, replace example app paths/origins with yours, and place the file where your platform expects it (see comments inside each file).

### Suggested layout

```text
/                     → App Hub (this project’s dist/)
/mail-cleaner/        → separate app build or upstream
/lego-set-tracker/    → separate app build or upstream
/game-objective-tracker/ …
```

Order matters: app-specific rewrites/proxies must be evaluated **before** the SPA catch-all, or `/mail-cleaner` will incorrectly serve `index.html`.

## Project structure

```text
src/
  components/     App cards, filters, icons
  data/manifest.ts   Catalog seed
  lib/            Filtering + navigation helpers
  types/catalog.ts   AppTile / CatalogManifest types
deploy/           Edge routing samples
```

## Verification

```bash
npm test
npm run build
```
