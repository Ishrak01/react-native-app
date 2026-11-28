import type { TranslationKey } from '@/i18n';
import type { PaymentMethodId } from '@/types/order';

export const PAYMENT_NAME_KEY: Record<PaymentMethodId, TranslationKey> = {
  sslcommerz: 'payment.sslcommerz',
  paypal: 'payment.paypal',
  stripe: 'payment.stripe',
  whatsapp: 'payment.whatsapp',
};

export const PAYMENT_DESCRIPTION_KEY: Record<PaymentMethodId, TranslationKey> = {
  sslcommerz: 'payment.sslcommerzDesc',
  paypal: 'payment.paypalDesc',
  stripe: 'payment.stripeDesc',
  whatsapp: 'payment.whatsappDesc',
};
