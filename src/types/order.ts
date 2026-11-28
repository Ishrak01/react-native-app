import type { CountryCode, CurrencyCode } from '@/types/localization';
import type { IconName } from '@/types/icons';

export type PaymentMethodId = 'sslcommerz' | 'paypal' | 'stripe' | 'whatsapp';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 'paid' | 'pending' | 'unpaid' | 'refunded';

export type TimelineKey = 'placed' | 'confirmed' | 'packed' | 'shipped' | 'delivered';

export interface PaymentMethod {
  id: PaymentMethodId;
  name: string;
  description: string;
  icon: IconName;
  countries: CountryCode[];
  tag?: string;
}

export interface Address {
  fullName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  postalCode?: string;
  country: CountryCode;
  notes?: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  image: string;
  unitPriceBdt: number;
  quantity: number;
}

export interface OrderTimelineStep {
  key: TimelineKey;
  date?: string;
  done: boolean;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  subtotalBdt: number;
  shippingBdt: number;
  totalBdt: number;
  currency: CurrencyCode;
  exchangeRate: number;
  paymentMethod: PaymentMethodId;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  address: Address;
  timeline: OrderTimelineStep[];
  trackingNumber?: string;
}

export interface CreateOrderInput {
  items: OrderItem[];
  subtotalBdt: number;
  shippingBdt: number;
  totalBdt: number;
  currency: CurrencyCode;
  exchangeRate: number;
  paymentMethod: PaymentMethodId;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  address: Address;
}
