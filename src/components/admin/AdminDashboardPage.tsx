import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product, Order, Review, Coupon } from '../../types';
import { 
  LayoutDashboard, Package, ShoppingCart, Star, MessageCircle, Globe, 
  BarChart3, Plus, Edit, Trash2, Copy, Check, X, ShieldCheck, Sparkles, Save, Eye,
  LogOut, UserCheck, Tag, Bot, Layers, CheckCircle2, Shield
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { 
    products, addProduct, updateProduct, deleteProduct, duplicateProduct,
    orders, updateOrderStatus,
    reviews, approveReview, rejectReview, replyToReview, deleteReview, featureReviewOnHomepage,
    whatsAppSettings, updateWhatsAppSettings,
    siteSettings, updateSiteSettings,
    currentAdmin, logoutAdmin,
    coupons, addCoupon, updateCoupon, deleteCoupon,
    aiSettings, updateAISettings
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'reviews' | 'coupons' | 'ai' | 'whatsapp' | 'website' | 'analytics'>('overview');

  // Modal / Editing states for products
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);

  // New product form state
  const [prodForm, setProdForm] = useState<Partial<Product>>({
    name: '',
    tagLine: '',
    category: 'Serums & Elixirs',
    description: '',
    retailPrice: 280,
    wholesalePrice: 190,
    distributorPrice: 150,
    salePrice: undefined,
    isOnSale: false,
    stock: 50,
    sku: 'DEN-NEW-001',
    barcode: '7640001112233',
    rating: 5.0,
    reviewsCount: 1,
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'],
    videoUrl: '',
    ingredients: ['24K Bio-Gold', 'Swiss Snow Algae'],
    benefits: ['Cellular repair', 'Collagen boost'],
    usageInstructions: ['Apply 3-4 drops morning & night'],
    skinType: ['All Skin Types'],
    concerns: ['Anti-Aging', 'Fine Lines'],
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: true
  });

  // Review reply state
  const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // WhatsApp form state
  const [waForm, setWaForm] = useState(whatsAppSettings);

  // Website settings form state
  const [siteForm, setSiteForm] = useState(siteSettings);

  // AI Settings form state
  const [aiForm, setAiForm] = useState(aiSettings);

  // Coupon form state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponValue, setNewCouponValue] = useState(20);
  const [newCouponType, setNewCouponType] = useState<'percentage' | 'fixed'>('percentage');

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, prodForm);
      setEditingProduct(null);
    } else {
      addProduct({
        ...prodForm as any,
        id: 'denon-' + Date.now(),
        createdAt: new Date().toISOString()
      });
      setIsCreatingProduct(false);
    }
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    addCoupon({
      id: `c-${Date.now()}`,
      code: newCouponCode.trim().toUpperCase(),
      discountType: newCouponType,
      discountValue: newCouponValue,
      isActive: true,
      usageCount: 0,
      expiryDate: '2026-12-31'
    });
    setNewCouponCode('');
  };

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || (o as any).totalAmount || 0), 0);

  return (
    <div className="py-8 bg-[#0F0F0F] text-stone-200 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Admin Bar */}
        <div className="bg-[#141414] p-6 rounded-3xl border border-[#C5A059]/40 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#AA7C11] text-black font-bold flex items-center justify-center text-2xl shadow-xl">
              👑
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-[#C5A059] uppercase tracking-[0.2em] font-bold">
                  DENON VIP CONTROL STUDIO
                </span>
                <span className="bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40 text-[9px] px-2 py-0.5 rounded-full font-mono font-bold">
                  {currentAdmin?.role || 'Super Admin'}
                </span>
              </div>
              <h1 className="font-serif-luxury text-2xl font-bold text-white tracking-wide">
                Welcome, {currentAdmin?.name || 'Administrator'}
              </h1>
              <p className="text-xs text-stone-400 font-mono">
                {currentAdmin?.email || 'admin@denonskinbeauty.vip'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-emerald-950/80 border border-emerald-700/60 text-emerald-400 text-xs px-3.5 py-1.5 rounded-full font-mono font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live System Active
            </span>

            <button
              onClick={logoutAdmin}
              className="bg-rose-950/60 hover:bg-rose-900 border border-rose-700/50 text-rose-300 hover:text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-800 text-xs font-bold uppercase tracking-wider overflow-x-auto bg-[#141414] rounded-2xl p-1.5 space-x-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${activeTab === 'overview' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold' : 'text-stone-400 hover:text-white'}`}
          >
            <LayoutDashboard className="w-4 h-4" /> Overview
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${activeTab === 'products' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold' : 'text-stone-400 hover:text-white'}`}
          >
            <Package className="w-4 h-4" /> Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${activeTab === 'orders' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold' : 'text-stone-400 hover:text-white'}`}
          >
            <ShoppingCart className="w-4 h-4" /> Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${activeTab === 'reviews' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold' : 'text-stone-400 hover:text-white'}`}
          >
            <Star className="w-4 h-4" /> Reviews ({reviews.length})
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${activeTab === 'coupons' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold' : 'text-stone-400 hover:text-white'}`}
          >
            <Tag className="w-4 h-4" /> Coupons ({coupons.length})
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${activeTab === 'ai' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold' : 'text-stone-400 hover:text-white'}`}
          >
            <Bot className="w-4 h-4" /> AI Beauty Suite
          </button>
          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${activeTab === 'whatsapp' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold' : 'text-stone-400 hover:text-white'}`}
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp VIP
          </button>
          <button
            onClick={() => setActiveTab('website')}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${activeTab === 'website' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-extrabold' : 'text-stone-400 hover:text-white'}`}
          >
            <Globe className="w-4 h-4" /> Site Branding & SEO
          </button>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#141414] border border-stone-800 p-5 rounded-2xl space-y-1">
                <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest">Total Sales Revenue</span>
                <span className="font-serif-luxury text-3xl font-bold text-[#E5C158] block">${totalRevenue}</span>
              </div>
              <div className="bg-[#141414] border border-stone-800 p-5 rounded-2xl space-y-1">
                <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest">Total Orders</span>
                <span className="font-serif-luxury text-3xl font-bold text-white block">{orders.length}</span>
              </div>
              <div className="bg-[#141414] border border-stone-800 p-5 rounded-2xl space-y-1">
                <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest">Catalog Formulations</span>
                <span className="font-serif-luxury text-3xl font-bold text-white block">{products.length}</span>
              </div>
              <div className="bg-[#141414] border border-stone-800 p-5 rounded-2xl space-y-1">
                <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest">Conversion Rate</span>
                <span className="font-serif-luxury text-3xl font-bold text-emerald-400 block">4.82%</span>
              </div>
            </div>

            {/* Recent Orders Preview */}
            <div className="bg-[#141414] p-6 rounded-2xl border border-stone-800 space-y-4">
              <h3 className="font-serif-luxury text-xl font-bold text-white">Recent Customer Activity</h3>
              <div className="space-y-3">
                {orders.slice(0, 5).map(o => (
                  <div key={o.id} className="bg-black/60 p-4 rounded-xl border border-stone-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white font-mono">{o.orderNumber || o.id}</span>
                      <span className="text-stone-400 block">{o.customer?.name || 'VIP Client'} • ${o.total} ({o.paymentMethod})</span>
                    </div>
                    <span className="bg-amber-950/80 border border-amber-700/60 text-amber-300 text-[10px] px-2.5 py-1 rounded-full font-mono font-bold">
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div>
                <h3 className="font-serif-luxury text-xl font-bold text-white">Product Catalog & Pricing Tier Studio</h3>
                <p className="text-xs text-stone-400">Manage Retail, Wholesale, and Distributor prices, stock levels, and product images.</p>
              </div>
              <button
                onClick={() => {
                  setProdForm({
                    name: 'DENON 24K Diamond Bio-Peptide Rejuvenator',
                    tagLine: 'Pure 24K Bio-Gold & Swiss Snow Algae',
                    category: 'Serums & Elixirs',
                    description: 'Cellular rejuvenation formulation.',
                    retailPrice: 290,
                    wholesalePrice: 195,
                    distributorPrice: 160,
                    stock: 60,
                    sku: 'DEN-NEW-' + Math.floor(Math.random() * 1000),
                    barcode: '764000' + Math.floor(Math.random() * 100000),
                    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'],
                    ingredients: ['24K Bio-Gold', 'Swiss Snow Algae'],
                    benefits: ['Cellular repair'],
                    usageInstructions: ['Apply daily morning and evening'],
                    skinType: ['All Skin Types'],
                    concerns: ['Anti-Aging']
                  });
                  setIsCreatingProduct(true);
                }}
                className="bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Formulation
              </button>
            </div>

            {/* Product List Table */}
            <div className="bg-[#141414] rounded-2xl border border-stone-800 overflow-x-auto p-4">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-stone-800 text-stone-400 uppercase text-[10px] tracking-wider">
                    <th className="p-3">Product Name</th>
                    <th className="p-3">SKU</th>
                    <th className="p-3">Retail Price</th>
                    <th className="p-3">Wholesale Price</th>
                    <th className="p-3">Distributor Price</th>
                    <th className="p-3">Stock Units</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-stone-900/50 transition-colors">
                      <td className="p-3 flex items-center gap-3">
                        <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-10 h-10 rounded-lg object-cover border border-stone-700 shrink-0" />
                        <div>
                          <h5 className="font-bold text-white">{p.name}</h5>
                          <span className="text-[10px] text-[#C5A059]">{p.category}</span>
                        </div>
                      </td>
                      <td className="p-3 font-mono text-stone-400">{p.sku}</td>
                      <td className="p-3 font-bold text-white">${p.retailPrice}</td>
                      <td className="p-3 text-stone-300">${p.wholesalePrice}</td>
                      <td className="p-3 text-stone-400">${p.distributorPrice}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] font-mono ${p.stock < (p.lowStockAlert || 10) ? 'bg-rose-950 text-rose-300 border border-rose-700' : 'bg-emerald-950 text-emerald-400 border border-emerald-700'}`}>
                          {p.stock} units
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingProduct(p);
                            setProdForm(p);
                          }}
                          className="p-1.5 bg-stone-800 text-stone-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => duplicateProduct(p.id)}
                          className="p-1.5 bg-stone-800 text-stone-300 hover:text-[#C5A059] rounded-lg transition-colors cursor-pointer"
                          title="Duplicate"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="p-1.5 bg-stone-800 text-stone-300 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Create/Edit Product Modal Form */}
            {(isCreatingProduct || editingProduct) && (
              <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 overflow-y-auto">
                <div className="bg-[#161616] border border-[#C5A059]/40 w-full max-w-2xl rounded-3xl p-6 space-y-4 my-8 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                    <h3 className="font-serif-luxury text-lg font-bold text-white">
                      {editingProduct ? `Edit ${editingProduct.name}` : 'Create New Formulation'}
                    </h3>
                    <button
                      onClick={() => { setIsCreatingProduct(false); setEditingProduct(null); }}
                      className="text-stone-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-stone-400 mb-1">Product Name</label>
                        <input
                          type="text"
                          required
                          value={prodForm.name}
                          onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                          className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 mb-1">Category</label>
                        <select
                          value={prodForm.category}
                          onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                          className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none"
                        >
                          <option value="Serums & Elixirs">Serums & Elixirs</option>
                          <option value="Moisturizers">Moisturizers</option>
                          <option value="Face Oils & Treatments">Face Oils & Treatments</option>
                          <option value="Cleansers">Cleansers</option>
                          <option value="Eye Care">Eye Care</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-stone-400 mb-1">Retail Price ($)</label>
                        <input
                          type="number"
                          value={prodForm.retailPrice}
                          onChange={(e) => setProdForm({ ...prodForm, retailPrice: Number(e.target.value) })}
                          className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 mb-1">Wholesale Price ($)</label>
                        <input
                          type="number"
                          value={prodForm.wholesalePrice}
                          onChange={(e) => setProdForm({ ...prodForm, wholesalePrice: Number(e.target.value) })}
                          className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 mb-1">Distributor Price ($)</label>
                        <input
                          type="number"
                          value={prodForm.distributorPrice}
                          onChange={(e) => setProdForm({ ...prodForm, distributorPrice: Number(e.target.value) })}
                          className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-stone-400 mb-1">Stock Units</label>
                        <input
                          type="number"
                          value={prodForm.stock}
                          onChange={(e) => setProdForm({ ...prodForm, stock: Number(e.target.value) })}
                          className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-400 mb-1">SKU Code</label>
                        <input
                          type="text"
                          value={prodForm.sku}
                          onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                          className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-stone-400 mb-1">Product Image URL</label>
                      <input
                        type="text"
                        value={prodForm.images?.[0] || ''}
                        onChange={(e) => setProdForm({ ...prodForm, images: [e.target.value] })}
                        className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-bold py-3 rounded-xl uppercase tracking-widest cursor-pointer"
                    >
                      Save Product Formulation
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="bg-[#141414] p-6 rounded-2xl border border-stone-800 space-y-4">
            <h3 className="font-serif-luxury text-xl font-bold text-white">Live Customer Orders & Status Tracking</h3>
            <div className="space-y-3">
              {orders.map(o => (
                <div key={o.id} className="bg-black/60 p-4 rounded-xl border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="font-bold text-white font-mono text-sm">{o.orderNumber || o.id}</span>
                    <span className="text-stone-400 block">{o.customer?.name} • ${o.total} ({o.paymentMethod})</span>
                    <span className="text-[10px] text-stone-500 font-mono">{o.date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={o.status}
                      onChange={(e: any) => updateOrderStatus(o.id, e.target.value)}
                      className="bg-[#0A0A0A] border border-stone-700 text-stone-200 rounded-lg px-3 py-1.5 text-xs font-bold outline-none cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === 'reviews' && (
          <div className="bg-[#141414] p-6 rounded-2xl border border-stone-800 space-y-4">
            <h3 className="font-serif-luxury text-xl font-bold text-white">Customer Review Moderation</h3>
            <div className="space-y-3">
              {reviews.map(r => (
                <div key={r.id} className="bg-black/60 p-4 rounded-xl border border-stone-800 space-y-2 text-xs">
                  <div className="flex justify-between items-center text-stone-400">
                    <span className="font-bold text-white">{r.customerName} ⭐ {r.rating}</span>
                    <button onClick={() => deleteReview(r.id)} className="text-rose-500 hover:underline text-xs cursor-pointer">
                      Delete Review
                    </button>
                  </div>
                  <p className="text-stone-300">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COUPONS TAB */}
        {activeTab === 'coupons' && (
          <div className="bg-[#141414] p-6 rounded-2xl border border-stone-800 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <h3 className="font-serif-luxury text-xl font-bold text-white">Coupons & VIP Promo Codes</h3>
            </div>

            <form onSubmit={handleAddCoupon} className="flex flex-col sm:flex-row gap-3 bg-black/60 p-4 rounded-2xl border border-stone-800 text-xs">
              <input
                type="text"
                placeholder="PROMO CODE (e.g. GOLD30)"
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value)}
                className="bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white font-mono uppercase outline-none"
              />
              <input
                type="number"
                placeholder="Discount Value"
                value={newCouponValue}
                onChange={(e) => setNewCouponValue(Number(e.target.value))}
                className="bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white font-mono outline-none w-32"
              />
              <select
                value={newCouponType}
                onChange={(e: any) => setNewCouponType(e.target.value)}
                className="bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount ($)</option>
              </select>
              <button type="submit" className="bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-bold px-4 py-2 rounded-xl uppercase text-xs cursor-pointer">
                Create Coupon
              </button>
            </form>

            <div className="space-y-3">
              {coupons.map(c => (
                <div key={c.id} className="bg-black/60 p-4 rounded-xl border border-stone-800 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-mono font-bold text-[#E5C158] text-sm">{c.code}</span>
                    <span className="text-stone-400 block">
                      {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `$${c.discountValue} OFF`} • Used {c.usageCount} times
                    </span>
                  </div>
                  <button onClick={() => deleteCoupon(c.id)} className="text-rose-500 hover:underline text-xs cursor-pointer">
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI SETTINGS TAB */}
        {activeTab === 'ai' && (
          <div className="bg-[#141414] p-6 rounded-2xl border border-stone-800 space-y-4 text-xs">
            <h3 className="font-serif-luxury text-xl font-bold text-white">AI Skin Scan & Beauty Consultant Engine</h3>
            <div className="space-y-4 max-w-lg">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={aiForm.enableSkinAnalysis}
                  onChange={(e) => setAiForm({ ...aiForm, enableSkinAnalysis: e.target.checked })}
                  className="rounded bg-black border-stone-800 text-[#C5A059]"
                />
                <span className="text-stone-300 font-bold">Enable AI Skin Scan & Selfie Diagnostics</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={aiForm.enableBeautyConsultant}
                  onChange={(e) => setAiForm({ ...aiForm, enableBeautyConsultant: e.target.checked })}
                  className="rounded bg-black border-stone-800 text-[#C5A059]"
                />
                <span className="text-stone-300 font-bold">Enable 24/7 AI Beauty Consultant</span>
              </label>

              <div>
                <label className="block text-stone-400 mb-1">AI Consultant Persona</label>
                <select
                  value={aiForm.consultantTone}
                  onChange={(e: any) => setAiForm({ ...aiForm, consultantTone: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-stone-800 text-white rounded-xl px-3 py-2 outline-none"
                >
                  <option value="Luxury Concierge">Luxury VIP Concierge</option>
                  <option value="Dermatologist Expert">Dermatologist Expert</option>
                  <option value="Holistic Aesthetician">Holistic Aesthetician</option>
                </select>
              </div>

              <button
                onClick={() => {
                  updateAISettings(aiForm);
                  alert("AI Suite settings saved successfully!");
                }}
                className="bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-bold px-6 py-2.5 rounded-xl uppercase tracking-wider cursor-pointer"
              >
                Save AI Configuration
              </button>
            </div>
          </div>
        )}

        {/* WHATSAPP TAB */}
        {activeTab === 'whatsapp' && (
          <div className="bg-[#141414] p-6 rounded-2xl border border-stone-800 space-y-4 text-xs">
            <h3 className="font-serif-luxury text-xl font-bold text-white">WhatsApp Direct VIP Ordering Hotline</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateWhatsAppSettings(waForm);
                alert("WhatsApp settings updated!");
              }}
              className="space-y-4 max-w-lg"
            >
              <div>
                <label className="block text-stone-400 mb-1">Primary WhatsApp Hotline Number</label>
                <input
                  type="text"
                  value={waForm.primaryNumber}
                  onChange={(e) => setWaForm({ ...waForm, primaryNumber: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none font-mono"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">Welcome Message</label>
                <input
                  type="text"
                  value={waForm.welcomeMessage}
                  onChange={(e) => setWaForm({ ...waForm, welcomeMessage: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none"
                />
              </div>
              <button type="submit" className="bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-bold px-6 py-2.5 rounded-xl uppercase tracking-wider cursor-pointer">
                Save WhatsApp Settings
              </button>
            </form>
          </div>
        )}

        {/* WEBSITE TAB */}
        {activeTab === 'website' && (
          <div className="bg-[#141414] p-6 rounded-2xl border border-stone-800 space-y-4 text-xs">
            <h3 className="font-serif-luxury text-xl font-bold text-white">Site Branding & SEO Metadata</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSiteSettings(siteForm);
                alert("Website settings updated!");
              }}
              className="space-y-4 max-w-lg"
            >
              <div>
                <label className="block text-stone-400 mb-1">Brand Logo Title</label>
                <input
                  type="text"
                  value={siteForm.logoText}
                  onChange={(e) => setSiteForm({ ...siteForm, logoText: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-stone-400 mb-1">SEO Title Tag</label>
                <input
                  type="text"
                  value={siteForm.seoMetaTitle || siteForm.siteTitle}
                  onChange={(e) => setSiteForm({ ...siteForm, seoMetaTitle: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-3 py-2 text-white outline-none"
                />
              </div>
              <button type="submit" className="bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black font-bold px-6 py-2.5 rounded-xl uppercase tracking-wider cursor-pointer">
                Save Website Branding
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
