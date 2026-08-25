import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Leaf, 
  Sparkles, 
  Heart, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  Package, 
  RefreshCw, 
  Instagram, 
  MessageCircle, 
  Phone 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, addToast } = useShop();
  const [emailInput, setEmailInput] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) {
      addToast('Please enter a valid email', '', 'warning');
      return;
    }

    addToast(
      'Welcome to Glowistryy Circle! 🌸',
      'Use code GLOW10 for 10% off your first order.',
      'success'
    );
    setEmailInput('');
  };

  return (
    <footer className="bg-[#332D26] text-[#FDFBF7] pt-16 pb-24 md:pb-12 border-t border-[#4A4238] mt-20">
      {/* Brand Trust Badges Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 border-b border-[#4A4238]/60">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#3D362E] flex items-center justify-center text-[#A3B18A] mb-3 border border-[#4A4238]">
              <Leaf className="w-6 h-6" />
            </div>
            <h4 className="font-serif italic text-base text-[#FDFBF7]">100% Plant-Based</h4>
            <p className="text-xs text-[#C9BFB5] mt-1">Pure cold-pressed botanical oils & raw butters</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#3D362E] flex items-center justify-center text-[#F2C9CC] mb-3 border border-[#4A4238]">
              <Heart className="w-6 h-6" />
            </div>
            <h4 className="font-serif italic text-base text-[#FDFBF7]">Cruelty Free</h4>
            <p className="text-xs text-[#C9BFB5] mt-1">Never tested on animals, ethically handcrafted</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#3D362E] flex items-center justify-center text-[#D4AF37] mb-3 border border-[#4A4238]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="font-serif italic text-base text-[#FDFBF7]">Cold-Process Cured</h4>
            <p className="text-xs text-[#C9BFB5] mt-1">Aged 30+ days for silky natural glycerin richness</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#3D362E] flex items-center justify-center text-[#E8D5C4] mb-3 border border-[#4A4238]">
              <Package className="w-6 h-6" />
            </div>
            <h4 className="font-serif italic text-base text-[#FDFBF7]">Eco-Luxury Packaging</h4>
            <p className="text-xs text-[#C9BFB5] mt-1">Plastic-free biodegradable kraft keepsake boxes</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#3D362E] border border-[#4A4238] flex items-center justify-center text-[#A3B18A]">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="font-serif italic text-2xl tracking-tight text-[#FDFBF7]">
                Glowistryy
              </span>
            </div>
            <p className="text-sm font-serif italic text-[#C9BFB5] mb-4 leading-relaxed">
              “Where Glow Meets Care.”
            </p>
            <p className="text-xs text-[#A3998E] leading-relaxed max-w-sm mb-6">
              Glowistryy was created around a simple idea — everyday skincare should feel special. We craft small batches of gentle, restorative cold-process soaps designed to nourish both skin and soul.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#3D362E] hover:bg-[#4A4238] border border-[#4A4238] flex items-center justify-center text-[#FDFBF7] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919820145678"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#3D362E] hover:bg-[#4A4238] border border-[#4A4238] flex items-center justify-center text-[#FDFBF7] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <button
                onClick={() => navigateTo('contact')}
                className="w-9 h-9 rounded-full bg-[#3D362E] hover:bg-[#4A4238] border border-[#4A4238] flex items-center justify-center text-[#FDFBF7] transition-colors"
                aria-label="Email Support"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Shop Links */}
          <div className="md:col-span-2">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#FDFBF7] mb-4">
              Shop Collections
            </h5>
            <ul className="space-y-2.5 text-xs text-[#A3998E]">
              <li>
                <button onClick={() => navigateTo('shop', undefined, 'Handmade Soaps')} className="hover:text-[#FDFBF7] transition-colors">
                  Handmade Soaps
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('shop', undefined, 'Natural Soaps')} className="hover:text-[#FDFBF7] transition-colors">
                  Natural Soaps
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('shop', undefined, 'Soap Combos')} className="hover:text-[#FDFBF7] transition-colors">
                  Gift Combos & Sets
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('shop', undefined, 'Best Sellers')} className="hover:text-[#FDFBF7] transition-colors">
                  Best Sellers
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('shop', undefined, 'New Arrivals')} className="hover:text-[#FDFBF7] transition-colors">
                  New Arrivals
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-2">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#FDFBF7] mb-4">
              Customer Care
            </h5>
            <ul className="space-y-2.5 text-xs text-[#A3998E]">
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-[#FDFBF7] transition-colors">
                  FAQs & Soap Care
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('account')} className="hover:text-[#FDFBF7] transition-colors">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-[#FDFBF7] transition-colors">
                  Shipping & Returns
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-[#FDFBF7] transition-colors">
                  Custom & Wedding Favors
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-[#FDFBF7] transition-colors">
                  Our Artisanal Journey
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-4">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#FDFBF7] mb-2">
              Join the Glow Sanctuary
            </h5>
            <p className="text-xs text-[#A3998E] mb-4 leading-relaxed">
              Subscribe to receive weekly batch launch alerts, gentle skincare wisdom, and an instant 10% coupon code.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-[#241F1A] border border-[#4A4238] rounded-full py-2.5 pl-4 pr-12 text-xs text-[#FDFBF7] placeholder-[#7D7468] focus:outline-none focus:border-[#A3B18A] transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-full bg-[#A3B18A] text-white hover:bg-[#8F9E77] flex items-center justify-center transition-colors shadow-sm"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-[10px] text-[#A3998E]">
                We respect your privacy. No spam, just gentle botanical care.
              </span>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-[#4A4238]/60 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A3998E] gap-3">
        <p>© 2026 Glowistryy. All rights reserved. Handcrafted with care in India.</p>
        <p className="flex items-center gap-1">
          Crafted for radiant skin 🌿 <span className="text-[#D4AF37] font-serif italic">“Where Glow Meets Care.”</span>
        </p>
      </div>
    </footer>
  );
};
