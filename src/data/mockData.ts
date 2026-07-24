import { Product, Review, WhatsAppSettings, SiteSettings, Order } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "denon-gold-serum",
    name: "DENON 24K Gold Cellular Radiance Elixir",
    tagLine: "Pure 24K Bio-Gold & Tri-Peptide Youth Matrix",
    category: "Serums & Elixirs",
    subcategory: "Anti-Aging Serums",
    sku: "DENON-SER-001",
    barcode: "89352001001",
    retailPrice: 285,
    wholesalePrice: 195,
    distributorPrice: 160,
    salePrice: 245,
    isOnSale: true,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1608248597369-2f22b7d9ef56?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=1000"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-dropper-pouring-oil-on-a-glass-surface-41554-large.mp4",
    description: "Formulated with 99.9% pure 24K bio-available colloidal gold and Swiss alpine snow algae stem cells, DENON 24K Gold Cellular Radiance Elixir penetrates deep into dermal layers to stimulate micro-circulation, enhance collagen synthesis, and dramatically diminish deep wrinkles.",
    benefits: [
      "Visibly lifts and firms sagging contours within 14 days",
      "Infuses skin with 24K bio-gold micro-particles for instant golden luminescence",
      "Accelerates cellular renewal and protects against oxidative stress",
      "Deeply hydrates with multi-weight hyaluronic acid spheres"
    ],
    ingredients: [
      "24K Pure Bio-Colloidal Gold",
      "Swiss Alpine Snow Algae Extract",
      "Tri-Peptide-38 Youth Complex",
      "Cross-Linked Hyaluronic Acid Matrix",
      "Damask Rose Botanical Distillate",
      "Niacinamide 5%"
    ],
    usageInstructions: [
      "Gently cleanse face and neck thoroughly.",
      "Dispense 3-4 golden drops onto fingertips.",
      "Press softly into face, neck, and décolletage in upward strokes.",
      "Follow with DENON Velvet Peptide Day Cream or Night Concentrate."
    ],
    skinType: ["All", "Mature", "Dry", "Combination"],
    concerns: ["Anti-Aging", "Fine Lines & Wrinkles", "Loss of Firmness", "Dullness"],
    stock: 140,
    lowStockAlert: 15,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewsCount: 128,
    tags: ["Luxury Gold", "Anti-Aging", "Award Winner", "Bestseller"],
    createdAt: "2026-01-15"
  },
  {
    id: "denon-peptide-cream",
    name: "DENON Velvet Bio-Peptide Luxury Day Cream SPF 50+",
    tagLine: "Ultimate Moisture Barrier & Broad-Spectrum Sun Armor",
    category: "Moisturizers",
    subcategory: "Day Creams",
    sku: "DENON-CRM-002",
    barcode: "89352001002",
    retailPrice: 220,
    wholesalePrice: 150,
    distributorPrice: 125,
    salePrice: 195,
    isOnSale: true,
    images: [
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=1000"
    ],
    description: "An ultra-luxurious, featherweight moisturizing cream combining bio-mimetic growth peptides with invisible broad-spectrum UVA/UVB protection. Leaves skin satiny, plump, and shielded against blue light and urban pollution.",
    benefits: [
      "Restores natural skin barrier elasticity and moisture retention",
      "Invisible, weightless SPF 50+ protection without white cast",
      "Plumps fine dehydration lines instantly",
      "Protects against environmental free radicals and infrared radiation"
    ],
    ingredients: [
      "Copper Tripeptide-1",
      "Acetyl Hexapeptide-8 (Argireline)",
      "French White Truffle Extract",
      "Encapsulated Broad-Spectrum Filters",
      "Squalane from Olive",
      "Ectoin Moisture Shield"
    ],
    usageInstructions: [
      "Apply every morning as the final step in your DENON skincare routine.",
      "Take a pearl-sized amount and smooth evenly over face and neck.",
      "Reapply every 3 hours during extended sun exposure."
    ],
    skinType: ["All", "Sensitive", "Dry", "Oily"],
    concerns: ["Hydration", "Sun Protection", "Pollution Shield", "Fine Lines"],
    stock: 95,
    lowStockAlert: 10,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.8,
    reviewsCount: 94,
    tags: ["SPF 50", "Peptides", "Day Cream"],
    createdAt: "2026-02-01"
  },
  {
    id: "denon-diamond-oil",
    name: "DENON Overnight Diamond Cellular Recovery Oil",
    tagLine: "Micro-Refined Diamond Powder & Rare Botanical Elixirs",
    category: "Face Oils & Treatments",
    subcategory: "Night Oils",
    sku: "DENON-OIL-003",
    barcode: "89352001003",
    retailPrice: 310,
    wholesalePrice: 210,
    distributorPrice: 175,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000"
    ],
    description: "Infused with micronized diamond crystals and 12 cold-pressed rare botanical oils including Prickly Pear, Rosehip, and Marula. Recharges fatigued dermal cells overnight, revealing luminous, silky velvet skin by morning.",
    benefits: [
      "Activates overnight cellular detoxification and repair",
      "Improves skin luminosity and evening of tone",
      "Soothes redness and strengthens compromised skin barriers",
      "Non-greasy, fast-absorbing elixir texture"
    ],
    ingredients: [
      "Micronized Diamond Crystals",
      "Cold-Pressed Prickly Pear Seed Oil",
      "Chilean Rosehip Seed Oil",
      "Golden Jojoba & Marula Extracts",
      "Bakuchiol (Natural Retinol Alternative 1.5%)",
      "Tocopherol Vitamin E"
    ],
    usageInstructions: [
      "Dispense 2-3 drops into clean palms at night.",
      "Warm the oil gently between hands and inhale the soothing damask scent.",
      "Press gently into skin in upward sweeping motions."
    ],
    skinType: ["Dry", "Combination", "Sensitive", "Mature"],
    concerns: ["Dullness", "Overnight Repair", "Dryness", "Uneven Texture"],
    stock: 60,
    lowStockAlert: 8,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    rating: 5.0,
    reviewsCount: 42,
    tags: ["Diamond Crystals", "Overnight", "New Arrival"],
    createdAt: "2026-03-10"
  },
  {
    id: "denon-cleansing-elixir",
    name: "DENON Gold Cellular Cleansing Elixir",
    tagLine: "Gently Purifies, Brightens & Infuses 24K Hydration",
    category: "Cleansers",
    subcategory: "Gel & Liquid Cleansers",
    sku: "DENON-CLN-004",
    barcode: "89352001004",
    retailPrice: 120,
    wholesalePrice: 80,
    distributorPrice: 65,
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1000"
    ],
    description: "A rich gold-infused gel cleanser that transforms into a creamy silk lather. Removes all makeup, pollutants, and excess sebum without stripping delicate moisture levels.",
    benefits: [
      "Purifies skin pores deeply while maintaining ideal pH balance",
      "Leaves zero tightness or dryness",
      "Prepares dermal tissue for optimal serum absorption",
      "Gently exfoliates dead skin cells with natural papaya enzymes"
    ],
    ingredients: [
      "24K Gold Particles",
      "Papaya & Pineapple Fruit Enzymes",
      "Camellia Sinensis (Green Tea) Hydrosol",
      "Allantoin & Panthenol",
      "Pure Glycerin & Organic Aloe Vera"
    ],
    usageInstructions: [
      "Lather a small pump with warm water between hands.",
      "Massage gently over damp face for 60 seconds.",
      "Rinse thoroughly with lukewarm water."
    ],
    skinType: ["All", "Oily", "Combination", "Normal"],
    concerns: ["Deep Cleansing", "Pore Refinement", "Dullness"],
    stock: 180,
    lowStockAlert: 20,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.8,
    reviewsCount: 86,
    tags: ["Cleanser", "Gold Gel"],
    createdAt: "2026-01-20"
  },
  {
    id: "denon-eye-contour",
    name: "DENON Pearl Radiance Eye Contour Concentrate",
    tagLine: "Targets Dark Circles, Puffinss & Crow's Feet",
    category: "Eye Care",
    subcategory: "Eye Serums & Creams",
    sku: "DENON-EYE-005",
    barcode: "89352001005",
    retailPrice: 195,
    wholesalePrice: 130,
    distributorPrice: 105,
    salePrice: 175,
    isOnSale: true,
    images: [
      "https://images.unsplash.com/photo-1512290900676-26c2a4d0b5ae?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1608248597369-2f22b7d9ef56?auto=format&fit=crop&q=80&w=1000"
    ],
    description: "Formulated specifically for the delicate orbital contour area. Hydrolyzed South Sea Pearl Essence combined with Caffeine and Matrixyl 3000 de-puffs under-eye bags and brightens stubborn hyperpigmentation.",
    benefits: [
      "Rapidly reduces under-eye puffiness and fluid retention",
      "Diminishes dark blue and brown circles",
      "Smooths crow's feet and fine expression lines",
      "Cooling gold applicator tip relaxes orbital muscle tension"
    ],
    ingredients: [
      "Hydrolyzed Pearl Powder",
      "Matrixyl 3000 Peptide Complex",
      "Green Coffee Bean Caffeine 3%",
      "Eyeliss anti-puffiness complex",
      "Sodium Hyaluronate"
    ],
    usageInstructions: [
      "Gently squeeze tube to release small drop onto cooling tip.",
      "Glide gently around orbital bone in circular motions.",
      "Tap gently with ring finger until fully absorbed."
    ],
    skinType: ["All"],
    concerns: ["Dark Circles", "Puffiness", "Crow's Feet", "Loss of Elasticity"],
    stock: 110,
    lowStockAlert: 12,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 58,
    tags: ["Pearl Essence", "Eye Contour", "De-puffing"],
    createdAt: "2026-02-20"
  },
  {
    id: "denon-gold-mask",
    name: "DENON 24K Hydrogel Collagen Thermal Mask (Set of 5)",
    tagLine: "Instant Cellular Redefinition & Spa-Grade Hydration",
    category: "Masks & Treatments",
    subcategory: "Sheet & Hydrogel Masks",
    sku: "DENON-MSK-006",
    barcode: "89352001006",
    retailPrice: 160,
    wholesalePrice: 110,
    distributorPrice: 90,
    images: [
      "https://images.unsplash.com/photo-1567928269937-25e22709a34d?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1000"
    ],
    description: "A luxury 2-piece bio-cellulose gold hydrogel mask soaked in 30ml of concentrated marine collagen and niacinamide. Locks in moisture with thermal occlusion technology.",
    benefits: [
      "Delivers intense hydration equivalent to 1 month of serum in 20 minutes",
      "Cools, calms, and visibly plumps tired dermal structure",
      "Leaves zero sticky residue",
      "Ideal prep before red carpet events or important occasions"
    ],
    ingredients: [
      "Soluble Marine Collagen",
      "24K Gold Nanoparticles",
      "Centella Asiatica Extract",
      "Adenosine",
      "Tremella Fuciformis Mushroom Extract"
    ],
    usageInstructions: [
      "Unfold two mask halves and place over clean dry face.",
      "Smooth down contour for snug adhesion.",
      "Relax for 20-25 minutes, then remove and pat remaining essence."
    ],
    skinType: ["All", "Dry", "Dehydrated"],
    concerns: ["Dehydration", "Red Carpet Glow", "Dullness"],
    stock: 150,
    lowStockAlert: 15,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewsCount: 112,
    tags: ["Gold Mask", "Hydrogel", "Red Carpet"],
    createdAt: "2026-01-10"
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    productId: "denon-gold-serum",
    customerName: "Countess Victoria M.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    date: "2026-07-18",
    comment: "The DENON 24K Gold Cellular Radiance Elixir is absolute magic in a bottle! Within 5 days of morning application, my skin texture turned impossibly smooth and radiant. The 24K gold flakes melt effortlessly into the skin without feeling sticky.",
    photoUrls: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600"
    ],
    isVerifiedPurchase: true,
    helpfulCount: 34,
    adminReply: "Thank you Victoria! We are delighted that our 24K Gold Cellular Elixir brings you such visible radiance."
  },
  {
    id: "rev-2",
    productId: "denon-peptide-cream",
    customerName: "Dr. Elena Rostova",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    date: "2026-07-12",
    comment: "As a practicing aesthetic dermatologist, finding an SPF 50+ cream that feels like velvet silk without a white mask is rare. DENON Bio-Peptides keep my barrier hydrated throughout 12-hour clinic shifts.",
    photoUrls: [],
    isVerifiedPurchase: true,
    helpfulCount: 28
  },
  {
    id: "rev-3",
    productId: "denon-diamond-oil",
    customerName: "Sophia Chen-Alvarez",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    date: "2026-07-01",
    comment: "Worth every penny! The Overnight Diamond Recovery Oil has transformed my dry cheeks. I wake up with supple, dewy skin every morning.",
    isVerifiedPurchase: true,
    helpfulCount: 19
  }
];

