import type { TranslationKey } from '@/i18n';
import type { BadgeTone } from '@/types/ui';
import type { OrderStatus, PaymentStatus, TimelineKey } from '@/types/order';

export const ORDER_STATUS_KEY: Record<OrderStatus, TranslationKey> = {
  pending: 'orders.statusPending',
  confirmed: 'orders.statusConfirmed',
  processing: 'orders.statusProcessing',
  shipped: 'orders.statusShipped',
  delivered: 'orders.statusDelivered',
  cancelled: 'orders.statusCancelled',
};

export const ORDER_STATUS_TONE: Record<OrderStatus, BadgeTone> = {
  pending: 'amber',
  confirmed: 'blue',
  processing: 'blue',
  shipped: 'blue',
  delivered: 'green',
  cancelled: 'red',
};

export const PAYMENT_STATUS_KEY: Record<PaymentStatus, TranslationKey> = {
  paid: 'orders.paid',
  pending: 'orders.paymentPending',
  unpaid: 'orders.paymentUnpaid',
  refunded: 'orders.paymentRefunded',
};

export const PAYMENT_STATUS_TONE: Record<PaymentStatus, BadgeTone> = {
  paid: 'green',
  pending: 'amber',
  unpaid: 'neutral',
  refunded: 'blue',
};

export const TIMELINE_LABEL_KEY: Record<TimelineKey, TranslationKey> = {
  placed: 'timeline.placed',
  confirmed: 'timeline.confirmed',
  packed: 'timeline.packed',
  shipped: 'timeline.shipped',
  delivered: 'timeline.delivered',
};

export const TIMELINE_DESCRIPTION_KEY: Record<TimelineKey, TranslationKey> = {
  placed: 'timeline.placedDesc',
  confirmed: 'timeline.confirmedDesc',
  packed: 'timeline.packedDesc',
  shipped: 'timeline.shippedDesc',
  delivered: 'timeline.deliveredDesc',
};
