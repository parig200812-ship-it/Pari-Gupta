import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  Coupon, 
  Order, 
  UserProfile, 
  ActivePage, 
  ProductCategory, 
  SkinType, 
  ToastMessage, 
  ProductReview, 
  Address 
} from '../types';
import { INITIAL_PRODUCTS } from '../data/products';
import { AVAILABLE_COUPONS } from '../data/coupons';

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  activePage: ActivePage;
  selectedProductId: string | null;
  selectedProduct: Product | null;
  selectedCategory: ProductCategory | 'All';
  selectedSkinType: SkinType | 'All';
  searchQuery: string;
  isSearchOpen: boolean;
  isCartOpen: boolean;
  quickViewProduct: Product | null;
  appliedCoupon: Coupon | null;
  user: UserProfile;
  orders: Order[];
  latestOrder: Order | null;
  toasts: ToastMessage[];
  
  // Actions
  setActivePage: (page: ActivePage) => void;
  setSelectedProductId: (id: string | null) => void;
  setSelectedCategory: (cat: ProductCategory | 'All') => void;
  setSelectedSkinType: (type: SkinType | 'All') => void;
  setSearchQuery: (query: string) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsCartOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  
  // Cart Actions
  addToCart: (product: Product, quantity?: number, selectedWeight?: string, silent?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartDeliveryFee: number;
  cartTotal: number;
  freeDeliveryThreshold: number;
  
  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveToCartFromWishlist: (product: Product) => void;
  clearWishlist: () => void;
  
  // Coupons
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  
  // Reviews
  addReview: (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => void;
  
  // Orders & Checkout
  placeOrder: (shippingAddress: Address, paymentMethod: Order['paymentMethod']) => Promise<Order>;
  
  // Navigation helper
  navigateTo: (page: ActivePage, productId?: string, category?: ProductCategory | 'All') => void;
  
  // User Management
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  addSavedAddress: (address: Omit<Address, 'id'>) => void;
  deleteSavedAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  
  // Toast notifications
  addToast: (message: string, subMessage?: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'glowistryy_cart_v1',
  WISHLIST: 'glowistryy_wishlist_v1',
  ORDERS: 'glowistryy_orders_v1',
  USER: 'glowistryy_user_v1',
  PRODUCTS: 'glowistryy_products_v1',
  COUPON: 'glowistryy_coupon_v1'
};

const DEFAULT_USER: UserProfile = {
  name: 'Ananya Deshmukh',
  email: 'ananya.deshmukh@glowistryy.com',
  phone: '+91 98201 45678',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  memberSince: 'March 2026',
  glowPoints: 340,
  skinType: 'Combination Skin',
  skinConcerns: ['Morning Glow', 'Barrier Hydration', 'Gentle Cleanse'],
  savedAddresses: [
    {
      id: 'addr-1',
      fullName: 'Ananya Deshmukh',
      phone: '+91 98201 45678',
      email: 'ananya.deshmukh@glowistryy.com',
      street: 'Flat 402, Lotus Serenity Apartments, Indiranagar 100ft Road',
      apartment: 'Near Costa Coffee',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      isDefault: true,
      type: 'Home'
    }
  ]
};

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'GLOW-92841',
    date: '16 Aug 2026',
    status: 'Delivered',
    items: [
      {
        productId: 'glow-01',
        productName: 'Rose Glow Handmade Soap',
        productImage: 'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=400&q=80',
        price: 249,
        quantity: 2,
        weight: '115g'
      },
      {
        productId: 'glow-05',
        productName: 'Coffee Glow Scrub Bar',
        productImage: 'https://images.unsplash.com/photo-1608248597359-5f257a6e1ea0?auto=format&fit=crop&w=400&q=80',
        price: 259,
        quantity: 1,
        weight: '120g'
      }
    ],
    subtotal: 757,
    discount: 75,
    couponCode: 'GLOW10',
    deliveryFee: 0,
    total: 682,
    shippingAddress: DEFAULT_USER.savedAddresses[0],
    paymentMethod: 'UPI',
    estimatedDelivery: '19 Aug 2026',
    trackingSteps: [
      { status: 'Confirmed', date: '16 Aug 2026, 10:30 AM', completed: true, description: 'Order confirmed & sent to artisanal workshop' },
      { status: 'Packed', date: '16 Aug 2026, 04:15 PM', completed: true, description: 'Handcrafted bars wrapped in botanical kraft paper' },
      { status: 'Shipped', date: '17 Aug 2026, 09:00 AM', completed: true, description: 'Dispatched via Bluedart Air Express' },
      { status: 'Out for Delivery', date: '19 Aug 2026, 08:30 AM', completed: true, description: 'Courier partner is delivering to your doorstep' },
      { status: 'Delivered', date: '19 Aug 2026, 02:45 PM', completed: true, description: 'Package handed over with care' }
    ]
  }
];

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [
        { product: INITIAL_PRODUCTS[0], quantity: 1, selectedWeight: '115g' }
      ];
    } catch {
      return [{ product: INITIAL_PRODUCTS[0], quantity: 1, selectedWeight: '115g' }];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : ['glow-01', 'glow-08'];
    } catch {
      return ['glow-01', 'glow-08'];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COUPON);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>('glow-01');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All');
  const [selectedSkinType, setSelectedSkinType] = useState<SkinType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist State
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      if (appliedCoupon) {
        localStorage.setItem(STORAGE_KEYS.COUPON, JSON.stringify(appliedCoupon));
      } else {
        localStorage.removeItem(STORAGE_KEYS.COUPON);
      }
    } catch (e) {
      console.error(e);
    }
  }, [appliedCoupon]);

  const selectedProduct = products.find(p => p.id === selectedProductId) || products[0];

  // Toast System
  const addToast = (
    message: string, 
    subMessage?: string, 
    type: 'success' | 'info' | 'warning' | 'error' = 'success'
  ) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts(prev => [...prev, { id, message, subMessage, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Cart Calculations
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeDeliveryThreshold = 499;
  const cartDeliveryFee = cartSubtotal >= freeDeliveryThreshold || cartSubtotal === 0 ? 0 : 49;

  let cartDiscount = 0;
  if (appliedCoupon && cartSubtotal >= appliedCoupon.minOrderValue) {
    const calculated = (cartSubtotal * appliedCoupon.discountPercentage) / 100;
    cartDiscount = appliedCoupon.maxDiscount ? Math.min(calculated, appliedCoupon.maxDiscount) : calculated;
    cartDiscount = Math.round(cartDiscount);
  }

  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + cartDeliveryFee);

  // Cart Handlers
  const addToCart = (product: Product, quantity = 1, selectedWeight?: string, silent = false) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity
        };
        return next;
      } else {
        return [...prev, { product, quantity, selectedWeight: selectedWeight || product.weight }];
      }
    });

    if (!silent) {
      addToast(
        'Added to cart ✓',
        `${product.name} (${quantity}x) is now in your basket.`,
        'success'
      );
    }
  };

  const removeFromCart = (productId: string) => {
    const item = cart.find(i => i.product.id === productId);
    setCart(prev => prev.filter(i => i.product.id !== productId));
    if (item) {
      addToast('Removed from cart', `${item.product.name} was removed.`, 'info');
    }
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Wishlist Handlers
  const toggleWishlist = (productId: string) => {
    const product = products.find(p => p.id === productId);
    const exists = wishlist.includes(productId);

    if (exists) {
      setWishlist(prev => prev.filter(id => id !== productId));
      if (product) {
        addToast('Removed from wishlist', `${product.name} removed from your saved items.`, 'info');
      }
    } else {
      setWishlist(prev => [...prev, productId]);
      if (product) {
        addToast('Added to wishlist ♡', `${product.name} saved for later.`, 'success');
      }
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const moveToCartFromWishlist = (product: Product) => {
    addToCart(product, 1);
    setWishlist(prev => prev.filter(id => id !== product.id));
  };

  const clearWishlist = () => {
    setWishlist([]);
    addToast('Wishlist cleared', 'All items removed.', 'info');
  };

  // Coupon Handlers
  const applyCoupon = (code: string) => {
    const upperCode = code.trim().toUpperCase();
    const found = AVAILABLE_COUPONS.find(c => c.code === upperCode);

    if (!found) {
      addToast('Invalid Coupon', `Coupon code "${upperCode}" is not recognized.`, 'error');
      return { success: false, message: 'Invalid coupon code. Try GLOW10 or GLOW20!' };
    }

    if (cartSubtotal < found.minOrderValue) {
      const needed = found.minOrderValue - cartSubtotal;
      addToast(
        'Minimum Order Required',
        `Add ₹${needed} more to your cart to use ${found.code}.`,
        'warning'
      );
      return { success: false, message: `Minimum order of ₹${found.minOrderValue} required.` };
    }

    setAppliedCoupon(found);
    addToast(
      'Coupon Applied Successfully! 🎉',
      `Saved with code ${found.code} (${found.discountPercentage}% off).`,
      'success'
    );
    return { success: true, message: `Coupon ${found.code} applied!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon Removed', 'Standard pricing restored.', 'info');
  };

  // Navigation Handler
  const navigateTo = (page: ActivePage, productId?: string, category?: ProductCategory | 'All') => {
    if (productId) {
      setSelectedProductId(productId);
    }
    if (category) {
      setSelectedCategory(category);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Review Handler
  const addReview = (productId: string, newReviewData: Omit<ProductReview, 'id' | 'date'>) => {
    const newReview: ProductReview = {
      ...newReviewData,
      id: 'rev-' + Date.now(),
      date: new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date())
    };

    setProducts(prevProducts => {
      return prevProducts.map(prod => {
        if (prod.id === productId) {
          const updatedReviews = [newReview, ...prod.reviews];
          const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
          const newAvgRating = Number((totalRating / updatedReviews.length).toFixed(1));

          return {
            ...prod,
            reviews: updatedReviews,
            reviewCount: updatedReviews.length,
            rating: newAvgRating
          };
        }
        return prod;
      });
    });

    addToast(
      'Thank you for your review! ⭐',
      'Your feedback helps our artisanal community grow.',
      'success'
    );
  };

  // Place Order Simulation
  const placeOrder = async (shippingAddress: Address, paymentMethod: Order['paymentMethod']): Promise<Order> => {
    const orderNum = 'GLOW-' + Math.floor(10000 + Math.random() * 90000);
    const dateFormatted = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date());
    
    // Delivery estimated 3 days later
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 3);
    const estDeliveryFormatted = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(deliveryDate);

    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      orderNumber: orderNum,
      date: dateFormatted,
      status: 'Confirmed',
      items: cart.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        productImage: item.product.images[0],
        price: item.product.price,
        quantity: item.quantity,
        weight: item.selectedWeight || item.product.weight
      })),
      subtotal: cartSubtotal,
      discount: cartDiscount,
      couponCode: appliedCoupon?.code,
      deliveryFee: cartDeliveryFee,
      total: cartTotal,
      shippingAddress,
      paymentMethod,
      estimatedDelivery: estDeliveryFormatted,
      trackingSteps: [
        { status: 'Confirmed', date: `${dateFormatted}, Just now`, completed: true, description: 'Order confirmed & payment verified' },
        { status: 'Packed', date: 'Expected Tomorrow', completed: false, description: 'Artisanal cold-process bars packed in protective kraft box' },
        { status: 'Shipped', date: 'Expected in 2 days', completed: false, description: 'Dispatch via Express Air Partner' },
        { status: 'Out for Delivery', date: estDeliveryFormatted, completed: false, description: 'Local delivery courier will arrive at your address' },
        { status: 'Delivered', date: estDeliveryFormatted, completed: false, description: 'Handed over with pure botanical care' }
      ]
    };

    // Update user loyalty points (+10% of order value as points)
    const earnedPoints = Math.round(cartTotal * 0.1);
    setUser(prev => ({
      ...prev,
      glowPoints: prev.glowPoints + earnedPoints
    }));

    setOrders(prev => [newOrder, ...prev]);
    setLatestOrder(newOrder);
    clearCart();
    
    addToast(
      'Your order has been placed! 🎉',
      `Order #${orderNum} confirmed. Earned +${earnedPoints} Glow Points!`,
      'success'
    );

    return newOrder;
  };

  // User updates
  const updateUserProfile = (updated: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updated }));
    addToast('Profile updated', 'Your changes have been saved.', 'success');
  };

  const addSavedAddress = (newAddr: Omit<Address, 'id'>) => {
    const id = 'addr-' + Date.now();
    const addressWithId: Address = { ...newAddr, id };
    
    setUser(prev => {
      const updated = newAddr.isDefault 
        ? prev.savedAddresses.map(a => ({ ...a, isDefault: false })) 
        : [...prev.savedAddresses];
      return {
        ...prev,
        savedAddresses: [...updated, addressWithId]
      };
    });
    addToast('Address saved', 'New shipping address added.', 'success');
  };

  const deleteSavedAddress = (id: string) => {
    setUser(prev => ({
      ...prev,
      savedAddresses: prev.savedAddresses.filter(a => a.id !== id)
    }));
    addToast('Address removed', 'Shipping address deleted.', 'info');
  };

  const setDefaultAddress = (id: string) => {
    setUser(prev => ({
      ...prev,
      savedAddresses: prev.savedAddresses.map(a => ({
        ...a,
        isDefault: a.id === id
      }))
    }));
    addToast('Default address updated', 'Set as primary shipping address.', 'success');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        activePage,
        selectedProductId,
        selectedProduct,
        selectedCategory,
        selectedSkinType,
        searchQuery,
        isSearchOpen,
        isCartOpen,
        quickViewProduct,
        appliedCoupon,
        user,
        orders,
        latestOrder,
        toasts,

        setActivePage,
        setSelectedProductId,
        setSelectedCategory,
        setSelectedSkinType,
        setSearchQuery,
        setIsSearchOpen,
        setIsCartOpen,
        setQuickViewProduct,

        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartDeliveryFee,
        cartTotal,
        freeDeliveryThreshold,

        toggleWishlist,
        isInWishlist,
        moveToCartFromWishlist,
        clearWishlist,

        applyCoupon,
        removeCoupon,
        addReview,
        placeOrder,
        navigateTo,

        updateUserProfile,
        addSavedAddress,
        deleteSavedAddress,
        setDefaultAddress,

        addToast,
        removeToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
