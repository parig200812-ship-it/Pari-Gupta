import React from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/product/ProductCard';
import { Heart, ShoppingBag, ArrowRight, Trash2, Sparkles } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, products, addToCart, clearWishlist, navigateTo, addToast } = useShop();

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  const handleMoveAllToCart = () => {
    wishlistProducts.forEach(product => {
      addToCart(product, 1);
    });
    addToast('Moved to Basket!', 'All saved favorites added to cart.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 border border-[#EAE2D7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#8C642A] flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 fill-[#8C642A]" /> Saved Rituals
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26] mt-1">
            My Wishlist ({wishlistProducts.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#786D62] mt-1">
            Your saved skincare essentials and handcrafted bars.
          </p>
        </div>

        {wishlistProducts.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleMoveAllToCart}
              className="px-5 py-2.5 rounded-full bg-[#2D2A26] hover:bg-[#403B34] text-[#FAF7F2] text-xs font-semibold shadow-md flex items-center gap-2 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Move All to Basket</span>
            </button>

            <button
              onClick={clearWishlist}
              className="p-2.5 rounded-full border border-[#D9CFC4] hover:bg-[#FFFFFF] text-[#8C4242] transition-colors"
              title="Clear Wishlist"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Wishlist Items Grid or Empty State */}
      {wishlistProducts.length === 0 ? (
        <div className="bg-[#FFFFFF] rounded-3xl p-12 text-center border border-[#EFE8DE] shadow-sm max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#FDF0EE] text-[#B84E4E] flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-medium text-[#2D2A26]">
            Your wishlist is empty
          </h3>
          <p className="text-xs sm:text-sm text-[#786D62] leading-relaxed">
            Explore our small-batch cold process creations and tap the heart icon on any bar to save it for later.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="mt-2 px-8 py-3.5 rounded-full bg-[#2D2A26] text-[#FAF7F2] text-xs font-semibold hover:bg-[#403B34] transition-all inline-flex items-center gap-2"
          >
            <span>Discover Best Sellers</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
