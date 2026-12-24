import { LOCALES, SITE_URL, t, type L10n, type Locale } from '../content';
import { HOME_PATHS, type LocalizedPath } from './paths';

export interface RenderContext {
  locale: Locale;
  otherLocale: Locale;
  /** Path of the current page in every locale (drives canonical, hreflang and the language switch). */
  paths: LocalizedPath;
  isHome: boolean;
  /** Translate a localized value (or pass a plain string through). */
  t: (value: L10n | string) => string;
  /** Path of a locale's home page. */
  pathFor: (locale: Locale) => string;
  /** Absolute URL of the current page in a locale. */
  urlFor: (locale: Locale) => string;
  /** Link to a home section: in-page on the home, full path elsewhere. */
  anchor: (id: string) => string;
}

export const absolute = (path: string): string => `${SITE_URL}${path}`;

/** `hasContact`: most inner pages end with the contact form, so its anchor stays in the page. */
export function createContext(locale: Locale, paths: LocalizedPath, hasContact = true): RenderContext {
  const isHome = paths === HOME_PATHS;
  return {
    locale,
    otherLocale: LOCALES.find((l) => l !== locale)!,
    paths,
    isHome,
    t: (value) => t(value, locale),
    pathFor: (target) => HOME_PATHS[target],
    urlFor: (target) => absolute(paths[target]),
    anchor: (id) => (isHome || (hasContact && id === 'contact') ? `#${id}` : `${HOME_PATHS[locale]}#${id}`),
  };
}
