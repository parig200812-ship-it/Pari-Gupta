import React from 'react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { RatingStars } from '../ui/RatingStars';
import { Badge } from '../ui/Badge';
import { Heart, ShoppingBag, Eye, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, featured = false }) => {
  const { 
    navigateTo, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    setQuickViewProduct 
  } = useShop();

  const isSaved = isInWishlist(product.id);
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleCardClick = () => {
    navigateTo('product-detail', product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <motion.div
      id={`product-card-${product.id}`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className={`group relative bg-[#FFFFFF] rounded-3xl border border-[#E8D5C4]/40 hover:border-[#E8D5C4]/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgba(74,66,56,0.08)] transition-all duration-300 flex flex-col overflow-hidden cursor-pointer ${
        featured ? 'ring-1 ring-[#D4AF37]/40' : ''
      }`}
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F9F7F2]">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Second Image preview on hover if available */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate angle`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <Badge variant={product.isBestSeller ? 'gold' : product.isNewArrival ? 'sage' : 'blush'}>
              {product.badge}
            </Badge>
          )}
          {discountPercent > 0 && (
            <span className="bg-[#4A4238] text-white text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className={`absolute top-3 right-3 z-10 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 ${
            isSaved
              ? 'bg-[#FFFFFF] text-[#8E4B52] shadow-md scale-105'
              : 'bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] text-[#7D7468] hover:text-[#4A4238] shadow-sm'
          }`}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Actions Hover Overlay */}
        <div className="absolute bottom-3 left-3 right-3 hidden sm:flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-10">
          <button
            onClick={handleQuickView}
            className="flex-1 bg-[#FFFFFF]/95 hover:bg-[#FFFFFF] text-[#4A4238] text-[10px] uppercase tracking-widest font-bold py-2 px-3 rounded-full backdrop-blur-md shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 transition-all border border-[#E8D5C4]/40"
            aria-label="Quick View"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Scent & Skin Type mini pill */}
          <div className="flex items-center justify-between gap-2 mb-1.5 text-[10px] uppercase tracking-wider text-[#7D7468]">
            <span className="truncate max-w-[150px] font-bold text-[#A3B18A]">
              {product.suitableFor[0]}
            </span>
            <span className="text-[#A3998E] font-medium shrink-0">
              {product.weight}
            </span>
          </div>

          {/* Product Name */}
          <h3 className="font-serif italic text-base sm:text-lg text-[#4A4238] group-hover:text-[#A3B18A] transition-colors leading-snug line-clamp-1">
            {product.name}
          </h3>

          {/* Tagline / Subtitle */}
          <p className="text-xs text-[#7D7468] mt-1 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>

          {/* Rating */}
          <div className="mt-2.5 flex items-center gap-1.5">
            <RatingStars rating={product.rating} size="sm" showCount count={product.reviewCount} />
          </div>
        </div>

        {/* Price & Add to Cart button */}
        <div className="mt-4 pt-3 border-t border-[#E8D5C4]/30 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-bold text-[#4A4238]">
              ₹{product.price}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#A3998E] line-through font-normal">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="px-3.5 py-1.5 rounded-full bg-[#A3B18A] hover:bg-[#8F9E77] text-white transition-all duration-200 text-[10px] uppercase tracking-wider font-bold flex items-center gap-1.5 shadow-sm active:scale-95"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
