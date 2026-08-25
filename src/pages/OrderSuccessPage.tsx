import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  MapPin, 
  CreditCard, 
  ArrowRight, 
  Printer, 
  Sparkles, 
  Leaf, 
  Calendar 
} from 'lucide-react';
import { motion } from 'motion/react';

export const OrderSuccessPage: React.FC = () => {
  const { latestOrder, orders, navigateTo, addToast } = useShop();
  const [printSuccess, setPrintSuccess] = useState(false);

  const order = latestOrder || orders[0];

  if (!order) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-2xl font-semibold">No order details found</h2>
        <button
          onClick={() => navigateTo('shop')}
          className="mt-4 px-6 py-2.5 bg-[#2D2A26] text-white rounded-full text-xs font-semibold"
        >
          Explore Shop
        </button>
      </div>
    );
  }

  const handlePrintReceipt = () => {
    setPrintSuccess(true);
    addToast('Invoice Downloaded 📄', `Receipt for Order #${order.orderNumber} saved.`, 'success');
    setTimeout(() => setPrintSuccess(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10">
      {/* Top Confirmed Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-[#FFFFFF] p-8 sm:p-12 rounded-[2.5rem] border border-[#EFE8DE] shadow-xl text-center space-y-4"
      >
        <div className="w-16 h-16 rounded-full bg-[#EBF2EC] text-[#3D5A40] flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <span className="inline-block px-3 py-1 bg-[#FBF4E8] text-[#8C642A] text-xs font-semibold rounded-full border border-[#EEDDBF]">
          Payment Verified & Confirmed
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-[#2D2A26]">
          Order Confirmed! 🎉
        </h1>

        <p className="text-sm sm:text-base font-serif italic text-[#786D62] max-w-md mx-auto">
          “Thank you for choosing Glowistryy. Where Glow Meets Care.”
        </p>

        <p className="text-xs text-[#8C8277] max-w-lg mx-auto leading-relaxed">
          We have begun preparing your artisanal cold-process bars. A confirmation receipt and tracking updates have been dispatched to <strong>{order.shippingAddress.email}</strong>.
        </p>

        {/* Order Quick Summary Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 sm:p-6 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D7] text-left mt-6">
          <div>
            <span className="block text-[11px] text-[#7A7167] uppercase font-semibold">Order ID</span>
            <span className="text-xs sm:text-sm font-bold text-[#2D2A26]">#{order.orderNumber}</span>
          </div>

          <div>
            <span className="block text-[11px] text-[#7A7167] uppercase font-semibold">Order Total</span>
            <span className="text-xs sm:text-sm font-bold text-[#2D2A26]">₹{order.total}</span>
          </div>

          <div>
            <span className="block text-[11px] text-[#7A7167] uppercase font-semibold">Estimated Delivery</span>
            <span className="text-xs sm:text-sm font-bold text-[#3D5A40]">{order.estimatedDelivery}</span>
          </div>

          <div>
            <span className="block text-[11px] text-[#7A7167] uppercase font-semibold">Payment</span>
            <span className="text-xs sm:text-sm font-bold text-[#2D2A26]">{order.paymentMethod}</span>
          </div>
        </div>
      </motion.div>

      {/* Live Order Tracking Timeline */}
      <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#F0EAE1]">
          <h2 className="font-serif text-xl font-semibold text-[#2D2A26] flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#5B785D]" />
            <span>Artisanal Dispatch Tracker</span>
          </h2>
          <span className="text-xs text-[#5B785D] font-bold bg-[#EBF2EC] px-3 py-1 rounded-full">
            Status: {order.status}
          </span>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#EAE2D7]">
          {order.trackingSteps.map((step, idx) => (
            <div key={idx} className="relative">
              {/* Dot */}
              <div
                className={`absolute -left-6 sm:-left-8 top-1 w-4 h-4 rounded-full border-2 transition-all ${
                  step.completed
                    ? 'bg-[#4A634D] border-[#FAF7F2] ring-4 ring-[#EBF2EC]'
                    : 'bg-[#FFFFFF] border-[#C9BFB5]'
                }`}
              />

              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h4 className={`text-xs sm:text-sm font-bold ${step.completed ? 'text-[#2D2A26]' : 'text-[#8C8277]'}`}>
                    {step.status}
                  </h4>
                  <span className="text-[10px] text-[#A89E94]">• {step.date}</span>
                </div>
                <p className="text-xs text-[#786D62] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Items Ordered & Delivery Address Details */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Ordered Items */}
        <div className="md:col-span-7 bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-4">
          <h3 className="font-serif text-base font-semibold text-[#2D2A26] pb-3 border-b border-[#F0EAE1]">
            Items in this Package ({order.items.length})
          </h3>

          <div className="space-y-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="w-12 h-12 rounded-xl object-cover bg-[#F6F1EA]"
                  />
                  <div>
                    <h5 className="font-semibold text-[#2D2A26]">{item.productName}</h5>
                    <p className="text-[11px] text-[#7A7167]">Weight: {item.weight} • Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-[#2D2A26]">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="md:col-span-5 bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-base font-semibold text-[#2D2A26] pb-3 border-b border-[#F0EAE1] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#8E7864]" /> Shipping Destination
            </h3>
            <div className="mt-3 text-xs text-[#5A5148] space-y-1 leading-relaxed">
              <p className="font-bold text-[#2D2A26]">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.street}</p>
              {order.shippingAddress.apartment && <p>{order.shippingAddress.apartment}</p>}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
              <p className="pt-2 text-[#7A7167]">📞 {order.shippingAddress.phone}</p>
            </div>
          </div>

          <button
            onClick={handlePrintReceipt}
            className="mt-6 w-full py-2.5 rounded-full border border-[#D9CFC4] hover:bg-[#FAF7F2] text-xs font-semibold text-[#2D2A26] flex items-center justify-center gap-2 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{printSuccess ? 'Receipt Printed' : 'Print Invoice Receipt'}</span>
          </button>
        </div>
      </div>

      {/* Action Navigation */}
      <div className="text-center pt-4">
        <button
          onClick={() => navigateTo('shop')}
          className="px-8 py-4 rounded-full bg-[#2D2A26] hover:bg-[#403B34] text-[#FAF7F2] font-semibold text-xs sm:text-sm shadow-xl transition-all inline-flex items-center gap-2"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
