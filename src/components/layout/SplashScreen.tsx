import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Leaf } from 'lucide-react';

interface SplashScreenProps {
  onComplete?: () => void;
  onFinish?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);

  const finishSplash = () => {
    if (onFinish) onFinish();
    if (onComplete) onComplete();
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(finishSplash, 600); // Allow fade out transition
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleSkip = () => {
    setIsVisible(false);
    setTimeout(finishSplash, 250);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FDFBF7] text-[#4A4238] px-6 select-none cursor-pointer"
          onClick={handleSkip}
        >
          {/* Subtle background botanical ambient glow */}
          <div className="absolute w-96 h-96 rounded-full bg-[#E8D5C4]/30 blur-3xl -top-12 -right-12 pointer-events-none" />
          <div className="absolute w-96 h-96 rounded-full bg-[#A3B18A]/20 blur-3xl -bottom-12 -left-12 pointer-events-none" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center relative z-10"
          >
            {/* Elegant Emblem */}
            <motion.div
              initial={{ rotate: -10, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="w-16 h-16 rounded-full bg-[#F5F5F0] border border-[#E8D5C4]/60 flex items-center justify-center mb-6 shadow-sm relative"
            >
              <Leaf className="w-7 h-7 text-[#A3B18A]" strokeWidth={1.5} />
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="absolute -top-1 -right-1 text-[#D4AF37]"
              >
                <Sparkles className="w-4 h-4 fill-current" />
              </motion.div>
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ letterSpacing: '0.05em', opacity: 0 }}
              animate={{ letterSpacing: '0.02em', opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="font-serif italic text-4xl sm:text-5xl md:text-6xl text-[#4A4238] tracking-tight"
            >
              Glowistryy
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="mt-2 text-xs sm:text-sm font-serif italic text-[#7D7468] tracking-wide"
            >
              “Where Glow Meets Care.”
            </motion.p>

            {/* Gentle loading indicator line */}
            <div className="w-28 h-0.5 bg-[#E8D5C4]/40 rounded-full overflow-hidden mt-8">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.3, ease: 'easeInOut' }}
                className="w-1/2 h-full bg-[#A3B18A] rounded-full"
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 0.8 }}
              className="text-[10px] uppercase tracking-[0.25em] text-[#7D7468] mt-6 font-medium"
            >
              Tap anywhere to enter
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
