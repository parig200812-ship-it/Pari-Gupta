import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Tag, 
  Sparkles, 
  Truck, 
  Check, 
  ShieldCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AVAILABLE_COUPONS } from '../../data/coupons';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartDeliveryFee,
    cartTotal,
    freeDeliveryThreshold,
    updateCartQuantity,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    navigateTo
  } = useShop();

  const [couponInput, setCouponInput] = useState('');

  const freeShippingLeft = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(100, Math.round((cartSubtotal / freeDeliveryThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponInput('');
    }
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div id="cart-drawer" className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#4A4238]/40 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-5 border-b border-[#E8D5C4]/40 bg-[#FDFBF7] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#F5F5F0] border border-[#E8D5C4]/50 flex items-center justify-center text-[#A3B18A]">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="font-serif italic text-lg text-[#4A4238]">
                      Shopping Basket
                    </h2>
                    <p className="text-[10px] uppercase tracking-wider text-[#7D7468]">
                      {cartCount} {cartCount === 1 ? 'item' : 'items'} selected
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full text-[#7D7468] hover:text-[#4A4238] hover:bg-[#F5F5F0] transition-colors"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress Indicator */}
              <div className="bg-[#FFFFFF] px-5 py-3 border-b border-[#E8D5C4]/30">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-medium text-[#4E633B] flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#A3B18A]" />
                    {freeShippingLeft === 0 ? (
                      <span className="font-bold text-[#4E633B]">You have unlocked Free Shipping! 🎉</span>
                    ) : (
                      <span>Add <strong className="text-[#4A4238]">₹{freeShippingLeft}</strong> more for Free Shipping</span>
                    )}
                  </span>
                  <span className="text-[10px] font-bold text-[#7D7468]">{freeShippingProgress}%</span>
                </div>
                <div className="w-full bg-[#F5F5F0] h-1.5 rounded-full overflow-hidden border border-[#E8D5C4]/30">
                  <div
                    className="bg-[#A3B18A] h-full rounded-full transition-all duration-500"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 px-4">
                    <div className="w-16 h-16 rounded-full bg-[#F5F5F0] border border-[#E8D5C4]/50 flex items-center justify-center mx-auto mb-4 text-[#A3998E]">
                      <ShoppingBag className="w-8 h-8 text-[#A3B18A]" />
                    </div>
                    <h3 className="font-serif italic text-lg text-[#4A4238]">
                      Your basket is empty
                    </h3>
                    <p className="text-xs text-[#7D7468] mt-1.5 max-w-xs mx-auto">
                      Explore our handcrafted botanical soaps and treat your skin to pure natural glow.
                    </p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigateTo('shop');
                      }}
                      className="mt-6 px-6 py-2.5 rounded-full bg-[#4A4238] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#332D26] transition-colors shadow-md"
                    >
                      Explore Collection
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#E8D5C4]/40 flex gap-3 shadow-sm relative"
                    >
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 rounded-xl object-cover bg-[#F9F7F2] shrink-0"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-xs sm:text-sm font-serif italic text-[#4A4238] line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-[#A3998E] hover:text-[#8E4B52] p-1 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[10px] uppercase tracking-wider text-[#7D7468] mt-0.5">
                            Weight: {item.selectedWeight || item.product.weight}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-xs sm:text-sm font-bold text-[#4A4238]">
                              ₹{item.product.price * item.quantity}
                            </span>
                            {item.quantity > 1 && (
                              <span className="text-[10px] text-[#A3998E]">
                                (₹{item.product.price} each)
                              </span>
                            )}
                          </div>

                          <div className="flex items-center border border-[#E8D5C4]/50 rounded-full bg-[#FDFBF7] p-0.5">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 rounded-full text-[#7D7468] hover:text-[#4A4238] hover:bg-[#FFFFFF] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-[#4A4238]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 rounded-full text-[#7D7468] hover:text-[#4A4238] hover:bg-[#FFFFFF] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Bottom Checkout & Coupon Section */}
              {cart.length > 0 && (
                <div className="p-5 bg-[#FFFFFF] border-t border-[#E8D5C4]/40 shadow-lg space-y-4">
                  {/* Coupon Code Section */}
                  <div className="space-y-2">
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#A3B18A]/15 border border-[#A3B18A]/30 text-xs">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-[#4E633B]" />
                          <div>
                            <span className="font-bold text-[#4A4238]">{appliedCoupon.code}</span>
                            <span className="text-[#4E633B] ml-1">({appliedCoupon.discountPercentage}% OFF applied)</span>
                          </div>
                        </div>
                        <button
                          onClick={removeCoupon}
                          className="text-[#8E4B52] hover:underline text-[11px] font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div>
                        <form onSubmit={handleApplyCoupon} className="flex gap-2">
                          <div className="relative flex-1">
                            <input
                              type="text"
                              value={couponInput}
                              onChange={(e) => setCouponInput(e.target.value)}
                              placeholder="Enter coupon (e.g. GLOW10)"
                              className="w-full uppercase text-xs font-medium py-2 pl-3 pr-3 bg-[#F5F5F0] border border-[#E8D5C4]/40 rounded-full focus:outline-none focus:border-[#4A4238]"
                            />
                          </div>
                          <button
                            type="submit"
                            className="px-4 py-2 bg-[#4A4238] text-white text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-[#332D26] transition-colors"
                          >
                            Apply
                          </button>
                        </form>

                        {/* Quick available coupon pills */}
                        <div className="flex items-center gap-2 mt-2 overflow-x-auto pb-1">
                          {AVAILABLE_COUPONS.map(c => (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => applyCoupon(c.code)}
                              className="text-[10px] font-bold bg-[#F5F5F0] hover:bg-[#E8D5C4]/30 text-[#7D7468] border border-[#E8D5C4]/40 px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1 transition-colors"
                            >
                              <Tag className="w-2.5 h-2.5 text-[#A3B18A]" /> {c.code} ({c.discountPercentage}%)
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Summary Breakdown */}
                  <div className="space-y-1.5 text-xs text-[#7D7468] pt-2 border-t border-[#E8D5C4]/30">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-[#4A4238]">₹{cartSubtotal}</span>
                    </div>

                    {cartDiscount > 0 && (
                      <div className="flex justify-between text-[#4E633B]">
                        <span>Coupon Discount ({appliedCoupon?.code})</span>
                        <span className="font-semibold">-₹{cartDiscount}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Delivery Charges</span>
                      <span>
                        {cartDeliveryFee === 0 ? (
                          <span className="text-[#4E633B] font-semibold">FREE</span>
                        ) : (
                          <span className="font-semibold text-[#4A4238]">₹{cartDeliveryFee}</span>
                        )}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm sm:text-base font-bold text-[#4A4238] pt-2 border-t border-[#E8D5C4]/40">
                      <span>Total Amount</span>
                      <span>₹{cartTotal}</span>
                    </div>
                  </div>

                  {/* Proceed button */}
                  <button
                    onClick={handleProceedCheckout}
                    className="w-full py-3.5 px-6 rounded-full bg-[#4A4238] hover:bg-[#332D26] text-white text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider text-[#7D7468]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#A3B18A]" />
                    <span>Safe & Secure Artisanal Checkout</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
