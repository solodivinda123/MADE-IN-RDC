/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  vendorId: string;
  vendorName: string;
  stock: number;
  isDayDeal?: boolean;
  features?: string[];
  weight?: string;
  tags?: string[];
}

export interface CategoryPrompts {
  main: string;
  banner: string;
  categoryCover: string;
  promo: string;
}

export interface Category {
  id: string;
  name: string;
  displayName: string;
  icon: string; // Lucide icon name string
  subcategories: string[];
  description: string;
  image: string;
  prompts: CategoryPrompts;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Vendor {
  id: string;
  name: string;
  logo: string;
  description: string;
  sales: number;
  rating: number;
  joinedDate: string;
  productsCount: number;
  revenue: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  shippingAddress: {
    fullName: string;
    phone: string;
    city: string;
    address: string;
    email: string;
  };
  paymentMethod: 'mpesa' | 'airtel' | 'orange' | 'card';
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
}
