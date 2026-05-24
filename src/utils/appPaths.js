function ensureLeadingSlash(value) {
  return value.startsWith('/') ? value : `/${value}`;
}

function ensureTrailingSlash(value) {
  return value.endsWith('/') ? value : `${value}/`;
}

function isAbsoluteAssetUrl(value) {
  return /^(?:[a-z]+:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:');
}

function isRelativeViteBase(value) {
  const normalized = String(value || '').trim().replace(/\\/g, '/');
  return normalized === '.' || normalized === './' || normalized === '/.' || normalized === '/./';
}

export function getAppBasePath() {
  const viteBase = String(import.meta.env.BASE_URL || '/').trim().replace(/\\/g, '/');

  if (viteBase && viteBase !== '/' && !isRelativeViteBase(viteBase)) {
    return ensureTrailingSlash(ensureLeadingSlash(viteBase));
  }

  if (typeof window !== 'undefined') {
    const { hostname, pathname } = window.location;
    const firstSegment = pathname.split('/').filter(Boolean)[0];


    if (hostname.endsWith('github.io') && firstSegment) {
      return `/${firstSegment}/`;
    }
  }

  return '/';
}

export function getRouterBasename() {
  const basePath = getAppBasePath();
  return basePath === '/' ? undefined : basePath.replace(/\/$/, '');
}

export function assetUrl(src) {
  if (typeof src !== 'string') return src;

  const value = src.trim();
  if (!value) return value;

  if (isAbsoluteAssetUrl(value)) {
    return value;
  }

  const normalized = value
    .replace(/^\.\//, '')
    .replace(/^\/+/, '')
    .replace(/^public\//, '');

  return `${getAppBasePath()}${normalized}`;
}
