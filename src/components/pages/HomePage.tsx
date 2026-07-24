import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { HeroSection } from '../home/HeroSection';
import { AIBeautyConsultantWidget } from '../home/AIBEautyConsultantWidget';
import { BeforeAfterSection } from '../home/BeforeAfterSection';
import { FlashSaleSection } from '../home/FlashSaleSection';
import { InstagramGallerySection } from '../home/InstagramGallerySection';
import { ProductCard } from '../common/ProductCard';
import { QuickViewModal } from '../modals/QuickViewModal';
import { Product } from '../../types';
import { Sparkles, Award, ShieldCheck, RefreshCw, Star, CheckCircle, Bot } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { products, reviews, setActivePage, setSelectedCategory } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<'featured' | 'bestsellers' | 'newarrivals'>('featured');

  const categoriesList = [
    { name: "Serums & Elixirs", count: "8 Formulations", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800", desc: "24K Bio-Gold & Swiss Stem Cells" },
    { name: "Moisturizers", count: "6 Creams", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800", desc: "Bio-Peptides & Broad-Spectrum SPF" },
    { name: "Face Oils & Treatments", count: "5 Elixirs", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=800", desc: "Micronized Diamond & Rare Oils" },
    { name: "Eye Care", count: "4 Formulations", image: "https://images.unsplash.com/photo-1512290900676-26c2a4d0b5ae?auto=format&fit=crop&q=80&w=800", desc: "South Sea Pearl & Caffeine 3%" },
  ];

  const filteredProducts = products.filter(p => {
    if (activeTab === 'bestsellers') return p.isBestSeller;
    if (activeTab === 'newarrivals') return p.isNewArrival;
    return p.isFeatured || p.isBestSeller;
  });

  return (
    <div className="space-y-16 sm:space-y-20 pb-16 bg-[#FAF9F6]">
      {/* 1. Large Luxury Hero Section */}
      <HeroSection />

      {/* 2. Brand Value Props & Pillars */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 bg-white rounded-2xl border border-stone-200/80 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 text-[#AA771C] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-stone-900">24K Bio-Gold Active</h4>
              <p className="text-[11px] text-stone-500">Pure Swiss colloidal nanoparticles</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 text-[#AA771C] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-stone-900">Dermatologist Certified</h4>
              <p className="text-[11px] text-stone-500">Clinical study proven results</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 text-[#AA771C] flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-stone-900">AI Cellular Precision</h4>
              <p className="text-[11px] text-stone-500">Custom tailored routines</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/15 text-[#AA771C] flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-stone-900">Global Express Shipping</h4>
              <p className="text-[11px] text-stone-500">Complimentary on orders $200+</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AI Skin Analysis Banner Promo */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-[#1A1A1A] text-white rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/40 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
          <div className="lg:col-span-8 space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/50 px-3 py-1 rounded-full text-[#E5C158] text-xs font-bold uppercase tracking-widest">
              <Bot className="w-3.5 h-3.5" />
              <span>DENON AI DERMAL DIAGNOSTIC STUDIO</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold leading-tight">
              Analyze Your Skin Dermal Matrix In 30 Seconds
            </h2>
            <p className="text-stone-300 text-sm max-w-2xl leading-relaxed">
              Upload a clear selfie portrait or select your skin parameters. Our proprietary AI evaluates hydration, radiance, firmness, and texture scores to prescribe your exact DENON SKIN BEAUTY routine.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => setActivePage('ai-skin-analysis')}
                className="gold-gradient-bg text-black font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-widest hover:opacity-90 transition-opacity shadow-lg flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>Start Free AI Skin Analysis</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 relative z-10 hidden lg:block">
            <div className="glass-dark-luxury p-5 rounded-2xl border border-[#D4AF37]/30 text-center space-y-3">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#E5C158]">
                <Sparkles className="w-10 h-10" />
              </div>
              <h4 className="font-serif-luxury font-bold text-lg text-white">6-Point Dermal Score</h4>
              <p className="text-stone-400 text-xs">Hydration • Texture • Firmness • Radiance • Elasticity • Clarity</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Luxury Collections / Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Swiss Formulations</span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
            Curated Skincare Categories
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm">
            Select a category to explore pure bio-active gold and diamond infused cosmetics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoriesList.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => {
                setSelectedCategory(cat.name);
                setActivePage('categories');
              }}
              className="group relative aspect-[3/4] bg-stone-900 rounded-2xl overflow-hidden shadow-md cursor-pointer border border-stone-200"
            >
              <img
                src={cat.image || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'}
                alt={cat.name || ''}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] text-[#D4AF37] uppercase tracking-widest font-bold">{cat.count}</span>
                <h3 className="font-serif-luxury text-2xl font-bold group-hover:text-[#E5C158] transition-colors">{cat.name}</h3>
                <p className="text-stone-300 text-xs mt-1">{cat.desc}</p>
                <span className="mt-3 text-xs text-[#D4AF37] font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore Category →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Featured Products Catalog Tabs */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Catalog Showcase</span>
            <h2 className="font-serif-luxury text-3xl font-bold text-[#1A1A1A]">
              DENON Flagship Formulations
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-stone-100 p-1 rounded-full text-xs font-semibold">
            <button
              onClick={() => setActiveTab('featured')}
              className={`px-4 py-1.5 rounded-full transition-all ${activeTab === 'featured' ? 'bg-black text-[#E5C158]' : 'text-stone-600 hover:text-black'}`}
            >
              Featured
            </button>
            <button
              onClick={() => setActiveTab('bestsellers')}
              className={`px-4 py-1.5 rounded-full transition-all ${activeTab === 'bestsellers' ? 'bg-black text-[#E5C158]' : 'text-stone-600 hover:text-black'}`}
            >
              Best Sellers
            </button>
            <button
              onClick={() => setActiveTab('newarrivals')}
              className={`px-4 py-1.5 rounded-full transition-all ${activeTab === 'newarrivals' ? 'bg-black text-[#E5C158]' : 'text-stone-600 hover:text-black'}`}
            >
              New Arrivals
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => setActivePage('shop')}
            className="border-2 border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-[#E5C158] font-bold px-8 py-3 rounded-full text-xs uppercase tracking-widest transition-all"
          >
            View Complete DENON Shop Catalog ({products.length} Items)
          </button>
        </div>
      </section>

      {/* 6. AI Beauty Consultant Section */}
      <AIBeautyConsultantWidget />

      {/* 7. Flash Sale & Offers */}
      <FlashSaleSection />

      {/* 8. Before & After Results */}
      <BeforeAfterSection />

      {/* 9. Verified Testimonials & Customer Reviews Highlight */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">VIP Testimonials</span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#1A1A1A]">
            Loved By International Royalty & Dermatologists
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((rev) => (
            <div key={rev.id} className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                {rev.isVerifiedPurchase && (
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Verified Buyer
                  </span>
                )}
              </div>

              <p className="text-stone-700 text-xs italic leading-relaxed">
                "{rev.comment}"
              </p>

              <div className="flex items-center gap-3 pt-3 border-t border-stone-100">
                <img
                  src={rev.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"}
                  alt={rev.customerName}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]"
                />
                <div>
                  <h5 className="font-bold text-xs text-stone-900">{rev.customerName}</h5>
                  <span className="text-[10px] text-stone-400">{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Instagram Gallery */}
      <InstagramGallerySection />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
