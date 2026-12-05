// Dil artık adresten belirlenir: Türkçe sayfalar kökte (/about), İngilizce sayfalar /en altında (/en/about).
// Böylece arama motorları ve yapay zekâ botları iki dili ayrı adreslerde bulup indeksleyebilir.
export const LANGUAGES = ['tr', 'en'];
export const DEFAULT_LANGUAGE = 'tr';

export function localizePath(path, language) {
  if (language === DEFAULT_LANGUAGE) return path;
  return path === '/' ? `/${language}` : `/${language}${path}`;
}

// "/en/about" -> "/about", "/en" -> "/"
export function stripLanguage(pathname) {
  const match = pathname.match(/^\/en(\/.*)?$/);
  if (!match) return pathname || '/';
  return match[1] || '/';
}
