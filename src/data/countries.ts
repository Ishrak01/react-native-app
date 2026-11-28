import type { Country, CountryCode } from '@/types/localization';

export const countries: Country[] = [
  { code: 'BD', name: 'Bangladesh', currency: 'BDT', locale: 'bn-BD' },
  { code: 'US', name: 'United States', currency: 'USD', locale: 'en-US' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', locale: 'en-GB' },
  { code: 'DE', name: 'Germany', currency: 'EUR', locale: 'de-DE' },
  { code: 'FR', name: 'France', currency: 'EUR', locale: 'fr-FR' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED', locale: 'en-AE' },
  { code: 'SA', name: 'Saudi Arabia', currency: 'SAR', locale: 'en-SA' },
];

export const countryMap: Record<CountryCode, Country> = countries.reduce(
  (acc, country) => ({ ...acc, [country.code]: country }),
  {} as Record<CountryCode, Country>,
);

export function getCountry(code: CountryCode): Country {
  return countryMap[code] ?? countryMap.BD;
}
