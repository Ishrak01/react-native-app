import { APP_CONFIG } from '@/constants/config';

export function getShippingBdt(subtotalBdt: number): number {
  if (subtotalBdt <= 0) {
    return 0;
  }

  return subtotalBdt >= APP_CONFIG.freeShippingThresholdBdt
    ? 0
    : APP_CONFIG.shippingFeeBdt;
}

export function getOrderTotals(subtotalBdt: number) {
  const shippingBdt = getShippingBdt(subtotalBdt);
  return {
    subtotalBdt,
    shippingBdt,
    totalBdt: subtotalBdt + shippingBdt,
  };
}
