# Product Specification: Personal App Hub Dashboard

## System Architecture & Tech Stack
- **Framework:** React + Vite (SPA, TypeScript)
- **Styling:** Tailwind CSS + Lucide React (Icons)
- **Storage:** In-browser `localStorage` (for user settings & app interaction logs)
- **Routing Strategy:** Native browser navigation between sub-paths (`/`, `/app-name`)
- **Core Philosophy:** Zero backend dependencies for MVP, fully client-side catalog driven by a static config manifest.

---

## 📋 Data Manifest Schema Reference

```typescript
export interface AppTile {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name or image path
  pathOrUrl: string; // e.g. "/mail-cleaner" or "https://external-site.com"
  githubUrl?: string; // Open-source repo link
  tags: string[];
  requiresAuth: boolean; // If true, tile shows locked state
  isExternal?: boolean; // True if bookmark to outside domain
}

export interface CatalogManifest {
  siteTitle: string;
  siteDescription: string;
  apps: AppTile[];
}
```

---

## 🚀 Agile Implementation Milestones

### Milestone 1: Project Scaffolding & Manifest Types
- **Objective:** Clean Vite + React + Tailwind setup with typed data models for the catalog.
- **Deliverables:**
  - Project initialized with Tailwind CSS configured.
  - TypeScript interfaces for `AppTile` and `CatalogManifest`.
  - Static JSON/TS manifest file seeded with sample apps (including GitHub URLs, tags, public/gated flags).
- **Human Verification Checkpoint:** Verify project runs on `localhost:5173` with zero build errors and manifest types exported.

### Milestone 2: App Tile & Grid Component System
- **Objective:** Visual display of utility tiles in a responsive Okta-style grid.
- **Deliverables:**
  - `AppCard` component displaying icon, title, description, tags, GitHub link, and launch status.
  - Visual indicators for gated apps (`requiresAuth: true`) showing a locked badge + disabled click behavior.
  - Responsive CSS grid supporting desktop, tablet, and mobile views.
- **Human Verification Checkpoint:** Review grid layout, verify locked tiles cannot be navigated to, and check that open-source GitHub links open in a new tab.

### Milestone 3: Real-Time Search, Filtering & Tagging
- **Objective:** Filter utility apps by keyword or tag.
- **Deliverables:**
  - Universal search bar filtering by app title, description, or tag.
  - Filter pills/chips generated dynamically from all unique tags present in the manifest.
  - Empty state UI when no search results match.
- **Human Verification Checkpoint:** Type keywords and click tags to verify real-time filtering behavior and clear-filter actions.

### Milestone 4: Navigation Architecture & Path Routing
- **Objective:** Safe external and sub-path navigation handler.
- **Deliverables:**
  - Helper utility to distinguish between relative sub-path apps (`/mail-cleaner`) and external URL bookmarks (`https://...`).
  - Clean link rendering using standard anchor tags to support full-page navigation out of the dashboard.
  - Unit tests for URL/path resolution logic.
- **Human Verification Checkpoint:** Click tile links to verify correct target URLs/sub-paths are generated without React Router trapping internal routing.

### Milestone 5: Deployment Documentation & Edge Routing Guide
- **Objective:** Configuration documentation for sub-path routing (Cloudflare/Vercel/Nginx).
- **Deliverables:**
  - `README.md` guide detailing how to add new apps to `manifest.json`.
  - Sample rewrite/redirect configurations for hosting sub-path apps alongside the hub.
- **Human Verification Checkpoint:** Validate the deployment guide instructions and run full production build (`npm run build`).
