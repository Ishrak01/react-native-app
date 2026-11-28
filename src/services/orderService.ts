import { delay } from '@/lib/delay';
import type { Order } from '@/types/order';

export const orderService = {
  async createOrder(order: Order): Promise<Order> {
    await delay(420);
    return order;
  },
};
