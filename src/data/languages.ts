import type { Language, LanguageCode } from '@/types/localization';

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', locale: 'en-US' },
  { code: 'bn', name: 'Bangla', nativeName: 'বাংলা', locale: 'bn-BD' },
  { code: 'fr', name: 'French', nativeName: 'Français', locale: 'fr-FR' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', locale: 'es-ES' },
];

export const languageMap: Record<LanguageCode, Language> = languages.reduce(
  (acc, language) => ({ ...acc, [language.code]: language }),
  {} as Record<LanguageCode, Language>,
);

export function getLanguage(code: LanguageCode): Language {
  return languageMap[code] ?? languageMap.en;
}
