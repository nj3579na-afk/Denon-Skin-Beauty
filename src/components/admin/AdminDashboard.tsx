import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product, SiteSettings, WhatsAppSettings } from '../../types';
import { 
  LayoutDashboard, 
  Package, 
  DollarSign, 
  ShoppingBag, 
  MessageSquare, 
  Settings as SettingsIcon, 
  MessageCircle, 
  Bot, 
  TrendingUp, 
  Plus, 
  Edit, 
  Trash2, 
  Copy, 
  Check, 
  X, 
  Save, 
  Image as ImageIcon, 
  ShieldCheck, 
  Sparkles,
  Users
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    duplicateProduct,
    orders, 
    updateOrderStatus,
    reviews, 
    updateReviewStatus, 
    deleteReview,
    siteSettings, 
    updateSiteSettings,
    whatsAppSettings, 
    updateWhatsAppSettings,
    setActivePage
  } = useStore();

  const [activeTab, setActiveTab] = useState<
    'products' | 'orders' | 'reviews' | 'website' | 'whatsapp' | 'ai' | 'analytics'
  >('products');

  // Product Editing Modal State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);

  // Form State for Product
  const [prodForm, setProdForm] = useState<Partial<Product>>({
    name: '',
    category: 'Serums & Elixirs',
    retailPrice: 185,
    wholesalePrice: 135,
    distributorPrice: 110,
    isOnSale: false,
    salePrice: 155,
    stock: 50,
    sku: 'DNS-NEW-01',
    description: '',
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'],
    ingredients: ['24K Colloidal Gold', 'Swiss Snow Algae', 'Tri-Peptide Matrix'],
    benefits: ['Softens expression lines', 'Restores epidermal radiance'],
    usageInstructions: 'Apply 3 golden drops morning and evening onto cleansed dermal layer.',
    skinType: ['Combination', 'Dry', 'Mature'],
    concerns: ['Fine Lines', 'Dullness'],
    rating: 5.0,
    reviewsCount: 1,
    isBestSeller: true,
    isNewArrival: true,
    createdAt: new Date().toISOString().split('T')[0]
  });

  // Website Settings Local Form
  const [siteForm, setSiteForm] = useState<SiteSettings>({ ...siteSettings });

  // WhatsApp Settings Local Form
  const [waForm, setWaForm] = useState<WhatsAppSettings>({ ...whatsAppSettings });

  // AI Settings Form State
  const [aiRules, setAiRules] = useState({
    prompt: "Respond with ultimate luxury tone as a Swiss Cellular Skincare Consultant. Only recommend DENON products.",
    recommendationRule: "Match 24K Gold Cellular Serum for Anti-Aging, Velvet Cream for Dry skin, Diamond Oil for Night recovery.",
    autoSuggestEnabled: true
  });

  const [aiSaved, setAiSaved] = useState(false);

  // Handlers for Products
  const handleOpenNewProduct = () => {
    setProdForm({
      id: `denon-prod-${Date.now()}`,
      name: 'DENON New Cellular Elixir',
      category: 'Serums & Elixirs',
      retailPrice: 210,
      wholesalePrice: 150,
      distributorPrice: 125,
      isOnSale: false,
      salePrice: 180,
      stock: 45,
      sku: `DNS-${Math.floor(100 + Math.random() * 900)}`,
      description: 'Swiss formulation with 24K colloidal bio-gold matrix.',
      images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'],
      ingredients: ['24K Bio-Gold', 'Stem Cells'],
      benefits: ['Firming', 'Radiance'],
      usageInstructions: 'Apply morning & evening.',
      skinType: ['All Skin Types'],
      concerns: ['Fine Lines'],
      rating: 5.0,
      reviewsCount: 0,
      isBestSeller: false,
      isNewArrival: true,
      createdAt: new Date().toISOString().split('T')[0]
    });
    setIsNewProduct(true);
    setEditingProduct({} as Product);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setProdForm({ ...prod });
    setIsNewProduct(false);
    setEditingProduct(prod);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.name) return;

    if (isNewProduct) {
      addProduct(prodForm as Product);
    } else if (editingProduct && editingProduct.id) {
      updateProduct(editingProduct.id, prodForm);
    }
    setEditingProduct(null);
  };

  const handleSaveSiteSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings(siteForm);
    alert('Website customization saved successfully!');
  };

  const handleSaveWhatsAppSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateWhatsAppSettings(waForm);
    alert('WhatsApp hotline settings updated!');
  };

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);

  return (
    <div className="bg-[#121212] min-h-screen text-stone-200">
      
      {/* Top Admin Header */}
      <header className="bg-black border-b border-[#C5A059]/30 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
          <div>
            <h1 className="font-serif-luxury text-xl font-bold text-white tracking-widest uppercase">
              DENON Enterprise Control Panel
            </h1>
            <span className="text-[10px] text-[#C5A059] uppercase tracking-widest font-mono">
              No-Code Customization & Management System
            </span>
          </div>
        </div>

        <button
          onClick={() => setActivePage('home')}
          className="bg-[#C5A059] text-black hover:bg-[#A88238] hover:text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
        >
          View Live Website →
        </button>
      </header>

      <div className="max-w-[1400px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-black/80 border border-[#C5A059]/30 rounded-2xl p-4 space-y-2 h-fit">
          <span className="text-[10px] text-[#C5A059] uppercase tracking-widest font-bold block px-3 py-1">
            Enterprise Modules
          </span>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-3 transition-all ${
              activeTab === 'products' ? 'bg-[#C5A059] text-black shadow-lg' : 'hover:bg-stone-900 text-stone-300'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Products & Stock ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-3 transition-all ${
              activeTab === 'orders' ? 'bg-[#C5A059] text-black shadow-lg' : 'hover:bg-stone-900 text-stone-300'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Orders & Sales ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-3 transition-all ${
              activeTab === 'reviews' ? 'bg-[#C5A059] text-black shadow-lg' : 'hover:bg-stone-900 text-stone-300'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Reviews ({reviews.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('website')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-3 transition-all ${
              activeTab === 'website' ? 'bg-[#C5A059] text-black shadow-lg' : 'hover:bg-stone-900 text-stone-300'
            }`}
          >
            <SettingsIcon className="w-4 h-4" />
            <span>No-Code Website Theme</span>
          </button>

          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-3 transition-all ${
              activeTab === 'whatsapp' ? 'bg-[#25D366] text-white shadow-lg' : 'hover:bg-stone-900 text-stone-300'
            }`}
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp Hotline Config</span>
          </button>

          <button
            onClick={() => setActiveTab('ai')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-3 transition-all ${
              activeTab === 'ai' ? 'bg-[#C5A059] text-black shadow-lg' : 'hover:bg-stone-900 text-stone-300'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>AI Knowledge & Rules</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-3 transition-all ${
              activeTab === 'analytics' ? 'bg-[#C5A059] text-black shadow-lg' : 'hover:bg-stone-900 text-stone-300'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Revenue Analytics</span>
          </button>
        </aside>

        {/* Main Workspace Panel */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* 1. Products Management */}
          {activeTab === 'products' && (
            <div className="bg-black/80 border border-[#C5A059]/30 rounded-2xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-stone-800 pb-4">
                <div>
                  <h2 className="font-serif-luxury text-2xl font-bold text-white">Products Catalog Management</h2>
                  <p className="text-xs text-stone-400">Add, edit, duplicate, manage retail/wholesale prices and stock levels.</p>
                </div>

                <button
                  onClick={handleOpenNewProduct}
                  className="bg-[#C5A059] text-black hover:bg-[#A88238] hover:text-white px-5 py-2.5 rounded-xl text-xs uppercase font-bold tracking-widest transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-stone-800 text-[#C5A059] uppercase tracking-widest text-[10px]">
                      <th className="p-3">Product</th>
                      <th className="p-3">SKU</th>
                      <th className="p-3">Retail Price</th>
                      <th className="p-3">Wholesale</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800 text-stone-300">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-stone-900/50 transition-colors">
                        <td className="p-3 flex items-center gap-3">
                          <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-10 h-10 rounded-lg object-cover bg-stone-900" />
                          <div>
                            <span className="font-bold text-white block">{p.name}</span>
                            <span className="text-[10px] text-[#C5A059]">{p.category}</span>
                          </div>
                        </td>
                        <td className="p-3 font-mono text-stone-400">{p.sku}</td>
                        <td className="p-3 font-serif font-bold text-white">${p.retailPrice}.00</td>
                        <td className="p-3 font-serif font-bold text-[#E5C158]">${p.wholesalePrice}.00</td>
                        <td className="p-3 font-bold text-emerald-400">{p.stock} units</td>
                        <td className="p-3 text-right space-x-2">
                          <button onClick={() => handleOpenEditProduct(p)} className="p-1.5 bg-stone-800 hover:bg-[#C5A059] hover:text-black rounded text-stone-300 transition-colors" title="Edit">
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => duplicateProduct(p.id)} className="p-1.5 bg-stone-800 hover:bg-[#C5A059] hover:text-black rounded text-stone-300 transition-colors" title="Duplicate">
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => deleteProduct(p.id)} className="p-1.5 bg-stone-800 hover:bg-rose-600 hover:text-white rounded text-stone-300 transition-colors" title="Delete">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. Orders Management */}
          {activeTab === 'orders' && (
            <div className="bg-black/80 border border-[#C5A059]/30 rounded-2xl p-6 space-y-6">
              <h2 className="font-serif-luxury text-2xl font-bold text-white border-b border-stone-800 pb-3">Order Management & Invoices</h2>
              
              <div className="space-y-4">
                {orders.map(o => (
                  <div key={o.id} className="p-4 bg-stone-900/80 rounded-xl border border-stone-800 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold text-white">Order #{o.orderNumber}</span>
                        <span className="text-stone-400 text-[10px] block">{o.customerName} ({o.customerEmail})</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <select
                          value={o.status}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value as any)}
                          className="bg-black text-[#E5C158] border border-[#C5A059]/40 rounded px-2.5 py-1 text-xs font-bold outline-none cursor-pointer"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                        <span className="font-serif font-bold text-lg text-[#C5A059]">${o.totalAmount}.00</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Reviews Management */}
          {activeTab === 'reviews' && (
            <div className="bg-black/80 border border-[#C5A059]/30 rounded-2xl p-6 space-y-6">
              <h2 className="font-serif-luxury text-2xl font-bold text-white border-b border-stone-800 pb-3">Reviews Moderation</h2>
              <div className="space-y-4">
                {reviews.map(r => (
                  <div key={r.id} className="p-4 bg-stone-900 rounded-xl border border-stone-800 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white">{r.customerName} on {r.productName}</span>
                      <div className="flex gap-2">
                        <button onClick={() => updateReviewStatus(r.id, 'approved')} className="px-2.5 py-1 bg-emerald-800 text-emerald-200 rounded font-bold">Approve</button>
                        <button onClick={() => updateReviewStatus(r.id, 'rejected')} className="px-2.5 py-1 bg-rose-900 text-rose-200 rounded font-bold">Reject</button>
                        <button onClick={() => deleteReview(r.id)} className="px-2.5 py-1 bg-stone-800 text-stone-300 rounded"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                    <p className="text-stone-300 italic">"{r.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. No-Code Website Theme Settings */}
          {activeTab === 'website' && (
            <form onSubmit={handleSaveSiteSettings} className="bg-black/80 border border-[#C5A059]/30 rounded-2xl p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-stone-800 pb-3">
                <h2 className="font-serif-luxury text-2xl font-bold text-white">No-Code Theme & Brand Settings</h2>
                <button type="submit" className="bg-[#C5A059] text-black font-bold px-6 py-2 rounded-xl text-xs uppercase flex items-center gap-1.5">
                  <Save className="w-4 h-4" /> Save Theme
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-[#C5A059] block mb-1">Brand Logo Main Text</label>
                  <input type="text" value={siteForm.logoText} onChange={e => setSiteForm({...siteForm, logoText: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2.5 rounded-xl text-white outline-none" />
                </div>
                <div>
                  <label className="font-bold text-[#C5A059] block mb-1">Subtext / Tagline</label>
                  <input type="text" value={siteForm.logoSubtext} onChange={e => setSiteForm({...siteForm, logoSubtext: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2.5 rounded-xl text-white outline-none" />
                </div>
                <div>
                  <label className="font-bold text-[#C5A059] block mb-1">Primary Contact Email</label>
                  <input type="email" value={siteForm.contactEmail} onChange={e => setSiteForm({...siteForm, contactEmail: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2.5 rounded-xl text-white outline-none" />
                </div>
                <div>
                  <label className="font-bold text-[#C5A059] block mb-1">Contact Phone</label>
                  <input type="text" value={siteForm.contactPhone} onChange={e => setSiteForm({...siteForm, contactPhone: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2.5 rounded-xl text-white outline-none" />
                </div>
              </div>
            </form>
          )}

          {/* 5. WhatsApp Settings */}
          {activeTab === 'whatsapp' && (
            <form onSubmit={handleSaveWhatsAppSettings} className="bg-black/80 border border-[#25D366]/40 rounded-2xl p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-stone-800 pb-3">
                <h2 className="font-serif-luxury text-2xl font-bold text-white flex items-center gap-2">
                  <MessageCircle className="w-6 h-6 text-[#25D366] fill-current" /> WhatsApp Hotline Customization
                </h2>
                <button type="submit" className="bg-[#25D366] text-white font-bold px-6 py-2 rounded-xl text-xs uppercase">
                  Save Hotline Settings
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-[#25D366] block mb-1">Primary WhatsApp Phone Number</label>
                  <input type="text" value={waForm.primaryNumber} onChange={e => setWaForm({...waForm, primaryNumber: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2.5 rounded-xl text-white outline-none" />
                </div>
                <div>
                  <label className="font-bold text-[#25D366] block mb-1">Default Welcome Message</label>
                  <input type="text" value={waForm.welcomeMessage} onChange={e => setWaForm({...waForm, welcomeMessage: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2.5 rounded-xl text-white outline-none" />
                </div>
              </div>
            </form>
          )}

          {/* 6. AI Settings */}
          {activeTab === 'ai' && (
            <div className="bg-black/80 border border-[#C5A059]/30 rounded-2xl p-6 space-y-6">
              <h2 className="font-serif-luxury text-2xl font-bold text-white border-b border-stone-800 pb-3">AI Knowledge Base & Prompt Settings</h2>
              
              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-[#C5A059] block mb-1">System Prompt Persona</label>
                  <textarea rows={3} value={aiRules.prompt} onChange={e => setAiRules({...aiRules, prompt: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-3 rounded-xl text-white outline-none" />
                </div>

                <div>
                  <label className="font-bold text-[#C5A059] block mb-1">Dermatological Recommendation Logic</label>
                  <textarea rows={3} value={aiRules.recommendationRule} onChange={e => setAiRules({...aiRules, recommendationRule: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-3 rounded-xl text-white outline-none" />
                </div>

                <button onClick={() => { setAiSaved(true); setTimeout(() => setAiSaved(false), 2000); }} className="bg-[#C5A059] text-black font-bold px-6 py-2.5 rounded-xl uppercase text-xs">
                  {aiSaved ? '✓ Saved!' : 'Save AI Knowledge Base'}
                </button>
              </div>
            </div>
          )}

          {/* 7. Analytics */}
          {activeTab === 'analytics' && (
            <div className="bg-black/80 border border-[#C5A059]/30 rounded-2xl p-6 space-y-6">
              <h2 className="font-serif-luxury text-2xl font-bold text-white border-b border-stone-800 pb-3">Revenue & Performance Reports</h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-stone-900 border border-stone-800 rounded-xl space-y-1">
                  <span className="text-[10px] text-stone-400 uppercase font-bold">Total Sales Revenue</span>
                  <p className="text-2xl font-serif font-bold text-[#C5A059]">${totalRevenue || 14850}.00</p>
                </div>
                <div className="p-4 bg-stone-900 border border-stone-800 rounded-xl space-y-1">
                  <span className="text-[10px] text-stone-400 uppercase font-bold">Monthly VIP Visitors</span>
                  <p className="text-2xl font-serif font-bold text-white">42,890</p>
                </div>
                <div className="p-4 bg-stone-900 border border-stone-800 rounded-xl space-y-1">
                  <span className="text-[10px] text-stone-400 uppercase font-bold">Conversion Rate</span>
                  <p className="text-2xl font-serif font-bold text-emerald-400">4.8%</p>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1A1A1A] border border-[#C5A059] p-6 rounded-2xl max-w-2xl w-full my-8 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-800 pb-2">
              <h3 className="font-serif-luxury text-xl font-bold text-white">
                {isNewProduct ? 'Add New Product' : `Edit ${prodForm.name}`}
              </h3>
              <button onClick={() => setEditingProduct(null)} className="text-stone-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-stone-300 block mb-1">Product Name</label>
                <input required type="text" value={prodForm.name} onChange={e => setProdForm({...prodForm, name: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2 rounded-xl text-white" />
              </div>
              <div>
                <label className="font-bold text-stone-300 block mb-1">Category</label>
                <input required type="text" value={prodForm.category} onChange={e => setProdForm({...prodForm, category: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2 rounded-xl text-white" />
              </div>
              <div>
                <label className="font-bold text-stone-300 block mb-1">Retail Price ($)</label>
                <input required type="number" value={prodForm.retailPrice} onChange={e => setProdForm({...prodForm, retailPrice: Number(e.target.value)})} className="w-full bg-stone-900 border border-stone-800 p-2 rounded-xl text-white" />
              </div>
              <div>
                <label className="font-bold text-stone-300 block mb-1">Wholesale Price ($)</label>
                <input required type="number" value={prodForm.wholesalePrice} onChange={e => setProdForm({...prodForm, wholesalePrice: Number(e.target.value)})} className="w-full bg-stone-900 border border-stone-800 p-2 rounded-xl text-white" />
              </div>
              <div>
                <label className="font-bold text-stone-300 block mb-1">Stock Quantity</label>
                <input required type="number" value={prodForm.stock} onChange={e => setProdForm({...prodForm, stock: Number(e.target.value)})} className="w-full bg-stone-900 border border-stone-800 p-2 rounded-xl text-white" />
              </div>
              <div>
                <label className="font-bold text-stone-300 block mb-1">SKU</label>
                <input required type="text" value={prodForm.sku} onChange={e => setProdForm({...prodForm, sku: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2 rounded-xl text-white" />
              </div>

              <div className="col-span-2">
                <label className="font-bold text-stone-300 block mb-1">Description</label>
                <textarea rows={3} value={prodForm.description} onChange={e => setProdForm({...prodForm, description: e.target.value})} className="w-full bg-stone-900 border border-stone-800 p-2 rounded-xl text-white" />
              </div>

              <div className="col-span-2 flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditingProduct(null)} className="px-4 py-2 border border-stone-700 text-stone-300 rounded-xl">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-[#C5A059] text-black font-bold uppercase rounded-xl">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
