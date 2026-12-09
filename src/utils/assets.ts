/**
 * Resolves a local asset path against Vite's BASE_URL so deployments on
 * GitHub Pages subpaths (e.g. /repo-name/) and root domains both work.
 */
export function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

/**
 * Strips leading `[PENDING]` markers for clean visual display where desired,
 * or keeps data intact while allowing UI badges to highlight pending items.
 */
export function isPendingValue(value: string | undefined): boolean {
  return Boolean(value && value.includes('[PENDING]'));
}

export function cleanPendingLabel(value: string): string {
  return value.replace(/^\[PENDING\]\s*/i, '').trim();
}
