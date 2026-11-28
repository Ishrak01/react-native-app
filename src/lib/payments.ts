import { paymentMethods } from '@/data/paymentMethods';
import type { CountryCode } from '@/types/localization';
import type { PaymentMethod, PaymentMethodId } from '@/types/order';

export function getPaymentMethodsForCountry(country: CountryCode): PaymentMethod[] {
  return paymentMethods.filter((method) => method.countries.includes(country));
}

export function getPaymentMethod(id: PaymentMethodId): PaymentMethod {
  return paymentMethods.find((method) => method.id === id) ?? paymentMethods[3];
}

export function isWhatsAppCheckout(id: PaymentMethodId): boolean {
  return id === 'whatsapp';
}
