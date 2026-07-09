/**
 * i18n utility functions
 *
 * Load translation JSON at build time, generate type-safe t() function.
 * Based on Astro built-in i18n routing, no runtime dependencies.
 */

import { defaultLocale, type Locale, locales } from './index';

type TranslationDict = Record<string, string>;
type Params = Record<string, string | number>;

// Cache for loaded dictionaries
const cache = new Map<string, TranslationDict>();

async function loadDict(locale: string): Promise<TranslationDict> {
  if (cache.has(locale)) {
    return cache.get(locale)!;
  }

  try {
    // Dynamic import JSON, inlined at build time
    const mod = await import(`./locales/${locale}.json`);
    cache.set(locale, mod.default || mod);
    return mod.default || mod;
  } catch {
    // AI-translated languages may not exist, fall back to default language
    if (locale !== defaultLocale) {
      return loadDict(defaultLocale);
    }
    return {};
  }
}

/**
 * Get translation function
 * @param locale Current language code
 * @returns t(key, params?) — returns translated string
 *
 * @example
 * const t = await useTranslations('en');
 * t('readMore')  // "Read more"
 * t('pageOf', { current: '1', total: '5' })  // "Page 1 of 5"
 */
export async function useTranslations(locale: string) {
  // Ensure locale is valid
  const safeLocale: string = locales.includes(locale as Locale) ? locale : defaultLocale;
  const dict = await loadDict(safeLocale);

  return function t(key: string, params?: Params): string {
    let value = dict[key];
    if (value === undefined) {
      // Fallback: if current language lacks the key, try default language
      if (safeLocale !== defaultLocale) {
        // Trigger default language loading
        loadDict(defaultLocale).then((fallback) => {
          if (fallback[key]) {
            dict[key] = fallback[key];
          }
        });
      }
      return key; // Return the key itself as fallback
    }

    // Interpolate {{key}} placeholders
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        value = value.replaceAll(`{{${k}}}`, String(v));
      }
    }
    return value;
  };
}

/**
 * Get language switcher link mappings
 */
export function getLocaleLinks(pathname: string): Array<{ lang: Locale; url: string; name: string }> {
  const { localeNames } = require('./index');
  // Remove locale prefix from current path to get bare path
  const seg = pathname.split('/').filter(Boolean);
  const firstSeg = seg[0];
  const isCurrentLocale = locales.includes(firstSeg as Locale);
  const barePath = isCurrentLocale ? '/' + seg.slice(1).join('/') : pathname;

  return locales.map((lang) => ({
    lang,
    url: `/${lang}${barePath === '/' ? '' : barePath}`.replace(/\/$/, '') || '/',
    name: localeNames[lang],
  }));
}
