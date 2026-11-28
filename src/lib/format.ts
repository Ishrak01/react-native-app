import { getCurrency } from '@/data/currencies';
import type { CurrencyCode } from '@/types/localization';

export function formatMoney(amount: number, currencyCode: CurrencyCode): string {
  const currency = getCurrency(currencyCode);
  const value = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: currency.decimals,
    maximumFractionDigits: currency.decimals,
  }).format(amount);

  return `${currency.symbol}${value}`;
}

export function formatDate(isoDate: string, locale = 'en-US'): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return new Date(isoDate).toDateString();
  }
}

export function formatRate(rate: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(rate);
}
