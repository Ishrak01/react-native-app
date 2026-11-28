import type { PaymentMethod } from '@/types/order';

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'sslcommerz',
    name: 'SSLCommerz',
    description: 'bKash, Nagad, local cards and bank',
    icon: 'shield-checkmark',
    countries: ['BD'],
    tag: 'Bangladesh',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    description: 'PayPal balance or a linked card',
    icon: 'logo-paypal',
    countries: ['US', 'GB', 'DE', 'FR', 'AE', 'SA'],
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Visa, Mastercard, Amex and Apple Pay',
    icon: 'card',
    countries: ['US', 'GB', 'DE', 'FR', 'AE', 'SA'],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp checkout',
    description: 'Confirm and pay directly with our team',
    icon: 'logo-whatsapp',
    countries: ['BD', 'US', 'GB', 'DE', 'FR', 'AE', 'SA'],
    tag: 'Direct',
  },
];
