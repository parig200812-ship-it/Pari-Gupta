import { Coupon } from '../types';

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: 'GLOW10',
    discountPercentage: 10,
    minOrderValue: 0,
    maxDiscount: 150,
    description: '10% OFF on all orders — Welcome to Glowistryy!'
  },
  {
    code: 'GLOW20',
    discountPercentage: 20,
    minOrderValue: 799,
    maxDiscount: 300,
    description: '20% OFF on orders above ₹799 (Special Offer)'
  },
  {
    code: 'CARE15',
    discountPercentage: 15,
    minOrderValue: 499,
    maxDiscount: 200,
    description: '15% OFF on self-care skincare essentials'
  }
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Products' | 'Orders & Shipping' | 'Ingredients & Safety' | 'Gifting';
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are Glowistryy soaps truly handmade?',
    answer: 'Yes, 100%! Every single bar of Glowistryy soap is hand-measured, hand-mixed, poured, cut, and cured for 4 to 6 weeks in our artisanal studio. We use the traditional cold-process method, which preserves natural glycerin and botanical active compounds without high heat.',
    category: 'Products'
  },
  {
    id: 'faq-2',
    question: 'What skin types are the soaps suitable for?',
    answer: 'We have carefully formulated bars for every unique skin need: Rose Glow and Milk & Honey are sublime for dry, sensitive skin; Charcoal Detox and Turmeric & Honey work wonders for oily and acne-prone skin; while Coffee Glow provides revitalizing whole-body exfoliation. You can filter our shop catalog by your exact skin type!',
    category: 'Products'
  },
  {
    id: 'faq-3',
    question: 'How long does delivery take?',
    answer: 'Orders are processed within 24 hours. Standard delivery across India takes 3–5 business days. Express shipping delivers within 1–2 business days. You will receive real-time tracking updates on SMS, WhatsApp, and your account order history.',
    category: 'Orders & Shipping'
  },
  {
    id: 'faq-4',
    question: 'Can I return or exchange my order?',
    answer: 'Due to the personal hygiene and artisanal nature of handcrafted skincare products, we do not accept returns once opened. However, if your order arrives damaged, incorrect, or defective, contact us via WhatsApp or email within 48 hours of delivery and we will gladly send a free replacement or full refund.',
    category: 'Orders & Shipping'
  },
  {
    id: 'faq-5',
    question: 'How do I make handmade cold-process soap last longer?',
    answer: 'Because our handmade soaps are packed with natural plant glycerin and contain zero synthetic chemical hardening agents, keep them on a well-draining soap dish away from direct shower streams between uses. Allowing the bar to dry out fully doubles its longevity!',
    category: 'Ingredients & Safety'
  },
  {
    id: 'faq-6',
    question: 'Do you offer custom gift hampers or bulk wedding favors?',
    answer: 'Yes! We love crafting custom-stamped bars, botanical gift boxes, and bespoke scent blends for weddings, corporate gifting, and intimate baby showers. Reach out through our Contact page or WhatsApp for custom orders.',
    category: 'Gifting'
  },
  {
    id: 'faq-7',
    question: 'Are Glowistryy products free from sulfates, parabens, and palm oil?',
    answer: 'Absolutely. We formulate with strict clean beauty standards: 0% SLS/SLES, 0% Parabens, 0% Phthalates, 0% Artificial Hardeners, and we are 100% Cruelty-Free and ethically sourced.',
    category: 'Ingredients & Safety'
  }
];
