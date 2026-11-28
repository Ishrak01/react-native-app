import type { ReactNode } from 'react';
import { LocalizationProvider } from '@/providers/LocalizationProvider';
import { CatalogProvider } from '@/providers/CatalogProvider';
import { CartProvider } from '@/providers/CartProvider';
import { OrdersProvider } from '@/providers/OrdersProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LocalizationProvider>
      <CatalogProvider>
        <CartProvider>
          <OrdersProvider>{children}</OrdersProvider>
        </CartProvider>
      </CatalogProvider>
    </LocalizationProvider>
  );
}
