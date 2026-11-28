import { en, type TranslationKey } from '@/i18n/en';
import { bn } from '@/i18n/bn';
import { fr } from '@/i18n/fr';
import { es } from '@/i18n/es';
import type { LanguageCode } from '@/types/localization';

export type { TranslationKey };

export const dictionaries: Record<LanguageCode, Partial<Record<TranslationKey, string>>> = {
  en,
  bn,
  fr,
  es,
};

export function translate(
  language: LanguageCode,
  key: TranslationKey,
  vars?: Record<string, string | number>,
): string {
  const value = dictionaries[language][key] ?? en[key];
  if (!vars) {
    return value;
  }

  return Object.entries(vars).reduce(
    (text, [name, replacement]) => text.split(`{${name}}`).join(String(replacement)),
    value,
  );
}
