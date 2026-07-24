import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, Review, CartItem, Order, WhatsAppSettings, SiteSettings, ActivePage, OrderCustomer, AdminUser, Coupon, AISettings } from '../types';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS, DEFAULT_WHATSAPP_SETTINGS, DEFAULT_SITE_SETTINGS, INITIAL_ORDERS } from '../data/mockData';

interface StoreContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  cart: CartItem[];
  wishlist: string[];
  compareList: string[];
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  whatsAppSettings: WhatsAppSettings;
  setWhatsAppSettings: React.Dispatch<React.SetStateAction<WhatsAppSettings>>;
  siteSettings: SiteSettings;
  setSiteSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  priceTier: 'retail' | 'wholesale' | 'distributor';
  setPriceTier: (tier: 'retail' | 'wholesale' | 'distributor') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  currentCustomer: OrderCustomer | null;
  setCurrentCustomer: (cust: OrderCustomer | null) => void;

  // Admin Auth State & Methods
  adminUsers: AdminUser[];
  currentAdmin: AdminUser | null;
  registerAdmin: (adminData: Omit<AdminUser, 'id' | 'createdAt'>) => AdminUser;
  loginAdmin: (email: string, password: string) => { success: boolean; error?: string };
  logoutAdmin: () => void;
  resetAdminPassword: (email: string, newPassword: string) => { success: boolean; error?: string };

  // Product CRUD
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  duplicateProduct: (id: string) => void;

  // Review Moderation
  approveReview: (reviewId: string) => void;
  rejectReview: (reviewId: string) => void;
  deleteReview: (reviewId: string) => void;
  replyToReview: (reviewId: string, reply: string) => void;
  featureReviewOnHomepage: (reviewId: string) => void;

  // Settings Updates
  updateWhatsAppSettings: (settings: WhatsAppSettings) => void;
  updateSiteSettings: (settings: SiteSettings) => void;

  // Coupons
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  updateCoupon: (id: string, updates: Partial<Coupon>) => void;
  deleteCoupon: (id: string) => void;

  // AI Settings
  aiSettings: AISettings;
  updateAISettings: (settings: AISettings) => void;
  
  // Cart Actions
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;

  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Compare Actions
  toggleCompare: (productId: string) => void;
  isInCompare: (productId: string) => boolean;

  // Review Actions
  addReview: (review: Omit<Review, 'id' | 'date' | 'helpfulCount'>) => void;
  voteHelpful: (reviewId: string) => void;

  // Navigation Helper
  navigateToProduct: (productId: string) => void;
  
  // WhatsApp Link Builder
  generateWhatsAppLink: (product: Product, quantity?: number, departmentNumber?: string) => string;
  generateCheckoutWhatsAppLink: (items: CartItem[], customerInfo: OrderCustomer, departmentNumber?: string) => string;

  // Order Actions
  createOrder: (newOrder: Omit<Order, 'id' | 'orderNumber' | 'date'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state or localStorage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('denon_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('denon_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('denon_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('denon_wishlist');
    return saved ? JSON.parse(saved) : ['denon-gold-serum'];
  });

  const [compareList, setCompareList] = useState<string[]>(() => {
    const saved = localStorage.getItem('denon_compare');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('denon_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [whatsAppSettings, setWhatsAppSettings] = useState<WhatsAppSettings>(() => {
    const saved = localStorage.getItem('denon_whatsapp_settings');
    return saved ? JSON.parse(saved) : DEFAULT_WHATSAPP_SETTINGS;
  });

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('denon_site_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SITE_SETTINGS;
  });

  // Admin Auth State
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(() => {
    const saved = localStorage.getItem('denon_admin_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(() => {
    const saved = localStorage.getItem('denon_current_admin');
    return saved ? JSON.parse(saved) : null;
  });

  // Coupons State
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('denon_coupons');
    return saved ? JSON.parse(saved) : [
      { id: 'c1', code: 'DENONVIP20', discountType: 'percentage', discountValue: 20, isActive: true, usageCount: 48, expiryDate: '2026-12-31' },
      { id: 'c2', code: 'GOLD50', discountType: 'fixed', discountValue: 50, isActive: true, usageCount: 22, expiryDate: '2026-12-31' }
    ];
  });

  // AI Settings State
  const [aiSettings, setAiSettings] = useState<AISettings>(() => {
    const saved = localStorage.getItem('denon_ai_settings');
    return saved ? JSON.parse(saved) : {
      enableSkinAnalysis: true,
      enableBeautyConsultant: true,
      consultantTone: 'Luxury Concierge',
      autoRecommendTopSellers: true
    };
  });

  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>('denon-gold-serum');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceTier, setPriceTier] = useState<'retail' | 'wholesale' | 'distributor'>('retail');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentCustomer, setCurrentCustomer] = useState<OrderCustomer | null>({
    name: "Countess Victoria",
    email: "victoria@denonskinbeauty.vip",
    phone: "+1 800 555 3366"
  });

  // Save changes to local storage
  useEffect(() => {
    localStorage.setItem('denon_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('denon_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('denon_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('denon_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('denon_compare', JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem('denon_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('denon_whatsapp_settings', JSON.stringify(whatsAppSettings));
  }, [whatsAppSettings]);

  useEffect(() => {
    localStorage.setItem('denon_site_settings', JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    localStorage.setItem('denon_admin_users', JSON.stringify(adminUsers));
  }, [adminUsers]);

  useEffect(() => {
    if (currentAdmin) {
      localStorage.setItem('denon_current_admin', JSON.stringify(currentAdmin));
    } else {
      localStorage.removeItem('denon_current_admin');
    }
  }, [currentAdmin]);

  useEffect(() => {
    localStorage.setItem('denon_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('denon_ai_settings', JSON.stringify(aiSettings));
  }, [aiSettings]);

  // Admin Auth Logic
  const registerAdmin = (adminData: Omit<AdminUser, 'id' | 'createdAt'>): AdminUser => {
    const newAdmin: AdminUser = {
      ...adminData,
      id: `admin-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setAdminUsers(prev => [...prev, newAdmin]);
    setCurrentAdmin(newAdmin);
    setActivePage('admin-dashboard');
    return newAdmin;
  };

  const loginAdmin = (email: string, password: string) => {
    const cleanEmail = email.toLowerCase().trim();
    const found = adminUsers.find(
      u => u.email.toLowerCase().trim() === cleanEmail && u.passwordHash === password
    );

    if (found) {
      const updatedUser: AdminUser = {
        ...found,
        lastLoginAt: new Date().toISOString()
      };
      setAdminUsers(prev => prev.map(u => u.id === found.id ? updatedUser : u));
      setCurrentAdmin(updatedUser);
      setActivePage('admin-dashboard');
      return { success: true };
    }

    return { success: false, error: 'Invalid administrator email or password.' };
  };

  const logoutAdmin = () => {
    setCurrentAdmin(null);
    setActivePage('admin-login');
  };

  const resetAdminPassword = (email: string, newPassword: string) => {
    const cleanEmail = email.toLowerCase().trim();
    const found = adminUsers.find(u => u.email.toLowerCase().trim() === cleanEmail);

    if (found) {
      setAdminUsers(prev => prev.map(u => u.id === found.id ? { ...u, passwordHash: newPassword } : u));
      return { success: true };
    }

    return { success: false, error: 'No administrator account found with that email address.' };
  };

  // Product CRUD
  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const duplicateProduct = (id: string) => {
    const original = products.find(p => p.id === id);
    if (!original) return;
    const clone: Product = {
      ...original,
      id: `denon-${Date.now()}`,
      name: `${original.name} (Copy)`,
      sku: `${original.sku}-COPY`,
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [clone, ...prev]);
  };

  // Review Moderation
  const approveReview = (reviewId: string) => {
    // Keep review active
  };

  const rejectReview = (reviewId: string) => {
    deleteReview(reviewId);
  };

  const deleteReview = (reviewId: string) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
  };

  const replyToReview = (reviewId: string, reply: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, adminReply: reply } : r));
  };

  const featureReviewOnHomepage = (reviewId: string) => {
    // Flag or highlight review
  };

  // Settings Updates
  const updateWhatsAppSettings = (settings: WhatsAppSettings) => {
    setWhatsAppSettings(settings);
  };

  const updateSiteSettings = (settings: SiteSettings) => {
    setSiteSettings(settings);
  };

  // Coupon Actions
  const addCoupon = (coupon: Coupon) => {
    setCoupons(prev => [coupon, ...prev]);
  };

  const updateCoupon = (id: string, updates: Partial<Coupon>) => {
    setCoupons(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCoupon = (id: string) => {
    setCoupons(prev => prev.filter(c => c.id !== id));
  };

  // AI Settings
  const updateAISettings = (settings: AISettings) => {
    setAiSettings(settings);
  };

  // Cart Calculations
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const getEffectivePrice = (product: Product) => {
    if (priceTier === 'wholesale') return product.wholesalePrice;
    if (priceTier === 'distributor') return product.distributorPrice;
    return product.isOnSale && product.salePrice ? product.salePrice : product.retailPrice;
  };

  const cartTotal = cart.reduce((sum, item) => sum + getEffectivePrice(item.product) * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Wishlist Logic
  const toggleWishlist = (productId: string) => {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Compare Logic
  const toggleCompare = (productId: string) => {
    setCompareList(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId].slice(0, 4)
    );
  };

  const isInCompare = (productId: string) => compareList.includes(productId);

  // Reviews Logic
  const addReview = (reviewData: Omit<Review, 'id' | 'date' | 'helpfulCount'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 0
    };
    setReviews(prev => [newRev, ...prev]);

    // Update product average rating
    setProducts(prev => prev.map(prod => {
      if (prod.id === reviewData.productId) {
        const prodReviews = [...reviews.filter(r => r.productId === prod.id), newRev];
        const avg = prodReviews.reduce((s, r) => s + r.rating, 0) / prodReviews.length;
        return {
          ...prod,
          rating: Number(avg.toFixed(1)),
          reviewsCount: prodReviews.length
        };
      }
      return prod;
    }));
  };

  const voteHelpful = (reviewId: string) => {
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, helpfulCount: r.helpfulCount + 1 } : r));
  };

  const navigateToProduct = (productId: string) => {
    setSelectedProductId(productId);
    setActivePage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // WhatsApp Link Generator for Product Page
  const generateWhatsAppLink = (product: Product, quantity: number = 1, departmentNumber?: string) => {
    const targetNumber = (departmentNumber || whatsAppSettings.primaryNumber).replace(/[^0-9+]/g, '');
    const price = getEffectivePrice(product);
    const productUrl = `${window.location.origin}/#product-${product.id}`;

    let msg = whatsAppSettings.prefilledTemplate
      .replace('{product_name}', product.name)
      .replace('{sku}', product.sku)
      .replace('{price}', price.toString())
      .replace('{quantity}', quantity.toString())
      .replace('{link}', productUrl);

    if (currentCustomer?.name) {
      msg += `\nCustomer: ${currentCustomer.name}`;
    }

    return `https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`;
  };

  // WhatsApp Link Generator for Cart/Checkout Page
  const generateCheckoutWhatsAppLink = (items: CartItem[], customerInfo: OrderCustomer, departmentNumber?: string) => {
    const targetNumber = (departmentNumber || whatsAppSettings.primaryNumber).replace(/[^0-9+]/g, '');
    let msg = `*DENON SKIN BEAUTY - WHATSAPP VIP ORDER*\n\n`;
    msg += `Customer Name: ${customerInfo.name}\nEmail: ${customerInfo.email}\nPhone: ${customerInfo.phone}\n\n`;
    msg += `*Order Items:*\n`;

    items.forEach((item, idx) => {
      const price = getEffectivePrice(item.product);
      msg += `${idx + 1}. ${item.product.name} (x${item.quantity}) - $${price * item.quantity}\n`;
    });

    const totalVal = items.reduce((s, i) => s + getEffectivePrice(i.product) * i.quantity, 0);
    msg += `\n*Estimated Total:* $${totalVal}\n\nPlease process my luxury order and provide payment confirmation.`;

    return `https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`;
  };

  // Order Creation
  const createOrder = (newOrderData: Omit<Order, 'id' | 'orderNumber' | 'date'>) => {
    const newOrd: Order = {
      ...newOrderData,
      id: `ord-${Date.now()}`,
      orderNumber: `DENON-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0]
    };
    setOrders(prev => [newOrd, ...prev]);
    clearCart();
    return newOrd;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        setProducts,
        reviews,
        setReviews,
        cart,
        wishlist,
        compareList,
        orders,
        setOrders,
        whatsAppSettings,
        setWhatsAppSettings,
        siteSettings,
        setSiteSettings,
        activePage,
        setActivePage,
        selectedProductId,
        setSelectedProductId,
        selectedCategory,
        setSelectedCategory,
        priceTier,
        setPriceTier,
        searchQuery,
        setSearchQuery,
        currentCustomer,
        setCurrentCustomer,
        adminUsers,
        currentAdmin,
        registerAdmin,
        loginAdmin,
        logoutAdmin,
        resetAdminPassword,
        addProduct,
        updateProduct,
        deleteProduct,
        duplicateProduct,
        approveReview,
        rejectReview,
        deleteReview,
        replyToReview,
        featureReviewOnHomepage,
        updateWhatsAppSettings,
        updateSiteSettings,
        coupons,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        aiSettings,
        updateAISettings,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartCount,
        toggleWishlist,
        isInWishlist,
        toggleCompare,
        isInCompare,
        addReview,
        voteHelpful,
        navigateToProduct,
        generateWhatsAppLink,
        generateCheckoutWhatsAppLink,
        createOrder,
        updateOrderStatus
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
