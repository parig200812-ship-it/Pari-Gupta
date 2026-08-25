import { ProductCategory } from '../types';

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  tagline: string;
  count: number;
  image: string;
  description: string;
  iconName: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'Handmade Soaps',
    name: 'Handmade Soaps',
    tagline: 'Artisanal cold-process bars cured over 30 days',
    count: 7,
    image: 'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=700&q=80',
    description: 'Slow-crafted in small batches using pure botanical oils, organic butters, and therapeutic essential oils.',
    iconName: 'Sparkles'
  },
  {
    id: 'Natural Soaps',
    name: 'Natural Soaps',
    tagline: 'Zero chemicals, 100% pure plant-derived goodness',
    count: 5,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=80',
    description: 'Formulated with raw honey, fresh aloe, and soothing herbal infusions for clean and healthy skin.',
    iconName: 'Leaf'
  },
  {
    id: 'Face & Body Care',
    name: 'Face & Body Care',
    tagline: 'Multi-benefit bars crafted for head-to-toe nourishment',
    count: 6,
    image: 'https://images.unsplash.com/photo-1608248597359-5f257a6e1ea0?auto=format&fit=crop&w=700&q=80',
    description: 'Targeted care for hyperpigmentation, body acne, strawberry skin, and cellular rejuvenation.',
    iconName: 'Heart'
  },
  {
    id: 'Soap Combos',
    name: 'Soap Combos',
    tagline: 'Value gift sets and curated multi-bar routines',
    count: 2,
    image: 'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=700&q=80',
    description: 'Perfect for gifting or discovering your daily AM/PM ritual at special bundled prices.',
    iconName: 'Package'
  },
  {
    id: 'Best Sellers',
    name: 'Best Sellers',
    tagline: 'Our most loved and reviewed artisan creations',
    count: 5,
    image: 'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=700&q=80',
    description: 'Tried, tested, and trusted by thousands of happy Glowistryy customers across India.',
    iconName: 'Flame'
  },
  {
    id: 'New Arrivals',
    name: 'New Arrivals',
    tagline: 'Freshly cured micro-batches and seasonal releases',
    count: 3,
    image: 'https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&w=700&q=80',
    description: 'Discover the newest additions to our handcrafted botanical skin repertoire.',
    iconName: 'Star'
  }
];
