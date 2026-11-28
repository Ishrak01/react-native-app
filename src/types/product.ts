import type { IconName } from '@/types/icons';

export type CategoryId =
  | 'audio'
  | 'wearables'
  | 'smart-home'
  | 'computing'
  | 'mobile'
  | 'cameras';

export interface Category {
  id: CategoryId;
  name: string;
  icon: IconName;
}

export interface Supplier {
  name: string;
  country: string;
  verified: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  categoryId: CategoryId;
  priceBdt: number;
  compareAtPriceBdt?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  supplier: Supplier;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  badges: string[];
  aiNormalized: boolean;
  isTrending: boolean;
  isFeatured: boolean;
  shippingDays: string;
  createdAt: string;
  tags: string[];
}
