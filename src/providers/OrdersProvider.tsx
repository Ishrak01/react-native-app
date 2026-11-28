import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { STORAGE_KEYS } from '@/constants/storageKeys';
import { demoOrders } from '@/data/demoOrders';
import { createOrderId } from '@/lib/id';
import { readJson, writeJson } from '@/lib/storage';
import { orderService } from '@/services/orderService';
import type {
  CreateOrderInput,
  Order,
  OrderTimelineStep,
  PaymentStatus,
} from '@/types/order';

interface OrdersContextValue {
  orders: Order[];
  hydrated: boolean;
  createOrder: (input: CreateOrderInput) => Promise<Order>;
  getOrder: (id: string) => Order | undefined;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

function buildTimeline(paymentStatus: PaymentStatus): OrderTimelineStep[] {
  const now = new Date().toISOString();
  const paid = paymentStatus === 'paid';

  return [
    { key: 'placed', date: now, done: true },
    { key: 'confirmed', date: paid ? now : undefined, done: paid },
    { key: 'packed', done: false },
    { key: 'shipped', done: false },
    { key: 'delivered', done: false },
  ];
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    readJson<Order[]>(STORAGE_KEYS.orders).then((stored) => {
      if (!active) {
        return;
      }

      setOrders(Array.isArray(stored) ? stored : demoOrders);
      setHydrated(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    writeJson(STORAGE_KEYS.orders, orders);
  }, [orders, hydrated]);

  const createOrder = useCallback(async (input: CreateOrderInput) => {
    const order: Order = {
      ...input,
      id: createOrderId(),
      createdAt: new Date().toISOString(),
      timeline: buildTimeline(input.paymentStatus),
    };

    const savedOrder = await orderService.createOrder(order);
    setOrders((previous) => [savedOrder, ...previous]);
    return savedOrder;
  }, []);

  const getOrder = useCallback(
    (id: string) => orders.find((order) => order.id === id),
    [orders],
  );

  const value = useMemo<OrdersContextValue>(
    () => ({ orders, hydrated, createOrder, getOrder }),
    [orders, hydrated, createOrder, getOrder],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrdersContext(): OrdersContextValue {
  const context = useContext(OrdersContext);

  if (!context) {
    throw new Error('useOrders must be used inside OrdersProvider');
  }

  return context;
}
