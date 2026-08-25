import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/product/ProductCard';
import { ProductCategory, SkinType } from '../types';
import { CATEGORIES } from '../data/categories';
import { 
  Filter, 
  SlidersHorizontal, 
  X, 
  Check, 
  ArrowUpDown, 
  Sparkles, 
  Tag, 
  RefreshCw 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'popular';

export const ShopPage: React.FC = () => {
  const { 
    products, 
    selectedCategory, 
    setSelectedCategory, 
    selectedSkinType, 
    setSelectedSkinType, 
    navigateTo 
  } = useShop();

  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  const skinTypes: (SkinType | 'All')[] = [
    'All',
    'Dry Skin',
    'Oily & Acne-Prone',
    'Sensitive Skin',
    'Combination Skin',
    'Dull & Pigmented'
  ];

  const categoryList: (ProductCategory | 'All')[] = [
    'All',
    'Handmade Soaps',
    'Natural Soaps',
    'Face & Body Care',
    'Soap Combos',
    'Best Sellers',
    'New Arrivals'
  ];

  // Filtering and sorting logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory !== 'All') {
        const matchMain = product.category === selectedCategory;
        const matchSecondary = product.secondaryCategories?.includes(selectedCategory);
        if (!matchMain && !matchSecondary) return false;
      }

      // Skin type filter
      if (selectedSkinType !== 'All') {
        const matchesType = product.suitableFor.includes(selectedSkinType) || product.suitableFor.includes('All Skin Types');
        if (!matchesType) return false;
      }

      // Price filter
      if (product.price > maxPrice) return false;

      // In stock filter
      if (inStockOnly && !product.inStock) return false;

      return true;
    }).sort((a, b) => {
      if (sortOption === 'price-low') return a.price - b.price;
      if (sortOption === 'price-high') return b.price - a.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      if (sortOption === 'popular') return (b.reviewCount || 0) - (a.reviewCount || 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, selectedCategory, selectedSkinType, maxPrice, inStockOnly, sortOption]);

  const activeFiltersCount = 
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedSkinType !== 'All' ? 1 : 0) +
    (maxPrice < 1000 ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedSkinType('All');
    setMaxPrice(1000);
    setInStockOnly(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Header Banner */}
      <div className="bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 border border-[#EAE2D7] mb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
            Glowistryy Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-[#2D2A26] mt-1">
            {selectedCategory === 'All' ? 'All Handcrafted Soaps' : selectedCategory}
          </h1>
          <p className="text-xs sm:text-sm text-[#786D62] mt-2 max-w-xl">
            Slow-cured with plant oils, pure herbs, and raw butters to give your skin a natural, healthy glow.
          </p>
        </div>

        {/* Quick Stats Pill */}
        <div className="flex items-center justify-center sm:justify-end gap-3 shrink-0">
          <div className="px-4 py-2.5 bg-[#FFFFFF] rounded-2xl border border-[#E0D5C7] text-center shadow-sm">
            <span className="block text-lg font-bold text-[#2D2A26]">{filteredProducts.length}</span>
            <span className="text-[10px] text-[#7A7167] uppercase font-semibold">Artisan Bars</span>
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm sticky top-24 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#F0EAE1]">
            <h3 className="font-serif text-base font-semibold text-[#2D2A26] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#8E7864]" />
              <span>Filters</span>
            </h3>
            {activeFiltersCount > 0 && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-[#8C4242] hover:underline font-semibold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>

          {/* Categories Filter */}
          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-3">
              Categories
            </label>
            <div className="space-y-1">
              {categoryList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                    selectedCategory === cat
                      ? 'bg-[#2D2A26] text-[#FAF7F2] font-semibold'
                      : 'text-[#5A5148] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Skin Type Filter */}
          <div className="pt-4 border-t border-[#F0EAE1]">
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-3">
              Skin Type
            </label>
            <div className="space-y-1">
              {skinTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedSkinType(type)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                    selectedSkinType === type
                      ? 'bg-[#EBF2EC] text-[#3D5A40] font-semibold border border-[#D4E3D6]'
                      : 'text-[#5A5148] hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span>{type}</span>
                  {selectedSkinType === type && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="pt-4 border-t border-[#F0EAE1]">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-[#423C36] uppercase tracking-wider">
                Max Price
              </label>
              <span className="text-xs font-bold text-[#2D2A26]">Up to ₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="200"
              max="1000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#2D2A26] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#8C8277] mt-1">
              <span>₹200</span>
              <span>₹1000</span>
            </div>
          </div>

          {/* In Stock Toggle */}
          <div className="pt-4 border-t border-[#F0EAE1]">
            <label className="flex items-center justify-between cursor-pointer text-xs font-medium text-[#423C36]">
              <span>In Stock Only</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded text-[#2D2A26] focus:ring-0 accent-[#2D2A26] w-4 h-4"
              />
            </label>
          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-9 space-y-6">
          {/* Top Sort & Mobile Filter Toggle Bar */}
          <div className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#EFE8DE] shadow-sm flex flex-wrap items-center justify-between gap-4">
            {/* Mobile filter button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden px-4 py-2 bg-[#FAF7F2] text-[#2D2A26] border border-[#E0D5C7] rounded-full text-xs font-semibold flex items-center gap-2"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}</span>
            </button>

            {/* Active Filter Badges */}
            <div className="hidden sm:flex flex-wrap items-center gap-2">
              {selectedCategory !== 'All' && (
                <span className="bg-[#FAF7F2] border border-[#E5DDD2] text-[#2D2A26] text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5">
                  Category: {selectedCategory}
                  <button onClick={() => setSelectedCategory('All')} className="text-[#8C4242]">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {selectedSkinType !== 'All' && (
                <span className="bg-[#EBF2EC] border border-[#D4E3D6] text-[#3D5A40] text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5">
                  Skin: {selectedSkinType}
                  <button onClick={() => setSelectedSkinType('All')} className="text-[#3D5A40]">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {maxPrice < 1000 && (
                <span className="bg-[#FAF7F2] border border-[#E5DDD2] text-[#2D2A26] text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5">
                  &le; ₹{maxPrice}
                  <button onClick={() => setMaxPrice(1000)} className="text-[#8C4242]">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 ml-auto">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#8E7864]" />
              <span className="text-xs text-[#7A7167] font-medium hidden sm:inline">Sort by:</span>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-3xl p-12 text-center border border-[#EFE8DE] shadow-sm">
              <Sparkles className="w-10 h-10 text-[#C59B27] mx-auto mb-3" />
              <h3 className="font-serif text-xl font-medium text-[#2D2A26]">
                No artisan bars match your exact filters
              </h3>
              <p className="text-xs text-[#786D62] mt-1 max-w-sm mx-auto">
                Try widening your price range or switching your skin type preference to discover more bars.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#2D2A26] text-[#FAF7F2] text-xs font-semibold hover:bg-[#403B34] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#2D2A26]/50 backdrop-blur-sm"
            />

            <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.3 }}
                className="w-screen max-w-xs bg-[#FAF7F2] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-[#EAE2D7]">
                    <h3 className="font-serif text-lg font-semibold text-[#2D2A26]">
                      Filter Products
                    </h3>
                    <button
                      onClick={() => setIsMobileFilterOpen(false)}
                      className="p-1 rounded-full text-[#7A7167]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Categories */}
                  <div>
                    <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-2">
                      Categories
                    </label>
                    <div className="space-y-1">
                      {categoryList.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat);
                            setIsMobileFilterOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium ${
                            selectedCategory === cat ? 'bg-[#2D2A26] text-white' : 'text-[#4A423A]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Skin Type */}
                  <div>
                    <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-2">
                      Skin Type
                    </label>
                    <div className="space-y-1">
                      {skinTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setSelectedSkinType(type);
                            setIsMobileFilterOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium ${
                            selectedSkinType === type ? 'bg-[#EBF2EC] text-[#3D5A40] font-bold' : 'text-[#4A423A]'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#EAE2D7] space-y-2">
                  <button
                    onClick={() => {
                      handleResetFilters();
                      setIsMobileFilterOpen(false);
                    }}
                    className="w-full py-2.5 border border-[#D9CFC4] rounded-full text-xs font-semibold text-[#2D2A26]"
                  >
                    Reset Filters
                  </button>
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="w-full py-2.5 bg-[#2D2A26] text-[#FAF7F2] rounded-full text-xs font-semibold"
                  >
                    Apply Filters
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
