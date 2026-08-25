import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Modal } from '../ui/Modal';
import { RatingStars } from '../ui/RatingStars';
import { Badge } from '../ui/Badge';
import { Heart, ShoppingBag, Plus, Minus, Check, ArrowRight, Sparkles, Leaf } from 'lucide-react';

export const ProductQuickView: React.FC = () => {
  const { 
    quickViewProduct, 
    setQuickViewProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    navigateTo 
  } = useShop();

  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isSaved = isInWishlist(product.id);
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleClose = () => {
    setQuickViewProduct(null);
    setQuantity(1);
    setActiveImageIndex(0);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    handleClose();
  };

  const handleViewFullDetails = () => {
    handleClose();
    navigateTo('product-detail', product.id);
  };

  return (
    <Modal isOpen={!!quickViewProduct} onClose={handleClose} maxWidth="4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F9F7F2] border border-[#E8D5C4]/40">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.badge && (
              <div className="absolute top-3 left-3">
                <Badge variant="gold">{product.badge}</Badge>
              </div>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx ? 'border-[#A3B18A] scale-95' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details & Purchase */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#A3B18A]">
                {product.category}
              </span>
              <span className="text-[#E8D5C4]">•</span>
              <span className="text-xs text-[#7D7468]">Net Wt: {product.weight}</span>
            </div>

            <h2 className="font-serif italic text-2xl sm:text-3xl text-[#4A4238] leading-tight">
              {product.name}
            </h2>

            <p className="text-xs font-medium text-[#7D7468] mt-1">
              {product.tagline}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <RatingStars rating={product.rating} size="sm" showCount count={product.reviewCount} />
              <span className="text-[10px] uppercase tracking-wider text-[#4E633B] font-bold bg-[#A3B18A]/20 px-2 py-0.5 rounded-full">
                Verified Reviews
              </span>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#4A4238]">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-[#A3998E] line-through">
                    ₹{product.originalPrice}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-bold text-[#8E4B52] bg-[#F2C9CC]/40 px-2 py-0.5 rounded-full">
                    {discountPercent}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#7D7468] leading-relaxed line-clamp-3">
              {product.description}
            </p>

            {/* Key Benefits Preview */}
            <div className="mt-4 space-y-1.5 bg-[#F9F7F2] p-3.5 rounded-2xl border border-[#E8D5C4]/40">
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#4A4238] flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Key Highlights
              </span>
              {product.benefits.slice(0, 2).map((benefit, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#7D7468]">
                  <Check className="w-3.5 h-3.5 text-[#A3B18A] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-6 pt-4 border-t border-[#E8D5C4]/30 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#7D7468] uppercase tracking-wider">
                Select Quantity:
              </span>
              <div className="flex items-center border border-[#E8D5C4]/50 rounded-full bg-[#FFFFFF] p-1 shadow-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 rounded-full text-[#7D7468] hover:bg-[#F9F7F2] transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-bold text-[#4A4238] min-w-[2rem] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1.5 rounded-full text-[#7D7468] hover:bg-[#F9F7F2] transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3 px-6 rounded-full bg-[#4A4238] hover:bg-[#332D26] text-white text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Basket — ₹{product.price * quantity}</span>
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 rounded-full border transition-colors ${
                  isSaved
                    ? 'border-[#F2C9CC] bg-[#F2C9CC]/30 text-[#8E4B52]'
                    : 'border-[#E8D5C4]/60 bg-[#FFFFFF] text-[#7D7468] hover:text-[#4A4238]'
                }`}
                aria-label="Wishlist toggle"
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              onClick={handleViewFullDetails}
              className="w-full text-center text-[10px] uppercase tracking-wider font-bold text-[#A3B18A] hover:text-[#4A4238] flex items-center justify-center gap-1 py-1 transition-colors"
            >
              <span>View full ingredients, craft details & all reviews</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
