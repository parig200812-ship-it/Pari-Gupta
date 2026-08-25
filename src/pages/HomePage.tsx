import React, { useRef } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/product/ProductCard';
import { CATEGORIES } from '../data/categories';
import { 
  Sparkles, 
  Leaf, 
  Heart, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Percent, 
  Check, 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  Package, 
  Droplet 
} from 'lucide-react';
import { motion } from 'motion/react';

export const HomePage: React.FC = () => {
  const { products, navigateTo, applyCoupon, setIsCartOpen } = useShop();

  const bestSellerScrollRef = useRef<HTMLDivElement>(null);

  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 4);
  const bestSellerProducts = products.filter(p => p.isBestSeller);
  const newArrivalsProducts = products.filter(p => p.isNewArrival || p.category === 'Soap Combos');

  const scrollBestSellers = (direction: 'left' | 'right') => {
    if (bestSellerScrollRef.current) {
      const offset = direction === 'left' ? -320 : 320;
      bestSellerScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const customerTestimonials = [
    {
      id: 't-1',
      name: 'Aditi Deshmukh',
      location: 'Mumbai',
      rating: 5,
      productName: 'Rose Glow Handmade Soap',
      comment: 'I switched to Glowistryy 3 months ago and my skin has never looked so naturally dewy! It smells like fresh morning rose garden and never feels tight or dry.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 't-2',
      name: 'Dr. Rohan Verma',
      location: 'Bengaluru',
      rating: 5,
      productName: 'Charcoal Detox Soap',
      comment: 'As someone who workouts daily, the Charcoal bar is my holy grail. It clears sweat and prevents clogged pores while feeling extraordinarily gentle.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 't-3',
      name: 'Sunita Rao',
      location: 'New Delhi',
      rating: 5,
      productName: 'Glowistryy Self-Care Combo',
      comment: 'The packaging itself is a work of art. The soaps are super rich and cured to perfection. Gave these as wedding hampers and everyone was raving!',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-6 sm:pt-10 pb-12 sm:pb-20">
        {/* Background botanical gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F4E3DC]/40 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E3EBE3]/50 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 space-y-6 text-center lg:text-left"
            >
              {/* Brand Tag / Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2EC] border border-[#D4E3D6] text-xs font-semibold text-[#3D5A40]">
                <Leaf className="w-3.5 h-3.5 text-[#5B785D]" />
                <span>100% Cold-Process Artisanal Skincare</span>
              </div>

              {/* Main Heading */}
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#2D2A26] tracking-tight leading-[1.08]">
                Natural Care.<br />
                <span className="italic font-serif text-[#785E48]">Everyday Glow.</span>
              </h1>

              {/* Subheading */}
              <p className="text-sm sm:text-base md:text-lg text-[#6B6156] max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
                Handcrafted soaps made with care to bring a little more glow to your everyday routine. Cured in micro-batches with pure botanical oils, unrefined butters, and therapeutic essential aromatics.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => navigateTo('shop')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#2D2A26] hover:bg-[#403B34] text-[#FAF7F2] font-semibold text-sm shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => navigateTo('categories')}
                  className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#FFFFFF] hover:bg-[#FAF7F2] text-[#2D2A26] border border-[#D9CFC4] font-semibold text-sm transition-colors shadow-sm"
                >
                  Explore Collection
                </button>
              </div>

              {/* Key Trust Micro-Pills */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#7A7065]">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#5B785D]" /> Zero Harsh Chemicals
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#5B785D]" /> 30-Day Aged Curing
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#5B785D]" /> Cruelty-Free
                </span>
              </div>
            </motion.div>

            {/* Right Visual Soap Hero Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Visual Card */}
                <div className="relative aspect-[4/3] sm:aspect-[5/4] rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(45,42,38,0.12)] border border-[#E8DFC5] bg-[#F6F0E6]">
                  <img
                    src="https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=1200&q=85"
                    alt="Artisan handmade soap by Glowistryy"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D2A26]/50 via-transparent to-transparent" />
                  
                  {/* Overlay text on image */}
                  <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F2]">
                    <span className="text-[11px] uppercase tracking-widest font-semibold text-[#EED5CE]">
                      Signature Creation
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium mt-0.5">
                      Rose Glow & Damask Petals Bar
                    </h3>
                  </div>
                </div>

                {/* Floating Badge 1: 100% Handcrafted */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  className="absolute -top-4 -left-4 sm:-left-6 bg-[#FFFFFF] p-3.5 rounded-2xl shadow-xl border border-[#EAE2D7] flex items-center gap-3 backdrop-blur-md"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FBF4E8] flex items-center justify-center text-[#C59B27]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#2D2A26]">Handcrafted with Care</p>
                    <p className="text-[10px] text-[#7A7167]">Micro-batch Cold Saponification</p>
                  </div>
                </motion.div>

                {/* Floating Badge 2: Special Offer Tag */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-5 -right-4 sm:-right-6 bg-[#FFFFFF] p-3.5 rounded-2xl shadow-xl border border-[#EAE2D7] flex items-center gap-3 cursor-pointer hover:bg-[#FAF7F2] transition-colors"
                  onClick={() => {
                    applyCoupon('GLOW10');
                    setIsCartOpen(true);
                  }}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EBF2EC] flex items-center justify-center text-[#4A634D]">
                    <Percent className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#2D2A26]">10% OFF Coupon</p>
                    <p className="text-[10px] text-[#5B785D] font-semibold">Code: GLOW10 Applied</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES BROWSER STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-[#8E7864]">
              Artisanal Repertoire
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D2A26] mt-1">
              Explore by Category
            </h2>
          </div>
          <button
            onClick={() => navigateTo('categories')}
            className="text-xs sm:text-sm font-semibold text-[#68523A] hover:text-[#2D2A26] flex items-center gap-1 group"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigateTo('shop', undefined, cat.id)}
              className="group bg-[#FFFFFF] rounded-3xl p-3.5 border border-[#EFE8DE] hover:border-[#DECFC0] shadow-sm hover:shadow-md transition-all text-center cursor-pointer flex flex-col items-center"
            >
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-3 bg-[#F6F1EA]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-sm font-semibold text-[#2D2A26] group-hover:text-[#68523A] transition-colors line-clamp-1">
                {cat.name}
              </h3>
              <p className="text-[11px] text-[#8C8277] mt-0.5">
                {cat.count} items
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS (HORIZONTAL SHOWCASE) */}
      <section className="bg-[#F5EFE6]/60 py-16 border-y border-[#EAE2D7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] text-[#8C642A] text-xs font-semibold mb-2 border border-[#EEDDBF]">
                <Sparkles className="w-3.5 h-3.5" /> Customer Favorites
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-medium text-[#2D2A26]">
                Best Sellers
              </h2>
              <p className="text-xs sm:text-sm text-[#786D62] mt-1">
                Our most adored, small-batch cold process creations.
              </p>
            </div>

            {/* Scroll Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollBestSellers('left')}
                className="p-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#FAF7F2] text-[#2D2A26] border border-[#D9CFC4] shadow-sm transition-colors"
                aria-label="Previous best sellers"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollBestSellers('right')}
                className="p-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#FAF7F2] text-[#2D2A26] border border-[#D9CFC4] shadow-sm transition-colors"
                aria-label="Next best sellers"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Horizontal scroll container */}
          <div
            ref={bestSellerScrollRef}
            className="flex gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth"
          >
            {bestSellerProducts.map((product) => (
              <div key={product.id} className="w-[280px] sm:w-[300px] shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS (GRID) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
            Pure Plant Nutrition
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26] mt-1">
            Featured Creations
          </h2>
          <p className="text-xs sm:text-sm text-[#786D62] mt-2">
            Each bar is enriched with therapeutic botanicals, raw forest honey, and rich seed butters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} featured />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => navigateTo('shop')}
            className="px-8 py-3.5 rounded-full bg-[#FFFFFF] hover:bg-[#FAF7F2] text-[#2D2A26] border border-[#D9CFC4] font-semibold text-xs sm:text-sm transition-all shadow-sm hover:shadow inline-flex items-center gap-2"
          >
            <span>View Complete Artisanal Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. SPECIAL PROMOTIONAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.5rem] bg-[#2D2A26] text-[#FAF7F2] overflow-hidden p-8 sm:p-14 shadow-2xl border border-[#403B34]">
          {/* Decorative shapes */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#8E7864]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#4A634D]/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3F3A34] text-[#EED5CE] text-xs font-semibold uppercase tracking-wider">
                <Percent className="w-3.5 h-3.5 text-[#EED5CE]" /> Limited Edition Offer
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#FAF7F2] leading-tight">
                Glow More, Save More
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-[#D4C9BC] max-w-lg mx-auto lg:mx-0 leading-relaxed font-sans">
                Get special offers on selected Glowistryy products. Save 20% on all orders above ₹799 with coupon code <strong className="text-[#FAF7F2]">GLOW20</strong>, or bundle our signature 4-bar self-care combo box.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => {
                    applyCoupon('GLOW20');
                    navigateTo('shop');
                  }}
                  className="px-8 py-3.5 rounded-full bg-[#FAF7F2] hover:bg-[#FFFFFF] text-[#2D2A26] font-semibold text-xs sm:text-sm shadow-xl transition-all"
                >
                  Shop Offers
                </button>

                <button
                  onClick={() => navigateTo('product-detail', 'glow-08')}
                  className="px-6 py-3.5 rounded-full bg-[#3F3A34] hover:bg-[#4D4740] text-[#FAF7F2] border border-[#524B43] font-semibold text-xs sm:text-sm transition-all"
                >
                  Explore Gift Combo
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm aspect-square rounded-3xl overflow-hidden shadow-2xl border border-[#4F473E] bg-[#1E1B18]">
                <img
                  src="https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=800&q=80"
                  alt="Special Offer Handmade Soap Set"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute top-4 right-4 bg-[#FFFFFF] text-[#2D2A26] px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  Save 27%
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-[#8E7864]">
              Freshly Cured Batches
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D2A26] mt-1">
              New Arrivals
            </h2>
          </div>
          <button
            onClick={() => navigateTo('shop', undefined, 'New Arrivals')}
            className="text-xs sm:text-sm font-semibold text-[#68523A] hover:text-[#2D2A26] flex items-center gap-1 group"
          >
            <span>View All New</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newArrivalsProducts.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. WHY GLOWISTRYY? (4 FEATURE CARDS) */}
      <section className="bg-[#FAF7F2] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
              Our Promise
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26] mt-1">
              Why Glowistryy?
            </h2>
            <p className="text-xs sm:text-sm text-[#786D62] mt-2">
              We reject industrial shortcuts. Every bar is a celebration of mindful craftsmanship and skin health.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#EBF2EC] flex items-center justify-center text-[#3D5A40] mb-4 text-2xl">
                🌿
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2D2A26] mb-2">
                Handmade with Care
              </h3>
              <p className="text-xs text-[#786D62] leading-relaxed">
                Hand-poured and cold-cured for over 30 days to retain naturally occurring skin-pampering glycerin.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#FDF0EE] flex items-center justify-center text-[#9E4B4B] mb-4 text-2xl">
                ✨
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2D2A26] mb-2">
                Everyday Glow
              </h3>
              <p className="text-xs text-[#786D62] leading-relaxed">
                Gentle brightening botanicals like Kashmiri saffron, Lakadong turmeric, and Damask rose petals.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#FBF4E8] flex items-center justify-center text-[#8C642A] mb-4 text-2xl">
                🧼
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2D2A26] mb-2">
                Thoughtfully Crafted
              </h3>
              <p className="text-xs text-[#786D62] leading-relaxed">
                100% free from sulfates, parabens, synthetic fragrances, and artificial hardeners.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm hover:shadow-md transition-all text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-2xl bg-[#EBF2EC] flex items-center justify-center text-[#3D5A40] mb-4 text-2xl">
                💚
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2D2A26] mb-2">
                Skin-Loving Ingredients
              </h3>
              <p className="text-xs text-[#786D62] leading-relaxed">
                Cold-pressed virgin coconut oil, sweet almond oil, unrefined shea butter, and pure therapeutic extracts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS & TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#8E7864]">
            Community Love
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26] mt-1">
            Loved by Skincare Enthusiasts
          </h2>
          <p className="text-xs sm:text-sm text-[#786D62] mt-2">
            Real stories and glow transformations from our verified customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {customerTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#C59B27] text-[#C59B27]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#E0D5C7]" />
                </div>

                <p className="text-xs sm:text-sm text-[#4A423A] leading-relaxed italic mb-4">
                  &ldquo;{t.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F4EFEA] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#EAE2D7]"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#2D2A26]">{t.name}</h4>
                    <p className="text-[11px] text-[#8C8277]">{t.location} • Verified Buyer</p>
                  </div>
                </div>

                <span className="text-[10px] font-semibold text-[#5B785D] bg-[#EBF2EC] px-2 py-0.5 rounded-full">
                  {t.productName.split(' ')[0]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. INSTAGRAM & GLOW RITUAL GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF7F2] rounded-3xl p-8 sm:p-12 border border-[#EAE2D7] text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#5B785D]">
            Join the Conversation
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D2A26] mt-1">
            #GlowWithCare on Instagram
          </h3>
          <p className="text-xs sm:text-sm text-[#786D62] mt-1 max-w-md mx-auto">
            Tag @glowistryy in your bathroom shelfies and unboxing rituals to be featured.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#F6F1EA] shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=500&q=80"
                alt="Soap ritual 1"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#F6F1EA] shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=500&q=80"
                alt="Soap ritual 2"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#F6F1EA] shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1608248597359-5f257a6e1ea0?auto=format&fit=crop&w=500&q=80"
                alt="Soap ritual 3"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#F6F1EA] shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80"
                alt="Soap ritual 4"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
