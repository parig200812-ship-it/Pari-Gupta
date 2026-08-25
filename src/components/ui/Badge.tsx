import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'sage' | 'blush' | 'gold' | 'neutral' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'sage',
  size = 'sm',
  className = ''
}) => {
  const variantStyles = {
    sage: 'bg-[#A3B18A]/15 text-[#4E633B] border-[#A3B18A]/30',
    blush: 'bg-[#F2C9CC]/30 text-[#8E4B52] border-[#F2C9CC]/60',
    gold: 'bg-[#EFD28D]/30 text-[#8C642A] border-[#D4AF37]/40',
    neutral: 'bg-[#F5F5F0] text-[#7D7468] border-[#E8D5C4]/40',
    dark: 'bg-[#4A4238] text-white border-[#4A4238]'
  };

  const sizeStyles = {
    sm: 'text-[10px] px-2.5 py-0.5 font-bold tracking-widest uppercase',
    md: 'text-xs px-3 py-1 font-bold tracking-wider uppercase'
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border ${variantStyles[variant]} ${sizeStyles[size]} ${className} whitespace-nowrap`}
    >
      {children}
    </span>
  );
};
