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
