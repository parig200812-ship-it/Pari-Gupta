export type SkinType = 'All Skin Types' | 'Dry Skin' | 'Oily & Acne-Prone' | 'Sensitive Skin' | 'Combination Skin' | 'Dull & Pigmented';

export type ProductCategory = 
  | 'Handmade Soaps'
  | 'Natural Soaps'
  | 'Face & Body Care'
  | 'Soap Combos'
  | 'Best Sellers'
  | 'New Arrivals';

export interface ProductReview {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  skinType?: string;
  helpfulCount?: number;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  slug: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  category: ProductCategory;
  secondaryCategories?: ProductCategory[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  badge?: string;
  images: string[];
  description: string;
  weight: string;
  suitableFor: SkinType[];
  scentProfile: string;
  ingredients: {
    name: string;
    description: string;
    isKey?: boolean;
  }[];
  benefits: string[];
  howToUse: string[];
  craftDetails: string;
  inStock: boolean;
  stockCount: number;
  reviews: ProductReview[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedWeight?: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  minOrderValue: number;
  maxDiscount?: number;
  description: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
  type: 'Home' | 'Work' | 'Other';
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  weight?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: 'Confirmed' | 'Processing' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  deliveryFee: number;
  total: number;
  shippingAddress: Address;
  paymentMethod: 'UPI' | 'Credit/Debit Card' | 'Net Banking' | 'Cash on Delivery';
  estimatedDelivery: string;
  trackingSteps: {
    status: string;
    date: string;
    completed: boolean;
    description: string;
  }[];
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  memberSince: string;
  glowPoints: number;
  skinType?: SkinType;
  skinConcerns?: string[];
  savedAddresses: Address[];
}

export type ActivePage = 
  | 'home'
  | 'shop'
  | 'categories'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'order-success'
  | 'wishlist'
  | 'account'
  | 'about'
  | 'contact';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  subMessage?: string;
}
