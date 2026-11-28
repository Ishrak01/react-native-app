import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { currencyMap } from '@/data/currencies';
import { countryMap, getCountry } from '@/data/countries';
import { exchangeRates, exchangeRatesUpdatedAt } from '@/data/exchangeRates';
import { getLanguage, languageMap } from '@/data/languages';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { formatMoney } from '@/lib/format';
import { readJson, writeJson } from '@/lib/storage';
import { translate, type TranslationKey } from '@/i18n';
import type {
  Country,
  CountryCode,
  Currency,
  CurrencyCode,
  ExchangeRates,
  Language,
  LanguageCode,
} from '@/types/localization';

interface StoredLocalization {
  country?: CountryCode;
  currency?: CurrencyCode;
  language?: LanguageCode;
}

interface LocalizationContextValue {
  country: Country;
  currency: Currency;
  language: Language;
  rate: number;
  rates: ExchangeRates;
  ratesUpdatedAt: string;
  hydrated: boolean;
  setCountry: (code: CountryCode) => void;
  setCurrency: (code: CurrencyCode) => void;
  setLanguage: (code: LanguageCode) => void;
  convert: (amountBdt: number) => number;
  formatPrice: (amountBdt: number) => string;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const LocalizationContext = createContext<LocalizationContextValue | null>(null);

export function LocalizationProvider({ children }: { children: ReactNode }) {
  const [countryCode, setCountryCode] = useState<CountryCode>('BD');
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>('BDT');
  const [languageCode, setLanguageCode] = useState<LanguageCode>('en');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    readJson<StoredLocalization>(STORAGE_KEYS.localization).then((stored) => {
      if (!active) {
        return;
      }

      if (stored?.country && countryMap[stored.country]) {
        setCountryCode(stored.country);
      }
      if (stored?.currency && currencyMap[stored.currency]) {
        setCurrencyCode(stored.currency);
      }
      if (stored?.language && languageMap[stored.language]) {
        setLanguageCode(stored.language);
      }
      setHydrated(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    writeJson(STORAGE_KEYS.localization, {
      country: countryCode,
      currency: currencyCode,
      language: languageCode,
    });
  }, [countryCode, currencyCode, languageCode, hydrated]);

  const country = getCountry(countryCode);
  const currency = currencyMap[currencyCode];
  const language = getLanguage(languageCode);
  const rate = exchangeRates[currencyCode];

  const setCountry = useCallback((code: CountryCode) => {
    setCountryCode(code);
    setCurrencyCode(getCountry(code).currency);
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyCode(code);
  }, []);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageCode(code);
  }, []);

  const convert = useCallback(
    (amountBdt: number) => amountBdt * exchangeRates[currencyCode],
    [currencyCode],
  );

  const formatPrice = useCallback(
    (amountBdt: number) => formatMoney(amountBdt * exchangeRates[currencyCode], currencyCode),
    [currencyCode],
  );

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) =>
      translate(languageCode, key, vars),
    [languageCode],
  );

  const value = useMemo<LocalizationContextValue>(
    () => ({
      country,
      currency,
      language,
      rate,
      rates: exchangeRates,
      ratesUpdatedAt: exchangeRatesUpdatedAt,
      hydrated,
      setCountry,
      setCurrency,
      setLanguage,
      convert,
      formatPrice,
      t,
    }),
    [
      country,
      currency,
      language,
      rate,
      hydrated,
      setCountry,
      setCurrency,
      setLanguage,
      convert,
      formatPrice,
      t,
    ],
  );

  return (
    <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>
  );
}

export function useLocalizationContext(): LocalizationContextValue {
  const context = useContext(LocalizationContext);

  if (!context) {
    throw new Error('useLocalization must be used inside LocalizationProvider');
  }

  return context;
}
