/**
 * i18n language configuration
 *
 * curatedLocales: Languages manually maintained in the git repository (source language + manually reviewed)
 * Other languages are auto-translated by ai-i18n-tools during CI build, not committed to git
 */
export const defaultLocale = 'zh';

// All supported languages
export const locales = [
  'zh',
  'en',
  'ja',
  'ko',
  'fr',
  'de',
  'es',
  'pt',
  'ru',
  'ar',
  'hi',
  'th',
  'vi',
  'id',
  'tr',
  'it',
  'nl',
  'pl',
  'uk',
  'sv',
] as const;

export type Locale = (typeof locales)[number];

// Languages manually maintained in the git repository
export const curatedLocales: Locale[] = ['zh', 'en', 'ja'];

// AI auto-translated languages = all - curated
export const aiLocales: Locale[] = locales.filter((l) => !curatedLocales.includes(l));

// BCP47 language tag mapping (for HTML lang attribute and hreflang tags)
export const localeLabels: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en',
  ja: 'ja',
  ko: 'ko',
  fr: 'fr',
  de: 'de',
  es: 'es',
  pt: 'pt',
  ru: 'ru',
  ar: 'ar',
  hi: 'hi',
  th: 'th',
  vi: 'vi',
  id: 'id',
  tr: 'tr',
  it: 'it',
  nl: 'nl',
  pl: 'pl',
  uk: 'uk',
  sv: 'sv',
};

// Localized language names
export const localeNames: Record<Locale, string> = {
  zh: '中文',
  en: 'English',
  ja: '日本語',
  ko: '한국어',
  fr: 'Français',
  de: 'Deutsch',
  es: 'Español',
  pt: 'Português',
  ru: 'Русский',
  ar: 'العربية',
  hi: 'हिन्दी',
  th: 'ไทย',
  vi: 'Tiếng Việt',
  id: 'Bahasa Indonesia',
  tr: 'Türkçe',
  it: 'Italiano',
  nl: 'Nederlands',
  pl: 'Polski',
  uk: 'Українська',
  sv: 'Svenska',
};

// RTL languages
export const rtlLocales: Locale[] = ['ar'];

export function isRtl(locale: string): boolean {
  return rtlLocales.includes(locale as Locale);
}

// Extract locale from URL path
export function getLocaleFromPath(pathname: string): Locale {
  const seg = pathname.split('/').filter(Boolean)[0];
  if (seg && locales.includes(seg as Locale)) {
    return seg as Locale;
  }
  return defaultLocale;
}

// Generate getStaticPaths params (all languages)
export function getStaticPathsLocales() {
  return locales.map((lang) => ({
    params: { lang },
  }));
}