export const DEFAULT_WHATSAPP_SETTINGS: WhatsAppSettings = {
  primaryNumber: "+18005553366",
  secondaryNumber: "+18005553367",
  countryCode: "+1",
  prefilledTemplate: "Hello DENON SKIN BEAUTY VIP Concierge! I would like to place an order for:\n• Product: {product_name}\n• SKU: {sku}\n• Price: ${price}\n• Quantity: {quantity}\n• Link: {link}\n\nPlease confirm availability and payment options.",
  buttonText: "Order on WhatsApp",
  buttonColor: "#25D366",
  showFloatingButton: true,
  showProductButton: true,
  showCheckoutButton: true,
  showHomeButton: true,
  showContactButton: true,
  departments: {
    sales: "+18005553366",
    support: "+18005553367",
    wholesale: "+18005553368",
    distributor: "+18005553369"
  },
  businessWorkingHours: "24/7 Global VIP Concierge Service",
  autoReplyMessage: "Thank you for contacting DENON SKIN BEAUTY VIP Concierge. Our beauty specialist will respond within 5 minutes.",
  welcomeMessage: "Welcome to DENON SKIN BEAUTY! How may we assist your luxury skincare journey today?",
  offlineMessage: "Our phone lines are currently busy. Please leave your inquiry and our advisor will message you shortly.",
  floatingPosition: "right",
  buttonSize: "medium"
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  logoText: "DENON",
  logoSubtext: "SKIN BEAUTY",
  siteTitle: "DENON SKIN BEAUTY | Official AI E-Commerce",
  tagline: "Swiss Cellular Innovation & Pure 24K Bio-Gold Skincare",
  announcementBarText: "✨ COMPLIMENTARY DENON 24K GOLD MINI SERUM ON ALL ORDERS OVER $200 | FREE EXPRESS GLOBAL SHIPPING ✨",
  primaryColor: "#D4AF37",
  accentColor: "#1A1A1A",
  contactEmail: "concierge@denonskinbeauty.com",
  contactPhone: "+1 (800) 555-DENON",
  officeAddress: "DENON SKIN BEAUTY Headquarters, Rue du Rhône 42, 1204 Geneva, Switzerland",
  socialLinks: {
    instagram: "https://instagram.com/denonskinbeauty",
    facebook: "https://facebook.com/denonskinbeauty",
    tiktok: "https://tiktok.com/@denonskinbeauty",
    youtube: "https://youtube.com/c/denonskinbeauty"
  },
  heroBanners: [
    {
      id: "banner-1",
      title: "DENON 24K GOLD CELLULAR ELIXIR",
      subtitle: "Experience Swiss Cellular Rejuvenation infused with pure 24K bio-gold particles and micro-collagen peptides.",
      imageUrl: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=1600",
      ctaText: "DISCOVER THE ELIXIR",
      ctaLink: "denon-gold-serum"
    },
    {
      id: "banner-2",
      title: "AI DERMATOLOGICAL SKIN ANALYSIS",
      subtitle: "Upload or capture your portrait for a 6-point cellular analysis & tailored DENON beauty routine.",
      imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1600",
      ctaText: "START AI ANALYSIS",
      ctaLink: "ai-skin-analysis"
    }
  ],
  seoMetaTitle: "DENON SKIN BEAUTY | Luxury AI-Powered Skincare Platform",
  seoMetaDescription: "Discover luxury skincare powered by 24K bio-gold, botanical stem cells, and AI dermatological analysis. Shop official DENON SKIN BEAUTY.",
  seoMetaKeywords: "DENON SKIN BEAUTY, 24K Gold Serum, Luxury Skincare, Anti-aging cream, Swiss cellular cosmetics, AI skin analysis"
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ord-1001",
    orderNumber: "DENON-98421",
    date: "2026-07-22",
    customer: {
      name: "Isabella De Santos",
      email: "isabella.desantos@luxury.com",
      phone: "+1 415 889 2030"
    },
    items: [
      {
        product: INITIAL_PRODUCTS[0],
        quantity: 2
      },
      {
        product: INITIAL_PRODUCTS[1],
        quantity: 1
      }
    ],
    subtotal: 685,
    discount: 50,
    shippingFee: 0,
    total: 635,
    status: "Processing",
    paymentMethod: "Credit Card",
    isWhatsAppOrder: false,
    shippingAddress: {
      street: "740 Park Avenue, Apt 12B",
      city: "New York",
      state: "NY",
      zipCode: "10021",
      country: "United States"
    },
    trackingCode: "DHL-EXPRESS-992810"
  },
  {
    id: "ord-1002",
    orderNumber: "DENON-WA-98422",
    date: "2026-07-23",
    customer: {
      name: "Amira Al-Mansoor",
      email: "amira@mansoor.ae",
      phone: "+971 50 123 4567"
    },
    items: [
      {
        product: INITIAL_PRODUCTS[2],
        quantity: 1
      },
      {
        product: INITIAL_PRODUCTS[5],
        quantity: 2
      }
    ],
    subtotal: 630,
    discount: 30,
    shippingFee: 0,
    total: 600,
    status: "Pending",
    paymentMethod: "WhatsApp Direct",
    isWhatsAppOrder: true,
    whatsappNumberUsed: "+18005553366",
    shippingAddress: {
      street: "Palm Jumeirah Villa 48",
      city: "Dubai",
      state: "Dubai",
      zipCode: "00000",
      country: "United Arab Emirates"
    }
  }
];
