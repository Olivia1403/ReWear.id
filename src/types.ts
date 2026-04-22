export type ProductCondition = 'New with Tags' | 'Like New' | 'Good' | 'Fair';

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  role: 'buyer' | 'seller' | 'admin';
}

export interface Product {
  id: string;
  sellerId: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  size: string;
  condition: ProductCondition;
  isCurated: boolean;
  createdAt: number;
}

export interface Order {
  id: string;
  buyerId: string;
  items: { productId: string; price: number }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: number;
}
