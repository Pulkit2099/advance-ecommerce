import { Role, OrderStatus, PaymentStatus, PaymentMethod } from "@prisma/client";

export interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  role: Role;
  phone: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string | null;
  position: number;
}

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  price: number;
  salePrice: number | null;
  stock: number;
  options: Record<string, string>;
  isActive: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  salePrice: number | null;
  sku: string | null;
  weight: number | null;
  isActive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  rating: number;
  numReviews: number;
  soldCount: number;
  categoryId: string;
  brandId: string | null;
  createdAt: Date;
  updatedAt: Date;
  category?: Category;
  brand?: Brand;
  images: ProductImage[];
  variants: ProductVariant[];
  inventory?: Inventory;
  tags?: ProductTag[];
}

export interface ProductTag {
  id: string;
  tag: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  parentId: string | null;
  children?: Category[];
  _count?: { products: number };
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  _count?: { products: number };
}

export interface Inventory {
  id: string;
  quantity: number;
  reservedQuantity: number;
  lowStockThreshold: number;
  trackInventory: boolean;
}

export interface Address {
  id: string;
  userId: string;
  name: string;
  phone: string | null;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface CartItemData {
  id: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  product: Product;
  variant?: ProductVariant;
}

export interface Cart {
  id: string;
  items: CartItemData[];
  couponId: string | null;
  coupon?: Coupon;
}

export interface Coupon {
  id: string;
  code: string;
  description: string | null;
  discount: number;
  isPercent: boolean;
  minPurchase: number | null;
  maxDiscount: number | null;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod | null;
  subtotal: number;
  shippingCost: number;
  tax: number;
  discount: number;
  total: number;
  shippingName: string;
  shippingPhone: string | null;
  shippingStreet: string;
  shippingCity: string;
  shippingState: string;
  shippingZip: string;
  shippingCountry: string;
  trackingNumber: string | null;
  notes: string | null;
  shippedAt: Date | null;
  deliveredAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  items?: OrderItem[];
  user?: User;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string | null;
  name: string;
  price: number;
  quantity: number;
  total: number;
  product?: Product;
}

export interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  title: string | null;
  comment: string | null;
  images: string[];
  isApproved: boolean;
  createdAt: Date;
  user?: User;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  image: string;
  link: string | null;
  position: number;
  isActive: boolean;
  startDate: Date | null;
  endDate: Date | null;
}

export interface Newsletter {
  id: string;
  email: string;
  name: string | null;
  isActive: boolean;
}

export interface Payment {
  id: string;
  orderId: string;
  stripePaymentId: string | null;
  amount: number;
  currency: string;
  status: PaymentStatus;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type SortOption = "newest" | "price_asc" | "price_desc" | "rating" | "popular";
