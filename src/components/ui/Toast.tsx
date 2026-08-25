import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CheckCircle2, AlertCircle, Info, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useShop();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-[#A3B18A] shrink-0" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-[#C97B7B] shrink-0" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#A3B18A] shrink-0" />;
    }
  };

  return (
    <div id="toast-container" className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-2">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="pointer-events-auto bg-[#FFFFFF] border border-[#E8D5C4]/60 shadow-xl rounded-2xl p-4 flex items-start gap-3 relative overflow-hidden backdrop-blur-md"
          >
            <div className="mt-0.5">{getIcon(toast.type)}</div>
            <div className="flex-1 pr-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4A4238] leading-snug">
                {toast.message}
              </p>
              {toast.subMessage && (
                <p className="text-xs text-[#7D7468] mt-0.5 leading-relaxed">
                  {toast.subMessage}
                </p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="absolute top-2.5 right-2.5 text-[#A3998E] hover:text-[#4A4238] p-1 rounded-full hover:bg-[#FDFBF7] transition-colors"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
            <div 
              className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                toast.type === 'success' ? 'bg-[#A3B18A]' :
                toast.type === 'warning' ? 'bg-[#D4AF37]' :
                toast.type === 'error' ? 'bg-[#C97B7B]' : 'bg-[#A3B18A]'
              }`} 
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
