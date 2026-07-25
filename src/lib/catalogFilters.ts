import type { AppTile } from '../types/catalog';

export function getUniqueTags(apps: AppTile[]): string[] {
  return [...new Set(apps.flatMap((app) => app.tags))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function filterApps(
  apps: AppTile[],
  query: string,
  selectedTag: string | null,
): AppTile[] {
  const normalizedQuery = query.trim().toLowerCase();

  return apps.filter((app) => {
    const matchesTag =
      selectedTag === null || app.tags.includes(selectedTag);

    if (!matchesTag) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [app.title, app.description, ...app.tags]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
