export type CurrencyCode = 'BDT' | 'USD' | 'EUR' | 'GBP' | 'AED' | 'SAR';
export type CountryCode = 'BD' | 'US' | 'GB' | 'DE' | 'FR' | 'AE' | 'SA';
export type LanguageCode = 'en' | 'bn' | 'fr' | 'es';

export interface Currency {
  code: CurrencyCode;
  name: string;
  symbol: string;
  decimals: number;
}

export interface Country {
  code: CountryCode;
  name: string;
  currency: CurrencyCode;
  locale: string;
}

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  locale: string;
}

export type ExchangeRates = Record<CurrencyCode, number>;
