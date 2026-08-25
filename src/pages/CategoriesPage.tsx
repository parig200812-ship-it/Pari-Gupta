import React from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/categories';
import { ArrowRight, Sparkles, Leaf, Heart, Package, Flame, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const CategoriesPage: React.FC = () => {
  const { navigateTo } = useShop();

  const getCategoryIcon = (name: string) => {
    switch (name) {
      case 'Handmade Soaps':
        return <Sparkles className="w-5 h-5 text-[#8C642A]" />;
      case 'Natural Soaps':
        return <Leaf className="w-5 h-5 text-[#3D5A40]" />;
      case 'Face & Body Care':
        return <Heart className="w-5 h-5 text-[#9E4B4B]" />;
      case 'Soap Combos':
        return <Package className="w-5 h-5 text-[#63558C]" />;
      case 'Best Sellers':
        return <Flame className="w-5 h-5 text-[#B87A44]" />;
      default:
        return <Star className="w-5 h-5 text-[#C59B27]" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
          Artisanal Categories
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#2D2A26]">
          Explore by Category
        </h1>
        <p className="text-xs sm:text-base text-[#786D62] leading-relaxed">
          From invigorating morning facial scrubs to soothing bedtime aromatherapy bars, find the handcrafted creation that speaks to your skin.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CATEGORIES.map((cat, idx) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            onClick={() => navigateTo('shop', undefined, cat.id)}
            className="group bg-[#FFFFFF] rounded-3xl border border-[#EFE8DE] hover:border-[#DECFC0] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
          >
            {/* Image Box */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F6F1EA]">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2A26]/60 via-transparent to-transparent" />
              
              <div className="absolute top-4 left-4 w-10 h-10 rounded-2xl bg-[#FFFFFF]/90 backdrop-blur-md flex items-center justify-center shadow-md">
                {getCategoryIcon(cat.name)}
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF7F2]">
                <div>
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-[#EED5CE]">
                    {cat.count} Handcrafted Formulations
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium">
                    {cat.name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Description & Button */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#8E7864] mb-1">
                  {cat.tagline}
                </p>
                <p className="text-xs text-[#6B635B] leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F4EFEA] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#2D2A26] group-hover:text-[#68523A] transition-colors">
                  Shop this category
                </span>
                <div className="w-8 h-8 rounded-full bg-[#FAF7F2] group-hover:bg-[#2D2A26] text-[#2D2A26] group-hover:text-[#FAF7F2] flex items-center justify-center transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
