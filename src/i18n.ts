import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const locales = ['en', 'pt-PT', 'pt-BR', 'es', 'fr', 'de'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  'en': 'English',
  'pt-PT': 'Português (PT)',
  'pt-BR': 'Português (BR)',
  'es': 'Español',
  'fr': 'Français',
  'de': 'Deutsch',
};

export const localeFlags: Record<Locale, string> = {
  'en': '🇬🇧',
  'pt-PT': '🇵🇹',
  'pt-BR': '🇧🇷',
  'es': '🇪🇸',
  'fr': '🇫🇷',
  'de': '🇩🇪',
};

export default getRequestConfig(async ({ locale }) => {
  if (!locales.includes(locale as Locale)) notFound();

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
