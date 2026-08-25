import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'glow-01',
    name: 'Rose Glow Handmade Soap',
    tagline: 'Pure Damask Rose Petals & Cold-Pressed Almond Oil',
    slug: 'rose-glow-handmade-soap',
    price: 249,
    originalPrice: 320,
    rating: 4.9,
    reviewCount: 128,
    category: 'Handmade Soaps',
    secondaryCategories: ['Best Sellers', 'Natural Soaps', 'Face & Body Care'],
    isBestSeller: true,
    isFeatured: true,
    badge: 'Best Seller',
    weight: '115g',
    scentProfile: 'Soft floral Damask rose with subtle wild honey undertones',
    images: [
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1608248597359-5f257a6e1ea0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Imbued with freshly harvested Damask rose petals and pure cold-pressed sweet almond oil, this artisanal cold-process bar gently buffs away dullness while drenching your skin in supple moisture. Hand-cured over 30 days to preserve therapeutic botanical actives.',
    suitableFor: ['All Skin Types', 'Dry Skin', 'Dull & Pigmented', 'Sensitive Skin'],
    ingredients: [
      { name: 'Damask Rose Water & Extract', description: 'Restores skin pH balance, diminishes redness, and imparts an ethereal radiant glow.', isKey: true },
      { name: 'Cold-Pressed Sweet Almond Oil', description: 'Rich in Vitamin E and essential fatty acids to deeply nourish the cellular barrier.', isKey: true },
      { name: 'Raw Unrefined Shea Butter', description: 'Locks in long-lasting moisture without clogging pores.', isKey: true },
      { name: 'Extra Virgin Olive Oil', description: 'Forms a silky, conditioning lather that cushions delicate facial and body skin.' },
      { name: 'French Pink Clay', description: 'Gently cleanses and detoxifies impurities while promoting healthy micro-circulation.' }
    ],
    benefits: [
      'Reveals a natural, lit-from-within dewy morning glow',
      'Gently softens dry patches and refines skin texture',
      'Soothes redness and maintains healthy barrier lipid balance',
      'Rich, velvety micro-bubble lather with no post-wash tightness',
      '100% biodegradable, vegan, and free from synthetic fragrances'
    ],
    howToUse: [
      'Wet the soap bar between your palms with lukewarm water to create a rich, creamy lather.',
      'Gently massage over damp face and body in circular, upward motions for 60 seconds.',
      'Rinse thoroughly with cool or lukewarm water and pat dry with a soft towel.',
      'Store on a well-draining wooden soap dish to extend its artisanal lifespan.'
    ],
    craftDetails: 'Handcrafted in micro-batches using traditional cold-process saponification. Cured for 4 weeks in a temperature-controlled botanical sanctuary.',
    inStock: true,
    stockCount: 42,
    reviews: [
      {
        id: 'rev-101',
        userName: 'Aanya Sharma',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '12 Aug 2026',
        title: 'The most gentle and heavenly rose soap!',
        comment: 'I have sensitive dry skin that usually feels stripped after using regular soaps. The Rose Glow bar is completely different—it feels like washing with a rich hydrating balm and leaves a delicate natural rose scent that lasts all day.',
        verifiedPurchase: true,
        skinType: 'Dry Skin',
        helpfulCount: 24
      },
      {
        id: 'rev-102',
        userName: 'Priya Mehra',
        userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '04 Aug 2026',
        title: 'Instant morning glow',
        comment: 'The French pink clay and rose extract give this such a luxurious texture. My complexion feels noticeably brighter and soft to touch. Will definitely repurchase the 3-pack!',
        verifiedPurchase: true,
        skinType: 'Combination Skin',
        helpfulCount: 16
      }
    ]
  },
  {
    id: 'glow-02',
    name: 'Turmeric & Honey Soap',
    tagline: 'Golden Lakadong Turmeric with Raw Forest Honey',
    slug: 'turmeric-honey-soap',
    price: 229,
    originalPrice: 290,
    rating: 4.8,
    reviewCount: 96,
    category: 'Handmade Soaps',
    secondaryCategories: ['Best Sellers', 'Face & Body Care', 'Natural Soaps'],
    isBestSeller: true,
    isFeatured: true,
    badge: 'Popular',
    weight: '115g',
    scentProfile: 'Warm earthy turmeric with sweet golden honey and spiced citrus',
    images: [
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'An Ayurvedic golden elixir formulated with high-curcumin Lakadong turmeric and unprocessed raw forest honey. Fights hyperpigmentation, calms inflammatory breakouts, and heals sun-stressed skin.',
    suitableFor: ['All Skin Types', 'Oily & Acne-Prone', 'Dull & Pigmented', 'Combination Skin'],
    ingredients: [
      { name: 'Lakadong Turmeric Root', description: 'Packed with 7-9% active curcumin to visibly fade dark spots and boost collagen.', isKey: true },
      { name: 'Raw Forest Wild Honey', description: 'A natural humectant with antibacterial qualities that binds moisture deep in skin.', isKey: true },
      { name: 'Virgin Cold-Pressed Coconut Oil', description: 'Provides rich antiseptic lather and deep barrier repair.', isKey: true },
      { name: 'Neem Leaf Essential Extract', description: 'Purifies clogged pores and regulates excess sebum buildup.' }
    ],
    benefits: [
      'Fades stubborn blemishes and uneven sun pigmentation',
      'Natural antibacterial shield against acne flare-ups',
      'Revitalizes tired, stressed, and dull skin tones',
      'Non-drying golden lather enriched with natural glycerin'
    ],
    howToUse: [
      'Lather up between hands and work into creamy foam.',
      'Allow the herbal suds to sit on the face and neck for 30 seconds before rinsing.',
      'Rinse with tepid water. Use morning and night.'
    ],
    craftDetails: 'Hand-swirled with infused turmeric essential oils and slow-cooked wild forest honey.',
    inStock: true,
    stockCount: 38,
    reviews: [
      {
        id: 'rev-201',
        userName: 'Rhea Sen',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '18 Aug 2026',
        title: 'Cleared my back acne and face spots',
        comment: 'I was skeptical because some turmeric soaps stain the skin, but this one does NOT stain at all! Just pure golden radiance and my summer tanning faded within two weeks.',
        verifiedPurchase: true,
        skinType: 'Oily & Acne-Prone',
        helpfulCount: 31
      }
    ]
  },
  {
    id: 'glow-03',
    name: 'Lavender Calm Soap',
    tagline: 'Kashmir Lavender Flowers with Cold-Pressed Jojoba',
    slug: 'lavender-calm-soap',
    price: 239,
    originalPrice: 310,
    rating: 4.9,
    reviewCount: 84,
    category: 'Handmade Soaps',
    secondaryCategories: ['Natural Soaps', 'Face & Body Care'],
    isFeatured: true,
    badge: 'Aromatherapy',
    weight: '110g',
    scentProfile: 'Calming French & Himalayan lavender buds with herbaceous sweet undertones',
    images: [
      'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'Transform your evening shower into a tranquil sensory sanctuary. Made with hand-harvested Kashmir lavender buds, soothing chamomile extract, and organic jojoba oil to ease stress while calming sensitive, irritated skin.',
    suitableFor: ['All Skin Types', 'Sensitive Skin', 'Dry Skin'],
    ingredients: [
      { name: 'Kashmir Lavender Essential Oil', description: 'Soothes nervous tension, eases skin inflammation, and induces restful sleep.', isKey: true },
      { name: 'Cold-Pressed Golden Jojoba Oil', description: 'Biocompatible oil that mirrors natural skin lipids for lightweight hydration.', isKey: true },
      { name: 'Chamomile Flower Extract', description: 'Eases itchiness, irritation, and environmental skin distress.', isKey: true },
      { name: 'Castor Seed Oil', description: 'Generates creamy, dense, marshmallow-soft suds.' }
    ],
    benefits: [
      'Relaxes the mind and eases body fatigue after a long day',
      'Soothes irritated, sensitive, and sunburned skin',
      'Maintains optimal dermal moisture balance',
      'Infused with real dried lavender botanicals'
    ],
    howToUse: [
      'Work into warm water to release soothing essential oil vapours.',
      'Inhale deeply as you massage over shoulders and body before bedtime.'
    ],
    craftDetails: 'Artisan cold-churned and cured over 28 days for an ultra-gentle, skin-calming pH profile.',
    inStock: true,
    stockCount: 29,
    reviews: [
      {
        id: 'rev-301',
        userName: 'Tanvi Kapoor',
        userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '09 Aug 2026',
        title: 'My nightly relaxation ritual!',
        comment: 'The scent is so authentic and calming, not like artificial lavender perfume. It leaves my skin soft and ready for bed.',
        verifiedPurchase: true,
        skinType: 'Sensitive Skin',
        helpfulCount: 19
      }
    ]
  },
  {
    id: 'glow-04',
    name: 'Aloe Vera Fresh Soap',
    tagline: 'Organic Mountain Aloe Pulp with Cucumber & Mint',
    slug: 'aloe-vera-fresh-soap',
    price: 219,
    originalPrice: 280,
    rating: 4.7,
    reviewCount: 72,
    category: 'Natural Soaps',
    secondaryCategories: ['Face & Body Care', 'Handmade Soaps'],
    isFeatured: false,
    badge: 'Hydrating',
    weight: '115g',
    scentProfile: 'Crisp green cucumber, crushed spearmint, and freshly cut aloe vera leaf',
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'An intensely hydrating, cooling bar loaded with freshly scooped organic aloe vera leaf gel and crisp mountain cucumber. Replenishes moisture reservoirs, cools hot summer skin, and repairs daily UV exposure.',
    suitableFor: ['All Skin Types', 'Oily & Acne-Prone', 'Sensitive Skin', 'Combination Skin'],
    ingredients: [
      { name: 'Fresh Organic Aloe Leaf Gel (30%)', description: 'Rich in polysaccharides and amino acids to hydrate and repair barrier function.', isKey: true },
      { name: 'Cooling Cucumber Extract', description: 'Depuffs, tones pores, and imparts instant cooling hydration.', isKey: true },
      { name: 'Cold-Pressed Avocado Oil', description: 'Deeply conditions without leaving greasy residue.' }
    ],
    benefits: [
      'Quenches dehydrated skin with pure botanical hydration',
      'Cools down heat rashes and post-workout sweat irritation',
      'Balances sebum production on T-zone and forehead',
      'Light, invigorating herbal fragrance'
    ],
    howToUse: [
      'Use every morning to kickstart circulation with refreshing coolness.',
      'Great for post-gym and hot weather showers.'
    ],
    craftDetails: 'Blended with fresh hand-filleted organic aloe vera gel harvested on the day of saponification.',
    inStock: true,
    stockCount: 50,
    reviews: [
      {
        id: 'rev-401',
        userName: 'Vikram Joshi',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '02 Aug 2026',
        title: 'Super refreshing for humid weather',
        comment: 'Keeps my skin clean without that tight dry feeling. The cucumber and aloe scent is pure bliss in the morning.',
        verifiedPurchase: true,
        skinType: 'Combination Skin',
        helpfulCount: 14
      }
    ]
  },
  {
    id: 'glow-05',
    name: 'Coffee Glow Scrub Bar',
    tagline: 'Coorg Arabica Grounds & Unrefined Cocoa Butter',
    slug: 'coffee-glow-scrub-bar',
    price: 259,
    originalPrice: 340,
    rating: 4.9,
    reviewCount: 110,
    category: 'Face & Body Care',
    secondaryCategories: ['Best Sellers', 'Handmade Soaps'],
    isBestSeller: true,
    isFeatured: true,
    badge: 'Exfoliating',
    weight: '120g',
    scentProfile: 'Rich roasted artisan espresso with velvety dark chocolate notes',
    images: [
      'https://images.unsplash.com/photo-1608248597359-5f257a6e1ea0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'An invigorating body polisher infused with freshly ground shade-grown Coorg Arabica coffee and rich raw cocoa butter. Stimulates lymphatic circulation, buffs away dead skin cells, and helps smooth strawberry legs and cellulite.',
    suitableFor: ['All Skin Types', 'Dry Skin', 'Combination Skin', 'Dull & Pigmented'],
    ingredients: [
      { name: 'Coorg Arabica Coffee Grounds', description: 'Natural micro-exfoliant loaded with caffeine to tighten and energize.', isKey: true },
      { name: 'Unrefined Cocoa Butter', description: 'Melts on contact to deliver intense antioxidant moisture.', isKey: true },
      { name: 'Cold-Pressed Macadamia Oil', description: 'Rich in palmitoleic acid to smooth rough elbows, knees, and heels.' }
    ],
    benefits: [
      'Buffs away rough bumps, ingrowns, and dead skin cells',
      'Caffeine stimulates surface micro-circulation for firmer texture',
      'Intoxicating café aroma wakes up your morning routine',
      'Leaves skin butter-soft without requiring heavy body lotion'
    ],
    howToUse: [
      'Rub the bar directly onto wet body areas in firm circular strokes.',
      'Focus on rough areas like elbows, knees, arms, and thighs 2-3 times a week.'
    ],
    craftDetails: 'Formulated with double-filtered Arabica coffee beans and cold-pressed seed oils.',
    inStock: true,
    stockCount: 35,
    reviews: [
      {
        id: 'rev-501',
        userName: 'Divya Nambiar',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '15 Aug 2026',
        title: 'Smoothed my strawberry legs completely',
        comment: 'The exfoliation grit is just right—not too harsh, not too weak. My skin feels like polished satin afterwards and smells like a boutique coffee shop.',
        verifiedPurchase: true,
        skinType: 'Dry Skin',
        helpfulCount: 42
      }
    ]
  },
  {
    id: 'glow-06',
    name: 'Charcoal Detox Soap',
    tagline: 'Activated Bamboo Charcoal with Tea Tree & Rosemary',
    slug: 'charcoal-detox-soap',
    price: 239,
    originalPrice: 300,
    rating: 4.8,
    reviewCount: 88,
    category: 'Handmade Soaps',
    secondaryCategories: ['Natural Soaps', 'Face & Body Care'],
    isFeatured: true,
    badge: 'Deep Clean',
    weight: '115g',
    scentProfile: 'Crisp tea tree, woodsy rosemary, and invigorating eucalyptus',
    images: [
      'https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'A powerhouse detoxifying bar crafted with steam-activated bamboo charcoal, Australian tea tree oil, and French green bentonite clay. Magnetic adsorption pulls deep grime, blackheads, and urban pollution from pores.',
    suitableFor: ['Oily & Acne-Prone', 'Combination Skin', 'All Skin Types'],
    ingredients: [
      { name: 'Activated Bamboo Charcoal', description: 'Porous carbon structure that draws out environmental toxins and micro-impurities.', isKey: true },
      { name: 'Pure Tea Tree Essential Oil', description: 'Potent antimicrobial oil that clears acne bacteria and calms inflammation.', isKey: true },
      { name: 'Organic Cold-Pressed Hemp Seed Oil', description: 'Non-comedogenic oil that prevents post-cleanse rebound oiliness.' }
    ],
    benefits: [
      'Unclogs stubborn blackheads and congested pores',
      'Controls midday excess shine and oil buildup',
      'Deodorizes and purifies the whole body after workouts',
      'Leaves a squeaky clean yet supple finish'
    ],
    howToUse: [
      'Build up a velvety dark grey foam on wet skin.',
      'Gently massage into oily zones (nose, chin, chest, back) for 45 seconds before rinsing.'
    ],
    craftDetails: 'Steam-activated bamboo charcoal suspended evenly through a 35-day cold-curing stage.',
    inStock: true,
    stockCount: 45,
    reviews: [
      {
        id: 'rev-601',
        userName: 'Aditya Roy',
        userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '10 Aug 2026',
        title: 'Best soap for oily skin in summer',
        comment: 'Remarkable at clearing out dirt and sweat after playing sports. My skin feels fresh for hours and breakouts have significantly dropped.',
        verifiedPurchase: true,
        skinType: 'Oily & Acne-Prone',
        helpfulCount: 22
      }
    ]
  },
  {
    id: 'glow-07',
    name: 'Milk & Honey Comfort Bar',
    tagline: 'Oatmeal Milk, Wildflower Honey & Shea Butter',
    slug: 'milk-honey-comfort-bar',
    price: 249,
    originalPrice: 320,
    rating: 5.0,
    reviewCount: 94,
    category: 'Handmade Soaps',
    secondaryCategories: ['New Arrivals', 'Natural Soaps', 'Face & Body Care'],
    isNewArrival: true,
    isFeatured: true,
    badge: 'Ultra Gentle',
    weight: '115g',
    scentProfile: 'Warm vanilla oat milk, creamy butter, and delicate wildflower blossom',
    images: [
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1608248597359-5f257a6e1ea0?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'The ultimate comfort blanket for delicate, irritated, or compromised skin. Hand-stirred with soothing colloidal oat milk, wild mountain honey, and creamy shea butter to soothe eczema-prone patches, dry flakes, and winter itch.',
    suitableFor: ['Sensitive Skin', 'Dry Skin', 'All Skin Types'],
    ingredients: [
      { name: 'Colloidal Oat Milk', description: 'Clinically proven to repair moisture barrier and soothe itching sensations.', isKey: true },
      { name: 'Wildflower Mountain Honey', description: 'Natural enzyme-rich humectant that preserves skin elasticity.', isKey: true },
      { name: 'Raw Nilotica Shea Butter', description: 'Ultra-creamy African butter with high bioactive cinnamic acids for deep comfort.' }
    ],
    benefits: [
      'Extreme gentle care for hypersensitive & reactive skin',
      'Relieves tightness, flaking, and winter dryness instantly',
      'Rich, lotion-like creamy lather with no foaming sulfates',
      'Safe for whole family use, even little ones'
    ],
    howToUse: [
      'Lather gently between wet hands and smooth over body.',
      'Leaves a nourishing moisture veil on the skin after gentle towel drying.'
    ],
    craftDetails: 'Crafted with cold whole oat infusion and zero artificial colorants or allergens.',
    inStock: true,
    stockCount: 30,
    reviews: [
      {
        id: 'rev-701',
        userName: 'Shalini Verma',
        userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '21 Aug 2026',
        title: 'A true lifesaver for my sensitive skin',
        comment: 'I suffer from mild eczema in changing weather. Most cleansers sting, but this comfort bar is unbelievably soft and nourishing. My absolute favorite!',
        verifiedPurchase: true,
        skinType: 'Sensitive Skin',
        helpfulCount: 28
      }
    ]
  },
  {
    id: 'glow-08',
    name: 'Glowistryy Self-Care Soap Combo (Set of 4)',
    tagline: 'Rose Glow + Turmeric + Lavender + Coffee Scrub',
    slug: 'glowistryy-self-care-soap-combo',
    price: 849,
    originalPrice: 1160,
    rating: 4.9,
    reviewCount: 156,
    category: 'Soap Combos',
    secondaryCategories: ['Best Sellers', 'New Arrivals'],
    isBestSeller: true,
    isNewArrival: true,
    isFeatured: true,
    badge: 'Save 27%',
    weight: '4 x 115g',
    scentProfile: 'Curated bouquet of Damask Rose, Golden Turmeric, Kashmir Lavender & Coorg Coffee',
    images: [
      'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1608248597359-5f257a6e1ea0?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'The ultimate handcrafted self-care gift box. Features 4 of Glowistryy’s iconic signature bars: Rose Glow for morning radiance, Turmeric & Honey for clear complexion, Lavender Calm for nighttime unwinding, and Coffee Glow for weekend body exfoliation. Packaged in an artisanal eco-luxury keepsake box.',
    suitableFor: ['All Skin Types', 'Dry Skin', 'Oily & Acne-Prone', 'Sensitive Skin', 'Combination Skin', 'Dull & Pigmented'],
    ingredients: [
      { name: 'Rose Glow Bar (115g)', description: 'Hydrating Damask rose petals and sweet almond oil.', isKey: true },
      { name: 'Turmeric & Honey Bar (115g)', description: 'Ayurvedic Lakadong turmeric and forest honey.', isKey: true },
      { name: 'Lavender Calm Bar (110g)', description: 'Relaxing Kashmir lavender and golden jojoba.', isKey: true },
      { name: 'Coffee Glow Scrub Bar (120g)', description: 'Exfoliating Arabica coffee grounds and cocoa butter.', isKey: true }
    ],
    benefits: [
      'Complete 360° skin ritual from AM radiance to PM relaxation',
      'Beautiful luxury gift packaging with dried botanicals inside',
      'Outstanding value: Save 27% compared to individual bars',
      'Makes a thoughtful, memorable gift for loved ones'
    ],
    howToUse: [
      'Rotate between bars depending on your daily mood and skin needs:',
      '• Morning: Rose Glow or Turmeric & Honey for fresh radiance',
      '• Evening: Lavender Calm for restful shower bliss',
      '• Bi-Weekly: Coffee Scrub for deep body polishing'
    ],
    craftDetails: 'Packed in a gold-embossed biodegradable kraft keepsake box tied with natural jute twine.',
    inStock: true,
    stockCount: 25,
    reviews: [
      {
        id: 'rev-801',
        userName: 'Meera Iyer',
        userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '19 Aug 2026',
        title: 'Ordered for myself and now gifting 3 more!',
        comment: 'The unboxing experience is out of this world. You get hit with the most intoxicating botanical scent right when you open the box. Every single bar performs magically.',
        verifiedPurchase: true,
        skinType: 'All Skin Types',
        helpfulCount: 52
      }
    ]
  },
  {
    id: 'glow-09',
    name: 'Saffron & Sandalwood Radiance Bar',
    tagline: 'Kashmiri Mogra Saffron with Mysore Sandalwood Oil',
    slug: 'saffron-sandalwood-radiance-bar',
    price: 299,
    originalPrice: 380,
    rating: 5.0,
    reviewCount: 64,
    category: 'Handmade Soaps',
    secondaryCategories: ['New Arrivals', 'Face & Body Care', 'Natural Soaps'],
    isNewArrival: true,
    isFeatured: true,
    badge: 'Royal Glow',
    weight: '115g',
    scentProfile: 'Sacred creamy Mysore sandalwood with delicate warm saffron strands',
    images: [
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'An ancient royal beauty secret handcrafted with Grade-1 Kashmiri saffron threads, pure steam-distilled Mysore sandalwood oil, and cold-pressed sesame oil. Refines pores, brightens uneven sun damage, and bestows a luminous regal glow.',
    suitableFor: ['All Skin Types', 'Dull & Pigmented', 'Dry Skin'],
    ingredients: [
      { name: 'Pure Kashmiri Saffron (Kesar)', description: 'Potent crocin antioxidants that enhance cellular renewal and brighten skin.', isKey: true },
      { name: 'Mysore Sandalwood Oil (Chandan)', description: 'Tones pores, cools heat, and imparts timeless woody fragrance.', isKey: true },
      { name: 'Cold-Pressed Sesame & Almond Oils', description: 'Ayurvedic base oils known for deep tissue hydration.' }
    ],
    benefits: [
      'Fades dullness and unveils luminous porcelain glow',
      'Tightens pores and softens fine lines',
      'Elevates daily bathing into a royal spa indulgence',
      'Suitable for both morning face washing and luxurious body care'
    ],
    howToUse: [
      'Lather with warm water, apply gently to face and neck.',
      'Leave the golden foam on for 1 minute to absorb saffron actives before rinsing.'
    ],
    craftDetails: 'Infused with real saffron stigmas for 14 days prior to cold saponification.',
    inStock: true,
    stockCount: 22,
    reviews: [
      {
        id: 'rev-901',
        userName: 'Kavita Rao',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '22 Aug 2026',
        title: 'Pure royalty in a soap bar!',
        comment: 'Smells exactly like authentic sandalwood, not the chemical replicas you find elsewhere. My skin glows without needing any makeup.',
        verifiedPurchase: true,
        skinType: 'Dull & Pigmented',
        helpfulCount: 15
      }
    ]
  },
  {
    id: 'glow-10',
    name: 'Botanical Essentials Discovery Trio',
    tagline: 'Rose Glow + Charcoal Detox + Aloe Vera Fresh',
    slug: 'botanical-essentials-discovery-trio',
    price: 649,
    originalPrice: 799,
    rating: 4.8,
    reviewCount: 48,
    category: 'Soap Combos',
    secondaryCategories: ['Best Sellers'],
    isBestSeller: true,
    badge: 'Popular Gift',
    weight: '3 x 115g',
    scentProfile: 'Fresh floral, purifying tea tree, and cooling crisp aloe',
    images: [
      'https://images.unsplash.com/photo-1608248597359-5f257a6e1ea0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547793548-710ec928bb20?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1607006314175-9e6b2169eb96?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'The essential starter trio for complete skin harmony: Hydrate with Damask Rose, Detox with Activated Bamboo Charcoal, and Refresh with Aloe Vera. Perfect for discovering your favorite Glowistryy artisan bar.',
    suitableFor: ['All Skin Types', 'Combination Skin', 'Oily & Acne-Prone'],
    ingredients: [
      { name: 'Rose Glow (115g)', description: 'Gentle hydration & brightening.', isKey: true },
      { name: 'Charcoal Detox (115g)', description: 'Deep pore purification & tea tree oil.', isKey: true },
      { name: 'Aloe Vera Fresh (115g)', description: 'Cooling cucumber & mountain aloe pulp.', isKey: true }
    ],
    benefits: [
      'Comprehensive 3-step solution for balanced skin',
      'Ideal travel & trial collection',
      '15% savings over buying singles',
      'Packaged in an earth-friendly cotton drawstring pouch'
    ],
    howToUse: [
      'Use Charcoal Detox 2-3x a week, Rose Glow for everyday AM glow, and Aloe Vera Fresh post workouts.'
    ],
    craftDetails: 'Hand-cut artisan bars nestled in a reusable unbleached cotton botanical pouch.',
    inStock: true,
    stockCount: 18,
    reviews: [
      {
        id: 'rev-1001',
        userName: 'Pooja Sethi',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
        rating: 5,
        date: '14 Aug 2026',
        title: 'Perfect combination for summer',
        comment: 'Having these three gives me the exact cleanser I need whether my skin is feeling oily, tired, or dry.',
        verifiedPurchase: true,
        skinType: 'Combination Skin',
        helpfulCount: 11
      }
    ]
  }
];
