import type { Product } from '@/types/product';

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
