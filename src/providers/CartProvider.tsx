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
import { useCatalogContext } from '@/providers/CatalogProvider';
import { readJson, writeJson } from '@/lib/storage';
import type { CartItem, CartLine } from '@/types/cart';

interface CartContextValue {
  lines: CartLine[];
  items: CartItem[];
  itemCount: number;
  subtotalBdt: number;
  hydrated: boolean;
  addItem: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  quantityOf: (productId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const line = value as CartLine;
  return typeof line.productId === 'string' && typeof line.quantity === 'number';
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { getProduct } = useCatalogContext();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    readJson<CartLine[]>(STORAGE_KEYS.cart).then((stored) => {
      if (!active) {
        return;
      }

      if (Array.isArray(stored)) {
        setLines(stored.filter(isCartLine));
      }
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

    writeJson(STORAGE_KEYS.cart, lines);
  }, [lines, hydrated]);

  const addItem = useCallback(
    (productId: string, quantity = 1) => {
      const product = getProduct(productId);
      if (!product || product.stock <= 0) {
        return;
      }

      setLines((previous) => {
        const existing = previous.find((line) => line.productId === productId);
        if (!existing) {
          return [
            ...previous,
            { productId, quantity: Math.min(quantity, product.stock) },
          ];
        }

        return previous.map((line) =>
          line.productId === productId
            ? {
                ...line,
                quantity: Math.min(line.quantity + quantity, product.stock),
              }
            : line,
        );
      });
    },
    [getProduct],
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      const product = getProduct(productId);

      setLines((previous) => {
        if (quantity <= 0) {
          return previous.filter((line) => line.productId !== productId);
        }

        return previous.map((line) =>
          line.productId === productId
            ? {
                ...line,
                quantity: Math.min(quantity, product?.stock ?? quantity),
              }
            : line,
        );
      });
    },
    [getProduct],
  );

  const removeItem = useCallback((productId: string) => {
    setLines((previous) => previous.filter((line) => line.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
  }, []);

  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((line) => {
        const product = getProduct(line.productId);
        return product ? [{ product, quantity: line.quantity }] : [];
      }),
    [lines, getProduct],
  );

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const subtotalBdt = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.product.priceBdt * item.quantity,
        0,
      ),
    [items],
  );

  const quantityOf = useCallback(
    (productId: string) =>
      lines.find((line) => line.productId === productId)?.quantity ?? 0,
    [lines],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      items,
      itemCount,
      subtotalBdt,
      hydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      quantityOf,
    }),
    [
      lines,
      items,
      itemCount,
      subtotalBdt,
      hydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      quantityOf,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}
