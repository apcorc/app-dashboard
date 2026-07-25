export type ResolvedAppLink = {
  href: string;
  isExternal: boolean;
  target?: '_blank';
  rel?: 'noopener noreferrer';
};

export function isExternalPathOrUrl(pathOrUrl: string): boolean {
  try {
    const url = new URL(pathOrUrl);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function normalizeInternalPath(pathOrUrl: string): string {
  const trimmed = pathOrUrl.trim();
  if (!trimmed) {
    return '/';
  }
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

export function resolveAppLink(
  pathOrUrl: string,
  options?: { isExternal?: boolean },
): ResolvedAppLink {
  const isExternal =
    options?.isExternal === true || isExternalPathOrUrl(pathOrUrl);

  if (isExternal) {
    return {
      href: pathOrUrl,
      isExternal: true,
      target: '_blank',
      rel: 'noopener noreferrer',
    };
  }

  return {
    href: normalizeInternalPath(pathOrUrl),
    isExternal: false,
  };
}
