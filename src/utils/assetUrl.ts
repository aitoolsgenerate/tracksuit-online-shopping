export function assetUrl(assetPath: string): string {
  if (/^https?:\/\//i.test(assetPath) || assetPath.startsWith('data:')) {
    return assetPath;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  let cleanPath = assetPath.replace(/^\/+/, '');
  const basePrefix = normalizedBase.replace(/^\/+/, '');
  if (basePrefix && cleanPath.startsWith(basePrefix)) {
    cleanPath = cleanPath.slice(basePrefix.length);
  }
  return `${normalizedBase}${cleanPath}`;
}
