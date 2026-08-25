import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { RatingStars } from '../components/ui/RatingStars';
import { Badge } from '../components/ui/Badge';
import { ProductCard } from '../components/product/ProductCard';
import { WriteReviewModal } from '../components/reviews/WriteReviewModal';
import { 
  Heart, 
  ShoppingBag, 
  Plus, 
  Minus, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Check, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Leaf, 
  Share2, 
  Star, 
  ArrowRight, 
  UserCheck, 
  MessageSquarePlus, 
  ThumbsUp 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetailPage: React.FC = () => {
  const { 
    selectedProduct, 
    products, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    navigateTo, 
    addToast 
  } = useShop();

  const [quantity, setQuantity] = useState<number>(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [openAccordion, setOpenAccordion] = useState<string>('ingredients');
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);

  if (!selectedProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-2xl">Product not found</h2>
        <button
          onClick={() => navigateTo('shop')}
          className="mt-4 px-6 py-2.5 bg-[#2D2A26] text-white rounded-full text-xs font-semibold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const product = selectedProduct;
  const isSaved = isInWishlist(product.id);
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.category === product.category || p.suitableFor.some(s => product.suitableFor.includes(s))))
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, undefined, true);
    navigateTo('checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast('Link copied to clipboard! 🌿', 'Share the glow with a friend.', 'info');
    }
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion(prev => prev === key ? '' : key);
  };

  // Rating Distribution Calculation
  const totalReviews = product.reviews.length;
  const ratingCounts = {
    5: product.reviews.filter(r => r.rating === 5).length,
    4: product.reviews.filter(r => r.rating === 4).length,
    3: product.reviews.filter(r => r.rating === 3).length,
    2: product.reviews.filter(r => r.rating === 2).length,
    1: product.reviews.filter(r => r.rating === 1).length
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-16">
      {/* Breadcrumb */}
      <nav className="text-xs text-[#7A7167] flex items-center gap-2 flex-wrap">
        <button onClick={() => navigateTo('home')} className="hover:text-[#2D2A26]">Home</button>
        <span>/</span>
        <button onClick={() => navigateTo('shop')} className="hover:text-[#2D2A26]">Shop</button>
        <span>/</span>
        <button onClick={() => navigateTo('shop', undefined, product.category)} className="hover:text-[#2D2A26]">{product.category}</button>
        <span>/</span>
        <span className="text-[#2D2A26] font-semibold">{product.name}</span>
      </nav>

      {/* Main Product Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square w-full rounded-3xl overflow-hidden bg-[#F6F1EA] border border-[#EAE2D7] shadow-sm">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-all duration-500"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.badge && (
                <Badge variant={product.isBestSeller ? 'gold' : 'sage'} size="md">
                  {product.badge}
                </Badge>
              )}
              {discountPercent > 0 && (
                <span className="bg-[#2D2A26] text-[#FAF7F2] text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all ${
                isSaved
                  ? 'bg-[#FFFFFF] text-[#B84E4E] shadow-md scale-105'
                  : 'bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] text-[#665D55]'
              }`}
              aria-label="Wishlist toggle"
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImageIndex === idx
                      ? 'border-[#2D2A26] scale-95 shadow-md'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Info & Actions Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            {/* Category & Weight */}
            <div className="flex items-center justify-between text-xs text-[#7A7167] mb-2">
              <span className="font-semibold uppercase tracking-wider text-[#5B785D]">
                {product.category}
              </span>
              <span>Net Wt: <strong className="text-[#2D2A26]">{product.weight}</strong></span>
            </div>

            {/* Product Title */}
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26] leading-tight">
              {product.name}
            </h1>

            {/* Tagline */}
            <p className="text-sm font-medium text-[#786D62] mt-1.5">
              {product.tagline}
            </p>

            {/* Rating and Reviews Counter */}
            <div className="mt-3 flex items-center gap-3">
              <RatingStars rating={product.rating} size="md" showCount count={product.reviewCount} />
              <a
                href="#reviews-section"
                className="text-xs text-[#68523A] underline underline-offset-2 hover:text-[#2D2A26]"
              >
                Read all reviews
              </a>
            </div>

            {/* Price section */}
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#2D2A26]">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-base text-[#A89E94] line-through">
                    ₹{product.originalPrice}
                  </span>
                  <span className="text-xs font-semibold text-[#B84E4E] bg-[#FDF0EE] px-2.5 py-1 rounded-full">
                    Save ₹{product.originalPrice - product.price} ({discountPercent}%)
                  </span>
                </>
              )}
            </div>
            <p className="text-[11px] text-[#8C8277] mt-1">
              Inclusive of all taxes. Free shipping on orders above ₹499.
            </p>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#5A5148] leading-relaxed">
            {product.description}
          </p>

          {/* Scent & Skin Types */}
          <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EFE8DE] space-y-2 text-xs">
            <div>
              <span className="font-semibold text-[#2D2A26]">Scent Aroma: </span>
              <span className="text-[#6B635B]">{product.scentProfile}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="font-semibold text-[#2D2A26] mr-1">Suitable for:</span>
              {product.suitableFor.map((st, i) => (
                <span key={i} className="bg-[#FFFFFF] text-[#3D5A40] border border-[#D4E3D6] px-2 py-0.5 rounded-md font-medium text-[11px]">
                  {st}
                </span>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#423C36]">
              Quantity:
            </span>
            <div className="flex items-center border border-[#E0D5C7] rounded-full bg-[#FFFFFF] p-1 shadow-sm">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 rounded-full text-[#665D55] hover:bg-[#FAF7F2] transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-5 text-sm font-bold text-[#2D2A26] min-w-[2.5rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 rounded-full text-[#665D55] hover:bg-[#FAF7F2] transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Action Buttons: Add to Cart & Buy Now */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 px-6 rounded-full bg-[#2D2A26] hover:bg-[#403B34] text-[#FAF7F2] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Basket — ₹{product.price * quantity}</span>
              </button>

              <button
                onClick={handleShare}
                className="p-4 rounded-full border border-[#E0D5C7] bg-[#FFFFFF] hover:bg-[#FAF7F2] text-[#423C36] transition-colors"
                aria-label="Share product"
                title="Share product link"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="w-full py-3.5 px-6 rounded-full bg-[#EAE2D7] hover:bg-[#DECFC0] text-[#2D2A26] font-semibold text-sm shadow-sm transition-all"
            >
              Buy Now with Instant Checkout
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#F0EAE1] text-center text-[11px] text-[#7A7167]">
            <div className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#EFE8DE] flex flex-col items-center">
              <ShieldCheck className="w-4 h-4 text-[#5B785D] mb-1" />
              <span>100% Pure & Cruelty Free</span>
            </div>
            <div className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#EFE8DE] flex flex-col items-center">
              <Truck className="w-4 h-4 text-[#C5A880] mb-1" />
              <span>Pan-India Fast Dispatch</span>
            </div>
            <div className="p-2.5 bg-[#FAF7F2] rounded-xl border border-[#EFE8DE] flex flex-col items-center">
              <Leaf className="w-4 h-4 text-[#5B785D] mb-1" />
              <span>Cured Over 30 Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Accordion Tabs (Ingredients, Benefits, How to Use, Suitable For) */}
      <div className="max-w-4xl mx-auto space-y-4 pt-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D2A26] text-center mb-8">
          The Artisanal Details
        </h2>

        {/* 1. Ingredients */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#EFE8DE] overflow-hidden shadow-sm">
          <button
            onClick={() => toggleAccordion('ingredients')}
            className="w-full p-5 flex items-center justify-between text-left font-serif text-base sm:text-lg font-semibold text-[#2D2A26]"
          >
            <span className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-[#5B785D]" /> Key Ingredients & Botanical Actives
            </span>
            {openAccordion === 'ingredients' ? <ChevronUp className="w-5 h-5 text-[#8E7864]" /> : <ChevronDown className="w-5 h-5 text-[#8E7864]" />}
          </button>

          {openAccordion === 'ingredients' && (
            <div className="px-5 pb-6 border-t border-[#F4EFEA] pt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.ingredients.map((ing, idx) => (
                  <div key={idx} className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#EAE2D7]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-xs text-[#2D2A26]">{ing.name}</span>
                      {ing.isKey && (
                        <span className="text-[9px] bg-[#EBF2EC] text-[#3D5A40] px-1.5 py-0.2 rounded font-bold uppercase">
                          Star Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6B635B] mt-1 leading-relaxed">{ing.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 2. Benefits */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#EFE8DE] overflow-hidden shadow-sm">
          <button
            onClick={() => toggleAccordion('benefits')}
            className="w-full p-5 flex items-center justify-between text-left font-serif text-base sm:text-lg font-semibold text-[#2D2A26]"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C59B27]" /> Proven Benefits & Skin Glow Results
            </span>
            {openAccordion === 'benefits' ? <ChevronUp className="w-5 h-5 text-[#8E7864]" /> : <ChevronDown className="w-5 h-5 text-[#8E7864]" />}
          </button>

          {openAccordion === 'benefits' && (
            <div className="px-5 pb-6 border-t border-[#F4EFEA] pt-4 space-y-2">
              {product.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#5A5148]">
                  <Check className="w-4 h-4 text-[#5B785D] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 3. How to Use */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#EFE8DE] overflow-hidden shadow-sm">
          <button
            onClick={() => toggleAccordion('how-to-use')}
            className="w-full p-5 flex items-center justify-between text-left font-serif text-base sm:text-lg font-semibold text-[#2D2A26]"
          >
            <span className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-[#8E7864]" /> Daily Ritual & How to Use
            </span>
            {openAccordion === 'how-to-use' ? <ChevronUp className="w-5 h-5 text-[#8E7864]" /> : <ChevronDown className="w-5 h-5 text-[#8E7864]" />}
          </button>

          {openAccordion === 'how-to-use' && (
            <div className="px-5 pb-6 border-t border-[#F4EFEA] pt-4 space-y-3">
              {product.howToUse.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#5A5148]">
                  <span className="w-5 h-5 rounded-full bg-[#EAE2D7] text-[#2D2A26] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 4. Craft & Longevity */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-[#EFE8DE] overflow-hidden shadow-sm">
          <button
            onClick={() => toggleAccordion('craft')}
            className="w-full p-5 flex items-center justify-between text-left font-serif text-base sm:text-lg font-semibold text-[#2D2A26]"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#5B785D]" /> Artisanal Curing & Soap Dish Longevity
            </span>
            {openAccordion === 'craft' ? <ChevronUp className="w-5 h-5 text-[#8E7864]" /> : <ChevronDown className="w-5 h-5 text-[#8E7864]" />}
          </button>

          {openAccordion === 'craft' && (
            <div className="px-5 pb-6 border-t border-[#F4EFEA] pt-4 text-xs sm:text-sm text-[#5A5148] leading-relaxed space-y-2">
              <p>{product.craftDetails}</p>
              <p className="bg-[#FAF7F2] p-3 rounded-xl border border-[#EAE2D7] text-[#7A6D5E]">
                💡 <strong>Pro Tip:</strong> To extend the life of cold-process handmade soap, always place it on a well-draining wooden or ceramic soap dish away from continuous running water.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Reviews & Ratings Section */}
      <section id="reviews-section" className="max-w-4xl mx-auto pt-10 border-t border-[#EAE2D7] space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
              Verified Feedback
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D2A26] mt-1">
              Customer Reviews ({product.reviewCount})
            </h2>
          </div>

          <button
            onClick={() => setIsReviewModalOpen(true)}
            className="px-6 py-3 rounded-full bg-[#2D2A26] hover:bg-[#403B34] text-[#FAF7F2] text-xs font-semibold shadow-sm flex items-center gap-2"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Rating Breakdown Overview */}
        <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EFE8DE] shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Average Rating */}
          <div className="md:col-span-4 text-center md:text-left md:border-r border-[#F0EAE1] md:pr-8">
            <span className="font-serif text-5xl sm:text-6xl font-semibold text-[#2D2A26]">
              {product.rating.toFixed(1)}
            </span>
            <div className="mt-2 flex justify-center md:justify-start">
              <RatingStars rating={product.rating} size="lg" />
            </div>
            <p className="text-xs text-[#7A7167] mt-2">
              Based on {product.reviewCount} verified reviews
            </p>
          </div>

          {/* Distribution Bars */}
          <div className="md:col-span-8 space-y-2">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = ratingCounts[stars as keyof typeof ratingCounts] || 0;
              const percentage = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : (stars === 5 ? 90 : 10);
              return (
                <div key={stars} className="flex items-center gap-3 text-xs">
                  <span className="w-12 text-[#6B635B] font-medium shrink-0">{stars} Stars</span>
                  <div className="flex-1 bg-[#F0EAE1] h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#C59B27] h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-[#8C8277] font-medium">{percentage}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {product.reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.userAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                    alt={rev.userName}
                    className="w-10 h-10 rounded-full object-cover border border-[#EAE2D7]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-[#2D2A26]">{rev.userName}</h4>
                      {rev.verifiedPurchase && (
                        <span className="text-[10px] bg-[#EBF2EC] text-[#3D5A40] px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                          <UserCheck className="w-3 h-3" /> Verified Buyer
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <RatingStars rating={rev.rating} size="sm" />
                      <span className="text-[11px] text-[#A89E94]">{rev.date}</span>
                    </div>
                  </div>
                </div>

                {rev.skinType && (
                  <span className="text-[10px] text-[#7A7167] bg-[#FAF7F2] border border-[#E5DDD2] px-2.5 py-1 rounded-full font-medium hidden sm:inline">
                    Skin: {rev.skinType}
                  </span>
                )}
              </div>

              <h5 className="font-serif text-sm sm:text-base font-semibold text-[#2D2A26]">
                {rev.title}
              </h5>

              <p className="text-xs sm:text-sm text-[#5A5148] leading-relaxed">
                {rev.comment}
              </p>

              <div className="pt-2 flex items-center gap-2 text-[11px] text-[#8C8277]">
                <button
                  onClick={() => addToast('Thank you!', 'Marked as helpful.', 'info')}
                  className="flex items-center gap-1 hover:text-[#2D2A26] transition-colors"
                >
                  <ThumbsUp className="w-3 h-3" /> Helpful ({rev.helpfulCount || 1})
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products Recommendation Slider */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-[#EAE2D7]">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
              Complete Your Routine
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D2A26] mt-1">
              You May Also Love
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Review Modal */}
      <WriteReviewModal
        product={product}
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
      />
    </div>
  );
};
