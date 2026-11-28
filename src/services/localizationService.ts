import { exchangeRates, exchangeRatesUpdatedAt } from '@/data/exchangeRates';
import { delay } from '@/lib/delay';
import type { ExchangeRates } from '@/types/localization';

export interface ExchangeRateSnapshot {
  rates: ExchangeRates;
  updatedAt: string;
}

export const localizationService = {
  async getExchangeRates(): Promise<ExchangeRateSnapshot> {
    await delay(120);
    return { rates: exchangeRates, updatedAt: exchangeRatesUpdatedAt };
  },
};
