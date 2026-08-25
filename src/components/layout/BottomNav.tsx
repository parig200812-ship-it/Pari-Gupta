import React from 'react';
import { useShop } from '../../context/ShopContext';
import { Home, Grid, Search, Heart, User } from 'lucide-react';
import { motion } from 'motion/react';

export const BottomNav: React.FC = () => {
  const { 
    activePage, 
    navigateTo, 
    setIsSearchOpen, 
    wishlist 
  } = useShop();

  const items = [
    { id: 'home', label: 'Home', icon: Home, action: () => navigateTo('home') },
    { id: 'categories', label: 'Categories', icon: Grid, action: () => navigateTo('categories') },
    { id: 'search', label: 'Search', icon: Search, action: () => setIsSearchOpen(true) },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, action: () => navigateTo('wishlist'), badge: wishlist.length },
    { id: 'account', label: 'Account', icon: User, action: () => navigateTo('account') }
  ];

  return (
    <div id="bottom-navigation" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E8D5C4]/40 px-2 py-1.5 shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={item.action}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl relative transition-all ${
                isActive ? 'text-[#4A4238]' : 'text-[#7D7468] hover:text-[#4A4238]'
              }`}
              aria-label={item.label}
            >
              <div className="relative p-1">
                <Icon className={`w-5 h-5 ${isActive && item.id === 'wishlist' && wishlist.length > 0 ? 'fill-[#8E4B52] text-[#8E4B52]' : ''}`} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-0.5 -right-1 w-4 h-4 rounded-full bg-[#A3B18A] text-white text-[9px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] uppercase tracking-wider mt-0.5 ${isActive ? 'font-bold text-[#4A4238]' : 'font-medium text-[#7D7468]'}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="bottomNavDot"
                  className="w-1 h-1 rounded-full bg-[#A3B18A] mt-0.5"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
