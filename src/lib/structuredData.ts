// Docusaurus builds structured-data URLs by joining `siteConfig.url` and the
// raw permalink, without applying `trailingSlash`, so JSON-LD pointed at
// slashless URLs that redirect to the canonical ones. This adds the slash to
// every page URL on this site inside a structured-data object. URLs whose last
// path segment has a file extension (images, downloads) and URLs on other
// sites are left alone. The build fails if any slip through
// (src/plugins/structured-data-check.mjs).

function withTrailingSlash(value: string, siteUrl: string): string {
  if (!value.startsWith(`${siteUrl}/`) && value !== siteUrl) return value;
  const url = new URL(value);
  const lastSegment = url.pathname.split('/').pop() ?? '';
  if (!url.pathname.endsWith('/') && !lastSegment.includes('.')) {
    url.pathname = `${url.pathname}/`;
  }
  return url.toString();
}

export function applyTrailingSlashToStructuredData<T>(
  data: T,
  siteUrl: string,
  trailingSlash: boolean | undefined,
): T {
  if (trailingSlash !== true) return data;
  const visit = (value: unknown): unknown => {
    if (typeof value === 'string') return withTrailingSlash(value, siteUrl);
    if (Array.isArray(value)) return value.map(visit);
    if (value !== null && typeof value === 'object') {
      return Object.fromEntries(
        Object.entries(value).map(([key, entry]) => [key, visit(entry)]),
      );
    }
    return value;
  };
  return visit(data) as T;
}
