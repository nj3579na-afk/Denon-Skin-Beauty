import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ActivePage } from '../../types';
import { Search, ShoppingBag, Heart, ArrowLeftRight, User, Shield, Menu, X, Sparkles, MessageCircle } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    siteSettings, 
    cart, 
    wishlist, 
    compareList, 
    priceTier, 
    setPriceTier, 
    activePage, 
    setActivePage,
    setSelectedCategory,
    whatsAppSettings
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleNavClick = (page: ActivePage, category?: string) => {
    if (category) setSelectedCategory(category);
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActivePage('shop');
      setSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFCFB]/95 backdrop-blur-md border-b border-[#EBE6DF]">
      {/* Top Privilege Tier Bar */}
      <div className="bg-[#121212] text-[#C5A059] px-4 py-1.5 text-[10px] tracking-[0.2em] font-semibold flex items-center justify-between border-b border-[#C5A059]/30">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            <span className="truncate">GENEVA • PARIS • NEW YORK • SEOUL • DENON CELLULAR BEAUTY</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            {/* Price Tier Switcher */}
            <div className="flex items-center gap-1.5 text-stone-300">
              <span className="hidden sm:inline">Price Tier:</span>
              <select
                value={priceTier}
                onChange={(e) => setPriceTier(e.target.value as any)}
                className="bg-black text-[#E5C158] border border-[#C5A059]/40 rounded px-2 py-0.5 text-[10px] uppercase font-bold outline-none cursor-pointer"
              >
                <option value="retail">Retail VIP</option>
                <option value="wholesale">Wholesale Partner</option>
                <option value="distributor">Distributor Member</option>
              </select>
            </div>

            <button
              onClick={() => handleNavClick('admin-dashboard')}
              className="hover:text-white transition-colors flex items-center gap-1 font-bold text-white bg-[#C5A059]/20 px-2 py-0.5 rounded border border-[#C5A059]"
            >
              <Shield className="w-3 h-3 text-[#C5A059]" />
              <span className="hidden sm:inline">Admin Dashboard</span>
              <span className="sm:hidden">Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Clean Minimalist Navbar */}
      <div className="max-w-[1400px] mx-auto h-20 px-4 sm:px-8 lg:px-12 flex items-center justify-between relative">
        
        {/* Left Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium text-[#121212]">
          <button 
            onClick={() => handleNavClick('shop')} 
            className={`hover:text-[#C5A059] transition-colors ${activePage === 'shop' ? 'text-[#C5A059] font-bold' : ''}`}
          >
            Shop
          </button>

          <button 
            onClick={() => handleNavClick('categories')} 
            className={`hover:text-[#C5A059] transition-colors ${activePage === 'categories' ? 'text-[#C5A059] font-bold' : ''}`}
          >
            Collections
          </button>

          <button 
            onClick={() => handleNavClick('ai-skin-analysis')} 
            className={`hover:text-[#C5A059] transition-colors flex items-center gap-1 font-bold text-[#C5A059] ${activePage === 'ai-skin-analysis' ? 'underline' : ''}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI Skin Scan
          </button>

          <button 
            onClick={() => handleNavClick('ai-beauty-consultant')} 
            className={`hover:text-[#C5A059] transition-colors ${activePage === 'ai-beauty-consultant' ? 'text-[#C5A059] font-bold' : ''}`}
          >
            AI Concierge
          </button>

          <button 
            onClick={() => handleNavClick('blog')} 
            className={`hover:text-[#C5A059] transition-colors ${activePage === 'blog' ? 'text-[#C5A059] font-bold' : ''}`}
          >
            Science
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-[#121212] p-2 hover:text-[#C5A059]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Center Brand Identity (Illuminating Pearl Essence Inspired) */}
        <div 
          onClick={() => handleNavClick('home')}
          className="cursor-pointer flex flex-col items-center select-none"
        >
          <span className="text-2xl sm:text-3xl font-serif-luxury tracking-[0.3em] font-light italic leading-none text-[#121212]">
            {siteSettings.logoText}
          </span>
          <span className="text-[9px] uppercase tracking-[0.5em] font-bold text-[#C5A059] mt-1 opacity-90">
            {siteSettings.logoSubtext}
          </span>
        </div>

        {/* Right Utility Icons */}
        <div className="flex items-center gap-4 sm:gap-6 text-[11px] uppercase tracking-[0.15em] text-[#121212]">
          
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="hover:text-[#C5A059] transition-colors p-1"
            title="Search"
          >
            <Search className="w-4 h-4 sm:w-4 sm:h-4" />
          </button>

          <button
            onClick={() => handleNavClick('wishlist')}
            className="hidden sm:flex items-center gap-1 hover:text-[#C5A059] transition-colors relative"
            title="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="bg-[#C5A059] text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => handleNavClick('compare')}
            className="hidden sm:flex items-center gap-1 hover:text-[#C5A059] transition-colors relative"
            title="Compare"
          >
            <ArrowLeftRight className="w-4 h-4" />
            {compareList.length > 0 && (
              <span className="bg-[#121212] text-[#C5A059] w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold">
                {compareList.length}
              </span>
            )}
          </button>

          <button
            onClick={() => handleNavClick('customer-dashboard')}
            className="hidden sm:flex items-center gap-1 hover:text-[#C5A059] transition-colors"
            title="Account"
          >
            <User className="w-4 h-4" />
          </button>

          {/* Cart Icon with Gold Counter */}
          <button
            onClick={() => handleNavClick('cart')}
            className="flex items-center gap-2 hover:text-[#C5A059] transition-colors group"
          >
            <span className="hidden md:inline">Cart</span>
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-[#121212] group-hover:text-[#C5A059] transition-colors" />
              <span className="absolute -top-1 -right-1 bg-[#C5A059] text-white w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shadow-xs">
                {cartCount}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Expandable Search Input Bar */}
      {searchOpen && (
        <div className="bg-[#F5F5F0] border-t border-[#EBE6DF] p-4 animate-in slide-in-from-top-2">
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex gap-2">
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 24K Gold serums, bio-peptide creams, eye care..."
              className="flex-1 bg-white border border-[#EBE6DF] focus:border-[#C5A059] rounded-xl px-4 py-2.5 text-xs text-stone-900 outline-none"
            />
            <button
              type="submit"
              className="bg-[#121212] text-white hover:bg-[#C5A059] hover:text-black px-6 py-2.5 rounded-xl text-xs uppercase font-bold tracking-widest transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDFCFB] border-b border-[#EBE6DF] p-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3 text-xs uppercase tracking-widest font-semibold text-[#121212]">
            <button onClick={() => handleNavClick('home')} className="text-left py-2 border-b border-stone-100">Home</button>
            <button onClick={() => handleNavClick('shop')} className="text-left py-2 border-b border-stone-100">Shop Catalog</button>
            <button onClick={() => handleNavClick('categories')} className="text-left py-2 border-b border-stone-100">Collections</button>
            <button onClick={() => handleNavClick('ai-skin-analysis')} className="text-left py-2 border-b border-stone-100 text-[#C5A059] font-bold">✨ AI Skin Scan</button>
            <button onClick={() => handleNavClick('ai-beauty-consultant')} className="text-left py-2 border-b border-stone-100 text-[#C5A059] font-bold">🤖 AI Beauty Consultant</button>
            <button onClick={() => handleNavClick('customer-dashboard')} className="text-left py-2 border-b border-stone-100">My Account</button>
            <button onClick={() => handleNavClick('admin-dashboard')} className="text-left py-2 border-b border-stone-100 font-bold text-amber-700">Admin Control Panel</button>
          </div>
        </div>
      )}
    </header>
  );
};
