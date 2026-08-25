import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Address, Order } from '../types';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Smartphone, 
  Building2, 
  Banknote, 
  ArrowLeft, 
  Check, 
  Sparkles, 
  Lock, 
  Tag, 
  Plus 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    cartDiscount, 
    cartDeliveryFee, 
    cartTotal, 
    appliedCoupon, 
    user, 
    placeOrder, 
    navigateTo, 
    addToast 
  } = useShop();

  const [fullName, setFullName] = useState(user.name || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [email, setEmail] = useState(user.email || '');
  const [street, setStreet] = useState(user.savedAddresses[0]?.street || '');
  const [apartment, setApartment] = useState(user.savedAddresses[0]?.apartment || '');
  const [city, setCity] = useState(user.savedAddresses[0]?.city || 'Bengaluru');
  const [state, setState] = useState(user.savedAddresses[0]?.state || 'Karnataka');
  const [pincode, setPincode] = useState(user.savedAddresses[0]?.pincode || '560038');

  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('UPI');
  const [upiId, setUpiId] = useState('ananya@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-2xl font-semibold text-[#2D2A26]">Your basket is empty</h2>
        <p className="text-xs text-[#786D62] mt-2">Add items to your cart before proceeding to checkout.</p>
        <button
          onClick={() => navigateTo('shop')}
          className="mt-6 px-6 py-2.5 bg-[#2D2A26] text-[#FAF7F2] rounded-full text-xs font-semibold"
        >
          Explore Shop
        </button>
      </div>
    );
  }

  const handleSelectSavedAddress = (addr: Address) => {
    setFullName(addr.fullName);
    setPhone(addr.phone);
    setEmail(addr.email);
    setStreet(addr.street);
    setApartment(addr.apartment || '');
    setCity(addr.city);
    setState(addr.state);
    setPincode(addr.pincode);
    addToast('Address filled', 'Using saved address.', 'info');
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phone.trim() || !email.trim() || !street.trim() || !pincode.trim()) {
      addToast('Please complete delivery address', '', 'warning');
      return;
    }

    setIsProcessing(true);

    const shippingAddress: Address = {
      id: 'addr-' + Date.now(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      street: street.trim(),
      apartment: apartment.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      type: 'Home'
    };

    // Simulate payment processing
    setTimeout(async () => {
      try {
        await placeOrder(shippingAddress, paymentMethod);
        
        // Trigger celebratory confetti
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (err) {
          console.error(err);
        }

        setIsProcessing(false);
        navigateTo('order-success');
      } catch (err) {
        setIsProcessing(false);
        addToast('Order placement error', 'Please try again', 'error');
      }
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Back Button */}
      <button
        onClick={() => navigateTo('shop')}
        className="text-xs text-[#7A7167] hover:text-[#2D2A26] flex items-center gap-1.5 mb-6 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Shop</span>
      </button>

      <div className="text-center sm:text-left mb-8">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
          Safe & Encrypted Checkout
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26] mt-1">
          Complete Your Order
        </h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Information & Payment */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Customer Information & Delivery Address */}
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#F0EAE1]">
              <h2 className="font-serif text-lg font-semibold text-[#2D2A26] flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#5B785D]" />
                <span>1. Delivery Address</span>
              </h2>

              {user.savedAddresses.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleSelectSavedAddress(user.savedAddresses[0])}
                  className="text-xs text-[#68523A] font-semibold hover:underline"
                >
                  Use Saved Address
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ananya Deshmukh"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98201 45678"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  Email Address (For Order Tracking & Invoice) *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ananya@example.com"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  Street Address & House/Flat No. *
                </label>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="Flat 402, Lotus Serenity, Indiranagar"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  Apartment / Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  placeholder="Near Metro Station"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  Pincode *
                </label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="560038"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Bengaluru"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Karnataka"
                  className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
                />
              </div>
            </div>
          </div>

          {/* 2. Payment Methods */}
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#F0EAE1]">
              <h2 className="font-serif text-lg font-semibold text-[#2D2A26] flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#8E7864]" />
                <span>2. Payment Method</span>
              </h2>
              <span className="text-[11px] text-[#5B785D] font-semibold flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted
              </span>
            </div>

            {/* Methods Selection Tabs */}
            <div className="space-y-3">
              {/* UPI */}
              <label
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'UPI'
                    ? 'border-[#2D2A26] bg-[#FAF7F2] ring-1 ring-[#2D2A26]'
                    : 'border-[#EFE8DE] hover:bg-[#FAF7F2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'UPI'}
                    onChange={() => setPaymentMethod('UPI')}
                    className="accent-[#2D2A26]"
                  />
                  <Smartphone className="w-5 h-5 text-[#5B785D]" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#2D2A26]">UPI (Google Pay, PhonePe, Paytm, QR)</p>
                    <p className="text-[11px] text-[#7A7167]">Instant refund & highest success rate</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#3D5A40] bg-[#EBF2EC] px-2 py-0.5 rounded-full">
                  Fastest
                </span>
              </label>

              {paymentMethod === 'UPI' && (
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#EAE2D7] text-xs space-y-2 ml-4">
                  <label className="font-medium text-[#423C36] block">Enter UPI ID (VPA):</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okhdfcbank"
                    className="w-full bg-[#FFFFFF] border border-[#E0D5C7] rounded-lg px-3 py-2 text-xs text-[#2D2A26]"
                  />
                </div>
              )}

              {/* Credit / Debit Card */}
              <label
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'Credit/Debit Card'
                    ? 'border-[#2D2A26] bg-[#FAF7F2] ring-1 ring-[#2D2A26]'
                    : 'border-[#EFE8DE] hover:bg-[#FAF7F2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'Credit/Debit Card'}
                    onChange={() => setPaymentMethod('Credit/Debit Card')}
                    className="accent-[#2D2A26]"
                  />
                  <CreditCard className="w-5 h-5 text-[#8C642A]" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#2D2A26]">Credit / Debit Card</p>
                    <p className="text-[11px] text-[#7A7167]">Visa, MasterCard, RuPay & Amex</p>
                  </div>
                </div>
              </label>

              {paymentMethod === 'Credit/Debit Card' && (
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#EAE2D7] text-xs space-y-3 ml-4">
                  <div>
                    <label className="font-medium text-[#423C36] block mb-1">Card Number:</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4532 •••• •••• 8842"
                      className="w-full bg-[#FFFFFF] border border-[#E0D5C7] rounded-lg px-3 py-2 text-xs text-[#2D2A26]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-medium text-[#423C36] block mb-1">Expiry (MM/YY):</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="08/29"
                        className="w-full bg-[#FFFFFF] border border-[#E0D5C7] rounded-lg px-3 py-2 text-xs text-[#2D2A26]"
                      />
                    </div>
                    <div>
                      <label className="font-medium text-[#423C36] block mb-1">CVV:</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className="w-full bg-[#FFFFFF] border border-[#E0D5C7] rounded-lg px-3 py-2 text-xs text-[#2D2A26]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Net Banking */}
              <label
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'Net Banking'
                    ? 'border-[#2D2A26] bg-[#FAF7F2] ring-1 ring-[#2D2A26]'
                    : 'border-[#EFE8DE] hover:bg-[#FAF7F2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'Net Banking'}
                    onChange={() => setPaymentMethod('Net Banking')}
                    className="accent-[#2D2A26]"
                  />
                  <Building2 className="w-5 h-5 text-[#63558C]" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#2D2A26]">Net Banking</p>
                    <p className="text-[11px] text-[#7A7167]">All major Indian banks supported</p>
                  </div>
                </div>
              </label>

              {/* Cash on Delivery */}
              <label
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  paymentMethod === 'Cash on Delivery'
                    ? 'border-[#2D2A26] bg-[#FAF7F2] ring-1 ring-[#2D2A26]'
                    : 'border-[#EFE8DE] hover:bg-[#FAF7F2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'Cash on Delivery'}
                    onChange={() => setPaymentMethod('Cash on Delivery')}
                    className="accent-[#2D2A26]"
                  />
                  <Banknote className="w-5 h-5 text-[#B87A44]" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-[#2D2A26]">Cash on Delivery (COD)</p>
                    <p className="text-[11px] text-[#7A7167]">Pay with cash or UPI at your doorstep</p>
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary Card */}
        <div className="lg:col-span-5 bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EFE8DE] shadow-sm sticky top-24 space-y-6">
          <div className="pb-4 border-b border-[#F0EAE1]">
            <h2 className="font-serif text-lg font-semibold text-[#2D2A26]">
              Order Summary ({cart.length} items)
            </h2>
          </div>

          {/* Items Preview */}
          <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
            {cart.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-xl object-cover bg-[#F6F1EA]"
                  />
                  <div>
                    <p className="font-semibold text-[#2D2A26] line-clamp-1">{item.product.name}</p>
                    <p className="text-[11px] text-[#7A7167]">{item.selectedWeight || item.product.weight} • Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-[#2D2A26] shrink-0">
                  ₹{item.product.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          {/* Applied Coupon Info */}
          {appliedCoupon && (
            <div className="p-3 bg-[#EBF2EC] rounded-2xl border border-[#D4E3D6] flex items-center justify-between text-xs">
              <span className="font-semibold text-[#3D5A40] flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" /> Code: {appliedCoupon.code}
              </span>
              <span className="text-[#3D5A40] font-bold">-{appliedCoupon.discountPercentage}%</span>
            </div>
          )}

          {/* Cost Calculation Breakdown */}
          <div className="space-y-2 text-xs text-[#665D55] pt-2 border-t border-[#F0EAE1]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-[#2D2A26]">₹{cartSubtotal}</span>
            </div>

            {cartDiscount > 0 && (
              <div className="flex justify-between text-[#5B785D]">
                <span>Coupon Discount</span>
                <span className="font-semibold">-₹{cartDiscount}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Shipping / Delivery</span>
              <span>
                {cartDeliveryFee === 0 ? (
                  <span className="text-[#5B785D] font-semibold">FREE</span>
                ) : (
                  <span className="font-semibold text-[#2D2A26]">₹{cartDeliveryFee}</span>
                )}
              </span>
            </div>

            <div className="flex justify-between text-base font-bold text-[#2D2A26] pt-3 border-t border-[#EAE2D7]">
              <span>Final Total</span>
              <span>₹{cartTotal}</span>
            </div>
          </div>

          {/* Place Order CTA */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 px-6 rounded-full bg-[#2D2A26] hover:bg-[#403B34] disabled:bg-[#8C8277] text-[#FAF7F2] font-semibold text-sm shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing Order...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#C59B27]" />
                <span>Place Order — ₹{cartTotal}</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 text-[11px] text-[#7A7167]">
            <ShieldCheck className="w-4 h-4 text-[#5B785D]" />
            <span>Glowistryy 100% Satisfaction & Authenticity Guarantee</span>
          </div>
        </div>
      </form>
    </div>
  );
};
