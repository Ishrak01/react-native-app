import { demoProducts } from '@/data/products';
import { demoAddress } from '@/data/user';
import { exchangeRates } from '@/data/exchangeRates';
import type { Order, OrderItem } from '@/types/order';

const daysAgo = (days: number) => new Date(Date.now() - days * 86400000).toISOString();

function toItem(productId: string, quantity: number): OrderItem {
  const product = demoProducts.find((item) => item.id === productId);
  if (!product) {
    throw new Error(`Unknown demo product: ${productId}`);
  }

  return {
    productId: product.id,
    title: product.title,
    image: product.images[0],
    unitPriceBdt: product.priceBdt,
    quantity,
  };
}

export const demoOrders: Order[] = [
  {
    id: 'GE-261109-4821',
    createdAt: daysAgo(12),
    items: [toItem('aurora-anc-pro', 1), toItem('echowave-speaker', 1)],
    subtotalBdt: 31400,
    shippingBdt: 0,
    totalBdt: 31400,
    currency: 'BDT',
    exchangeRate: exchangeRates.BDT,
    paymentMethod: 'sslcommerz',
    paymentStatus: 'paid',
    status: 'delivered',
    address: demoAddress,
    trackingNumber: 'SSL-BD-771204',
    timeline: [
      { key: 'placed', date: daysAgo(12), done: true },
      { key: 'confirmed', date: daysAgo(12), done: true },
      { key: 'packed', date: daysAgo(11), done: true },
      { key: 'shipped', date: daysAgo(8), done: true },
      { key: 'delivered', date: daysAgo(4), done: true },
    ],
  },
  {
    id: 'GE-261118-7390',
    createdAt: daysAgo(3),
    items: [toItem('novabook-air-14', 1), toItem('glide-x-pro-mouse', 1)],
    subtotalBdt: 94900,
    shippingBdt: 0,
    totalBdt: 94900,
    currency: 'USD',
    exchangeRate: exchangeRates.USD,
    paymentMethod: 'paypal',
    paymentStatus: 'paid',
    status: 'shipped',
    address: demoAddress,
    trackingNumber: 'GX-8842-1190',
    timeline: [
      { key: 'placed', date: daysAgo(3), done: true },
      { key: 'confirmed', date: daysAgo(3), done: true },
      { key: 'packed', date: daysAgo(2), done: true },
      { key: 'shipped', date: daysAgo(1), done: true },
      { key: 'delivered', done: false },
    ],
  },
];
