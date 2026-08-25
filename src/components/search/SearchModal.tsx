import React, { useState, useMemo } from 'react';
import { useShop } from '../../context/ShopContext';
import { Modal } from '../ui/Modal';
import { RatingStars } from '../ui/RatingStars';
import { Search, X, Sparkles, ArrowRight, ShoppingBag, Leaf, Tag } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    products,
    navigateTo,
    addToCart
  } = useShop();

  const [searchTerm, setSearchTerm] = useState('');

  const trendingTags = [
    'Rose Glow',
    'Turmeric & Honey',
    'Dry Skin',
    'Sensitive Skin',
    'Coffee Scrub',
    'Charcoal Detox',
    'Combos',
    'Lavender'
  ];

  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase().trim();

    return products.filter((product) => {
      const matchName = product.name.toLowerCase().includes(term);
      const matchTagline = product.tagline.toLowerCase().includes(term);
      const matchCategory = product.category.toLowerCase().includes(term);
      const matchDescription = product.description.toLowerCase().includes(term);
      const matchSkinType = product.suitableFor.some(st => st.toLowerCase().includes(term));
      const matchIngredients = product.ingredients.some(ing => ing.name.toLowerCase().includes(term));
      const matchBenefits = product.benefits.some(b => b.toLowerCase().includes(term));

      return matchName || matchTagline || matchCategory || matchDescription || matchSkinType || matchIngredients || matchBenefits;
    });
  }, [searchTerm, products]);

  const handleSelectProduct = (productId: string) => {
    setIsSearchOpen(false);
    setSearchTerm('');
    navigateTo('product-detail', productId);
  };

  const handleClose = () => {
    setIsSearchOpen(false);
    setSearchTerm('');
  };

  return (
    <Modal isOpen={isSearchOpen} onClose={handleClose} maxWidth="2xl">
      <div className="space-y-6">
        {/* Search Input Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A3998E]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, ingredient (rose, turmeric), or skin need (dry skin, acne)..."
            autoFocus
            className="w-full bg-[#F5F5F0] border border-[#E8D5C4]/60 rounded-2xl py-3.5 pl-12 pr-10 text-sm text-[#4A4238] placeholder-[#A3998E] focus:outline-none focus:border-[#4A4238] transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#A3998E] hover:text-[#4A4238]"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Suggested Trending Tags */}
        {!searchTerm && (
          <div className="space-y-3">
            <span className="text-[10px] font-bold text-[#7D7468] uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Popular Searches
            </span>
            <div className="flex flex-wrap gap-2">
              {trendingTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchTerm(tag)}
                  className="px-3.5 py-1.5 rounded-full bg-[#F5F5F0] hover:bg-[#E8D5C4]/30 text-xs font-medium text-[#4A4238] border border-[#E8D5C4]/50 transition-colors flex items-center gap-1"
                >
                  <Tag className="w-3 h-3 text-[#A3B18A]" />
                  <span>{tag}</span>
                </button>
              ))}
            </div>

            {/* Quick Category links */}
            <div className="pt-4 border-t border-[#E8D5C4]/30">
              <span className="text-[10px] font-bold text-[#7D7468] uppercase tracking-widest block mb-2">
                Browse Collections
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {['Handmade Soaps', 'Natural Soaps', 'Face & Body Care', 'Soap Combos', 'Best Sellers', 'New Arrivals'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchTerm('');
                      navigateTo('shop', undefined, cat as any);
                    }}
                    className="p-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F9F7F2] border border-[#E8D5C4]/40 text-left text-xs font-medium text-[#4A4238] flex items-center justify-between transition-colors group"
                  >
                    <span>{cat}</span>
                    <ArrowRight className="w-3 h-3 text-[#A3998E] group-hover:text-[#4A4238] transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Search Results List */}
        {searchTerm && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#7D7468]">
              <span>
                Found <strong className="text-[#4A4238]">{searchResults.length}</strong> results for &ldquo;{searchTerm}&rdquo;
              </span>
              {searchResults.length > 0 && (
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigateTo('shop');
                  }}
                  className="text-[#A3B18A] hover:underline font-bold text-[10px] uppercase tracking-wider"
                >
                  View in catalog
                </button>
              )}
            </div>

            {searchResults.length === 0 ? (
              <div className="text-center py-12 bg-[#F9F7F2] rounded-2xl p-6 border border-[#E8D5C4]/40">
                <Leaf className="w-10 h-10 text-[#A3998E] mx-auto mb-3" />
                <h4 className="font-serif italic text-base text-[#4A4238]">
                  No matching artisan products found
                </h4>
                <p className="text-xs text-[#7D7468] mt-1 max-w-sm mx-auto">
                  Try searching for ingredients like &ldquo;Rose&rdquo;, &ldquo;Turmeric&rdquo;, &ldquo;Charcoal&rdquo; or skin types like &ldquo;Dry Skin&rdquo;.
                </p>
                <div className="flex justify-center gap-2 mt-4">
                  <button
                    onClick={() => setSearchTerm('Rose')}
                    className="px-3 py-1 bg-[#FFFFFF] border border-[#E8D5C4]/60 text-xs rounded-full font-medium text-[#4A4238]"
                  >
                    Search &ldquo;Rose&rdquo;
                  </button>
                  <button
                    onClick={() => setSearchTerm('Turmeric')}
                    className="px-3 py-1 bg-[#FFFFFF] border border-[#E8D5C4]/60 text-xs rounded-full font-medium text-[#4A4238]"
                  >
                    Search &ldquo;Turmeric&rdquo;
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-h-[55vh] overflow-y-auto space-y-3 pr-1">
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelectProduct(product.id)}
                    className="p-3 bg-[#FFFFFF] hover:bg-[#F9F7F2] border border-[#E8D5C4]/40 hover:border-[#E8D5C4]/80 rounded-2xl flex items-center justify-between gap-3 cursor-pointer transition-all shadow-sm group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-14 h-14 rounded-xl object-cover bg-[#F9F7F2] shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] uppercase font-bold text-[#A3B18A] tracking-wider">
                            {product.category}
                          </span>
                          <span className="text-[10px] text-[#A3998E]">• {product.weight}</span>
                        </div>
                        <h4 className="font-serif italic text-sm text-[#4A4238] truncate group-hover:text-[#A3B18A]">
                          {product.name}
                        </h4>
                        <p className="text-xs text-[#7D7468] truncate">
                          {product.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <span className="text-sm font-bold text-[#4A4238]">
                          ₹{product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <div className="text-[10px] text-[#A3998E] line-through">
                            ₹{product.originalPrice}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product, 1);
                        }}
                        className="p-2 rounded-full bg-[#A3B18A] hover:bg-[#8F9E77] text-white shadow-sm transition-colors"
                        aria-label="Add to cart"
                        title="Add to cart"
                      >
                        <ShoppingBag className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
