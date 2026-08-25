import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  Leaf, 
  Sparkles, 
  Percent, 
  ShieldCheck, 
  Truck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { 
    activePage, 
    navigateTo, 
    cartCount, 
    wishlist, 
    setIsSearchOpen, 
    setIsCartOpen,
    applyCoupon
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  const announcements = [
    { text: '✨ Free Botanical Shipping on orders above ₹499', highlight: 'Use GLOW10 for 10% OFF' },
    { text: '🌿 100% Handcrafted Cold-Process Soaps with Pure Essential Oils', highlight: 'Clean & Cruelty-Free' },
    { text: '🧼 Special Offer: Save 27% on Self-Care Soap Combos', highlight: 'Shop Gift Sets' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIndex(prev => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [announcements.length]);

  const navLinks = [
    { name: 'Home', page: 'home' as const },
    { name: 'Shop All', page: 'shop' as const },
    { name: 'Categories', page: 'categories' as const },
    { name: 'About Glowistryy', page: 'about' as const },
    { name: 'Contact & FAQ', page: 'contact' as const }
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#4A4238] text-[#FDFBF7] py-2 px-4 text-xs font-medium relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden md:flex items-center gap-4 text-[#C9BFB5] text-[11px]">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#A3B18A]" /> 100% Artisanal & Pure</span>
            <span className="flex items-center gap-1.5"><Truck className="w-3.5 h-3.5 text-[#D4AF37]" /> Fast Pan-India Dispatch</span>
          </div>

          <div className="mx-auto flex items-center justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={announcementIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-2"
              >
                <span>{announcements[announcementIndex].text}</span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#38322A] text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider">
                  {announcements[announcementIndex].highlight}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden md:flex items-center gap-3 text-[11px] text-[#C9BFB5]">
            <button 
              onClick={() => {
                applyCoupon('GLOW10');
                setIsCartOpen(true);
              }}
              className="text-[#E8D5C4] hover:text-white underline underline-offset-2 flex items-center gap-1 font-medium"
            >
              <Percent className="w-3 h-3 text-[#A3B18A]" /> Code: GLOW10
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-[#E8D5C4]/40 py-3' 
            : 'bg-white/80 backdrop-blur-md border-b border-[#E8D5C4]/30 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 -ml-2 rounded-full text-[#4A4238] hover:bg-[#F5F5F0] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo / Brand Name */}
          <div 
            onClick={() => navigateTo('home')} 
            className="cursor-pointer flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-full bg-[#F5F5F0] border border-[#E8D5C4]/50 flex items-center justify-center text-[#A3B18A] group-hover:bg-[#E8D5C4]/30 transition-colors">
              <Leaf className="w-5 h-5 transition-transform group-hover:rotate-12" strokeWidth={1.75} />
            </div>
            <div className="flex flex-col">
              <span className="font-serif italic text-2xl sm:text-3xl tracking-tight text-[#4A4238] leading-none">
                Glowistryy
              </span>
              <span className="text-[10px] sm:text-[11px] font-serif italic text-[#7D7468] tracking-wider leading-none mt-1">
                Where Glow Meets Care
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.name}
                  onClick={() => navigateTo(link.page)}
                  className={`text-xs uppercase tracking-widest font-medium transition-colors relative py-1 ${
                    isActive
                      ? 'text-[#4A4238] font-bold'
                      : 'text-[#4A4238]/70 hover:text-[#A3B18A]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4A4238] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Icons (Search, Wishlist, Cart, Account) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Pill Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center bg-[#F5F5F0] hover:bg-[#E8D5C4]/30 px-3 py-1.5 rounded-full text-[#4A4238] transition-colors"
              aria-label="Search products"
              title="Search products"
            >
              <Search className="w-4 h-4 opacity-50" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-wider ml-2 opacity-50 font-medium">Search...</span>
            </button>

            {/* Wishlist Button (Desktop) */}
            <button
              onClick={() => navigateTo('wishlist')}
              className="p-2 rounded-full text-[#4A4238] hover:bg-[#F5F5F0] transition-colors relative"
              aria-label="Wishlist"
              title="Saved Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'text-[#8E4B52] fill-[#8E4B52]' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#A3B18A] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 rounded-full text-[#4A4238] hover:bg-[#F5F5F0] transition-colors relative flex items-center"
              aria-label="Shopping Cart"
              title="Open Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 bg-[#A3B18A] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white font-bold shadow-sm"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* User Account Button (Desktop) */}
            <button
              onClick={() => navigateTo('account')}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F5F0] hover:bg-[#E8D5C4]/30 border border-[#E8D5C4]/40 text-[#4A4238] transition-colors text-[10px] uppercase tracking-widest font-bold"
              aria-label="Account"
            >
              <User className="w-3.5 h-3.5 text-[#7D7468]" />
              <span>Account</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#FDFBF7] border-b border-[#E8D5C4]/40 shadow-lg px-6 py-5 overflow-hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    navigateTo(link.page);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left py-2.5 text-xs uppercase tracking-widest font-medium border-b border-[#E8D5C4]/20 ${
                    activePage === link.page ? 'text-[#4A4238] font-bold' : 'text-[#7D7468]'
                  }`}
                >
                  {link.name}
                </button>
              ))}

              <div className="pt-3 flex flex-col gap-2">
                <button
                  onClick={() => {
                    navigateTo('account');
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 py-2 text-xs uppercase tracking-wider font-semibold text-[#4A4238]"
                >
                  <User className="w-4 h-4" /> My Profile & Orders
                </button>
                <button
                  onClick={() => {
                    navigateTo('wishlist');
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 py-2 text-xs uppercase tracking-wider font-semibold text-[#4A4238]"
                >
                  <Heart className="w-4 h-4" /> Wishlist ({wishlist.length})
                </button>
              </div>

              <div className="mt-4 p-3 bg-[#F5F5F0] rounded-2xl flex items-center justify-between text-xs text-[#7D7468]">
                <span>Get 10% off with coupon:</span>
                <span className="font-bold text-[#4A4238] bg-[#FFFFFF] px-2 py-0.5 rounded-md border border-[#E8D5C4]/60">GLOW10</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
