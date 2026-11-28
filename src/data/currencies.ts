import type { Currency, CurrencyCode } from '@/types/localization';

export const currencies: Currency[] = [
  { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', decimals: 0 },
  { code: 'USD', name: 'US Dollar', symbol: '$', decimals: 2 },
  { code: 'EUR', name: 'Euro', symbol: '€', decimals: 2 },
  { code: 'GBP', name: 'British Pound', symbol: '£', decimals: 2 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'AED ', decimals: 2 },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'SAR ', decimals: 2 },
];

export const currencyMap: Record<CurrencyCode, Currency> = currencies.reduce(
  (acc, currency) => ({ ...acc, [currency.code]: currency }),
  {} as Record<CurrencyCode, Currency>,
);

export function getCurrency(code: CurrencyCode): Currency {
  return currencyMap[code] ?? currencyMap.BDT;
}
