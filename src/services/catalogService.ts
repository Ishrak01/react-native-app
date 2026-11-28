import { demoProducts } from '@/data/products';
import { delay } from '@/lib/delay';
import type { Product } from '@/types/product';

export const catalogService = {
  async getProducts(): Promise<Product[]> {
    await delay(280);
    return demoProducts;
  },

  async getProductById(id: string): Promise<Product | null> {
    await delay(160);
    return demoProducts.find((product) => product.id === id) ?? null;
  },
};
