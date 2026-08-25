import React from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles, Leaf, Heart, ShieldCheck, ArrowRight, Droplet } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16 sm:space-y-24">
      {/* 1. Hero Brand Narrative */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D] px-3 py-1 bg-[#EBF2EC] rounded-full inline-block">
          Our Heritage & Story
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-[#2D2A26] leading-tight">
          Where Glow Meets Care.
        </h1>
        <p className="font-serif italic text-lg sm:text-xl text-[#785E48]">
          “Glowistryy was created around a simple idea — everyday skincare should feel special, honest, and truly restorative.”
        </p>
        <p className="text-xs sm:text-base text-[#665D55] leading-relaxed font-sans pt-2">
          In a world inundated with synthetic detergents masquerading as soap, Glowistryy returns to the ancient art of cold saponification. We formulate small batches using virgin botanical oils, native herbs, and pure therapeutic essential oils.
        </p>
      </section>

      {/* 2. Visual Story Grid */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-6 space-y-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#8E7864]">
            Artisan Saponification
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26]">
            Cured for 30 Days in Small Batches
          </h2>
          <p className="text-xs sm:text-sm text-[#5A5148] leading-relaxed">
            Unlike commercial factories that boil away natural vegetable glycerin for separate sale, our cold-process method preserves 100% of this moisture-locking humectant within every single bar.
          </p>
          <p className="text-xs sm:text-sm text-[#5A5148] leading-relaxed">
            Each batch is hand-mixed, poured into wooden molds, individually hand-cut with steel wire, and cured on cedar racks for a minimum of 4 to 6 weeks. The result is a dense, creamy, long-lasting bar with skin-caressing lather.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D7] flex-1">
              <span className="block font-serif text-2xl font-semibold text-[#2D2A26]">100%</span>
              <span className="text-xs text-[#786D62]">Naturally Retained Glycerin</span>
            </div>
            <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D7] flex-1">
              <span className="block font-serif text-2xl font-semibold text-[#2D2A26]">Zero</span>
              <span className="text-xs text-[#786D62]">Artificial Preservatives</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#E8DFC5] bg-[#F6F0E6]">
            <img
              src="https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=1000&q=80"
              alt="Glowistryy Handcrafted Cold Process Soap Batch"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Core Pillars (4 cards) */}
      <section className="bg-[#FAF7F2] rounded-[3rem] p-8 sm:p-14 border border-[#EAE2D7] space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
            Our Guiding Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D2A26]">
            The 4 Glowistryy Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-2">
            <span className="text-3xl">🌿</span>
            <h3 className="font-serif text-lg font-semibold text-[#2D2A26]">Pure Botanicals</h3>
            <p className="text-xs text-[#786D62] leading-relaxed">
              We source raw turmeric from Lakadong, saffron from Pampore, and cold-pressed coconut oils from Kerala.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-2">
            <span className="text-3xl">🧼</span>
            <h3 className="font-serif text-lg font-semibold text-[#2D2A26]">Slow Saponification</h3>
            <p className="text-xs text-[#786D62] leading-relaxed">
              We never rush the cure. 30 days of gentle evaporation produces a hard bar that won’t melt away easily.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-2">
            <span className="text-3xl">✨</span>
            <h3 className="font-serif text-lg font-semibold text-[#2D2A26]">Skin-Loving Nourishment</h3>
            <p className="text-xs text-[#786D62] leading-relaxed">
              Enriched with unrefined shea butter, sweet almond oil, and cold-pressed castor oil for micro-bubbling lather.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-2">
            <span className="text-3xl">💚</span>
            <h3 className="font-serif text-lg font-semibold text-[#2D2A26]">Zero Waste & Vegan</h3>
            <p className="text-xs text-[#786D62] leading-relaxed">
              Wrapped exclusively in recycled seed paper and biodegradable kraft cartons. 100% cruelty-free.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Call to Action Banner */}
      <section className="text-center max-w-xl mx-auto space-y-6 pt-4">
        <h3 className="font-serif text-3xl font-medium text-[#2D2A26]">
          Ready to experience the Glowistryy difference?
        </h3>
        <p className="text-xs sm:text-sm text-[#786D62]">
          Step into a daily bathing ritual that treats your skin with the reverence and gentleness it deserves.
        </p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-8 py-4 rounded-full bg-[#2D2A26] hover:bg-[#403B34] text-[#FAF7F2] font-semibold text-xs sm:text-sm shadow-xl transition-all inline-flex items-center gap-2"
        >
          <span>Explore Our Artisanal Soaps</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
};
