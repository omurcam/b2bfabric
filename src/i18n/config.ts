export const locales = ['tr', 'en', 'fr', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  tr: 'Türkçe',
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
};

export const rtlLocales: readonly Locale[] = ['ar'];

export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);

export function isRtlLocale(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return isRtlLocale(locale) ? 'rtl' : 'ltr';
}
