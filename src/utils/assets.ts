/**
 * Resolves a local asset path against Vite's BASE_URL and sub-route depth
 * (`/nha-trai/` or `/nha-gai/`) so assets load reliably on both root and
 * sub-route pages on GitHub Pages and local dev/preview.
 */
export function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const cleanPath = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || '/';

  if (
    base.startsWith('.') &&
    typeof window !== 'undefined' &&
    /\/(nha-gai|nha-trai)\/$/.test(window.location.pathname)
  ) {
    return `../${cleanPath}`;
  }

  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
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
