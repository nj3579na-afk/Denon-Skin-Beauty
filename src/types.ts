export interface Product {
  id: string;
  name: string;
  tagLine: string;
  category: string;
  subcategory?: string;
  sku: string;
  barcode: string;
  retailPrice: number;
  wholesalePrice: number;
  distributorPrice: number;
  salePrice?: number;
  isOnSale?: boolean;
  images: string[];
  videoUrl?: string;
  description: string;
  benefits: string[];
  ingredients: string[];
  usageInstructions: string[];
  skinType: string[]; // e.g., ["All", "Oily", "Dry", "Sensitive"]
  concerns: string[];  // e.g., ["Anti-Aging", "Brightening", "Hydration"]
  stock: number;
  lowStockAlert: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  rating: number;
  reviewsCount: number;
  tags?: string[];
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  avatar?: string;
  rating: number; // 1 to 5
  date: string;
  comment: string;
  photoUrls?: string[];
  videoUrl?: string;
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  adminReply?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface OrderCustomer {
  name: string;
  email: string;
  phone: string;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Refunded';
  paymentMethod: 'Credit Card' | 'Cash on Delivery' | 'WhatsApp Direct' | 'PayPal';
  isWhatsAppOrder: boolean;
  whatsappNumberUsed?: string;
  shippingAddress: ShippingAddress;
  trackingCode?: string;
  notes?: string;
}

export interface WhatsAppDepartment {
  name: string;
  number: string;
  label: string;
  icon?: string;
}

export interface WhatsAppSettings {
  primaryNumber: string; // e.g. "+1234567890"
  secondaryNumber: string;
  countryCode: string;
  prefilledTemplate: string; // e.g. "Hello DENON SKIN BEAUTY, I would like to order {product_name} (SKU: {sku}) - Price: ${price}."
  buttonText: string; // "Order on WhatsApp"
  buttonColor: string; // "#25D366" or "Gold"
  showFloatingButton: boolean;
  showProductButton: boolean;
  showCheckoutButton: boolean;
  showHomeButton: boolean;
  showContactButton: boolean;
  departments: {
    sales: string;
    support: string;
    wholesale: string;
    distributor: string;
  };
  businessWorkingHours: string; // e.g. "24/7 VIP Concierge Service"
  autoReplyMessage: string;
  welcomeMessage: string;
  offlineMessage: string;
  floatingPosition: 'left' | 'right';
  buttonSize: 'small' | 'medium' | 'large';
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
}

export interface SiteSettings {
  logoText: string;
  logoSubtext: string;
  logoUrl?: string;
  siteTitle: string;
  tagline: string;
  announcementBarText: string;
  primaryColor: string;
  accentColor: string;
  contactEmail: string;
  contactPhone: string;
  officeAddress: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
    youtube: string;
  };
  heroBanners: HeroBanner[];
  seoMetaTitle: string;
  seoMetaDescription: string;
  seoMetaKeywords: string;
}

export interface AISkinAnalysisResult {
  overallScore: number;
  skinType: string;
  metrics: {
    hydration: number;
    texture: number;
    radiance: number;
    elasticity: number;
    firmness: number;
    clarity: number;
  };
  primaryConcerns: string[];
  dermatologistSummary: string;
  recommendedRoutine: {
    morning: { step: string; product: string; instruction: string }[];
    night: { step: string; product: string; instruction: string }[];
  };
  recommendedProductIds: string[];
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'Super Admin' | 'Store Manager' | 'Content Editor' | 'Support Specialist';
  avatarUrl?: string;
  createdAt: string;
  lastLoginAt?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount?: number;
  expiryDate: string;
  isActive: boolean;
  usageCount: number;
}

export interface AISettings {
  enableSkinAnalysis: boolean;
  enableBeautyConsultant: boolean;
  consultantTone: 'Luxury Concierge' | 'Dermatologist Expert' | 'Holistic Aesthetician';
  customSystemPrompt?: string;
  autoRecommendTopSellers: boolean;
}

export type ActivePage = 
  | 'home'
  | 'shop'
  | 'categories'
  | 'new-arrivals'
  | 'best-sellers'
  | 'product-detail'
  | 'ai-skin-analysis'
  | 'ai-beauty-consultant'
  | 'cart'
  | 'checkout'
  | 'wishlist'
  | 'compare'
  | 'customer-dashboard'
  | 'reviews'
  | 'blog'
  | 'offers'
  | 'about-us'
  | 'contact-us'
  | 'faq'
  | 'policy'
  | 'admin'
  | 'admin-dashboard'
  | 'admin-login'
  | 'admin-register'
  | 'admin-forgot-password';
