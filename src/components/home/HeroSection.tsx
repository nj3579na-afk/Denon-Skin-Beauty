import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Sparkles, MessageCircle, Scan, Bot, ArrowRight, ShieldCheck } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { siteSettings, products, setActivePage, navigateToProduct, addToCart, whatsAppSettings } = useStore();

  const heroProducts = products.slice(0, 3);

  const handleWhatsAppClick = () => {
    const cleanNum = whatsAppSettings.primaryNumber.replace(/[^0-9+]/g, '');
    const msg = encodeURIComponent("Hello DENON SKIN BEAUTY VIP Concierge, I would like an AI skin analysis and advice on the Illuminating Pearl Essence routine.");
    window.open(`https://wa.me/${cleanNum}?text=${msg}`, '_blank');
  };

  return (
    <section className="bg-[#FDFCFB] border-b border-[#EBE6DF] text-[#121212] overflow-hidden">
      <div className="max-w-[1400px] mx-auto min-h-[640px] lg:min-h-[720px] flex flex-col lg:flex-row">
        
        {/* Left Main Showcase Area */}
        <div className="flex-1 flex flex-col border-r border-[#EBE6DF]">
          
          {/* Top Hero Statement */}
          <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative bg-[#FDFCFB]">
            {/* Award Badge */}
            <div className="self-start mb-6 px-3.5 py-1 border border-[#C5A059] text-[#C5A059] text-[10px] uppercase tracking-[0.25em] font-semibold rounded-full flex items-center gap-1.5 bg-[#C5A059]/5">
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              <span>Award-Winning Swiss Formula</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif-luxury font-light italic leading-[0.92] mb-6 tracking-tight text-[#121212]">
              Illuminating<br />
              <span className="pl-6 sm:pl-12 font-normal not-italic text-[#C5A059] inline-block">Pearl Essence</span>
            </h1>

            {/* Description */}
            <p className="text-sm text-stone-600 max-w-lg leading-relaxed mb-8 font-light">
              Experience the pinnacle of luxury skincare. Our AI-formulated cellular serum adapts dynamically to your unique environment, skin barrier, and cellular needs for timeless golden radiance.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setActivePage('shop')}
                className="bg-[#121212] text-white px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#C5A059] hover:text-black transition-all flex items-center gap-2 shadow-sm"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setActivePage('ai-skin-analysis')}
                className="border border-[#121212] text-[#121212] px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#F5F5F0] transition-colors flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>AI Skin Scan</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EBE6DF] flex items-center gap-6 text-[10px] uppercase tracking-[0.15em] text-stone-500">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" /> 100% Bio-Available</span>
              <span>•</span>
              <span>Pure 24K Colloidal Gold</span>
              <span>•</span>
              <span>Swiss Derm Certified</span>
            </div>
          </div>

          {/* Bottom 3-Column Micro Product Strip */}
          <div className="border-t border-[#EBE6DF] grid grid-cols-1 sm:grid-cols-3 bg-white">
            {heroProducts.map((prod, idx) => (
              <div 
                key={prod.id}
                onClick={() => navigateToProduct(prod.id)}
                className={`p-5 flex flex-col justify-between cursor-pointer group hover:bg-[#F5F5F0]/60 transition-colors ${
                  idx < 2 ? 'sm:border-r border-[#EBE6DF]' : ''
                }`}
              >
                <div className="w-full h-28 bg-[#F5F5F0] rounded-lg flex items-center justify-center mb-3 overflow-hidden relative">
                  <img
                    src={prod.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'}
                    alt={prod.name || 'Product'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 text-[8px] uppercase tracking-widest bg-white/90 text-[#121212] px-2 py-0.5 rounded font-bold">
                    {prod.category.split(' ')[0]}
                  </span>
                </div>

                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block mb-0.5">
                    {prod.subcategory || 'Essence'}
                  </span>
                  <h4 className="text-xs font-semibold text-[#121212] group-hover:text-[#C5A059] transition-colors line-clamp-1 mb-2">
                    {prod.name}
                  </h4>
                  <div className="flex justify-between items-center pt-2 border-t border-stone-100">
                    <span className="text-xs font-serif font-bold text-[#121212]">${prod.retailPrice}.00</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(prod, 1);
                      }}
                      className="text-[10px] uppercase font-bold tracking-wider text-[#121212] hover:text-[#C5A059] underline underline-offset-4"
                    >
                      + Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right AI Beauty Consultant Interactive Panel */}
        <div className="w-full lg:w-[480px] bg-[#F5F5F0] p-6 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#EBE6DF]">
          
          {/* Consultant Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A059]">
                DENON Intelligent AI
              </span>
              <h3 className="text-2xl font-serif-luxury italic text-[#121212]">
                Beauty Consultant
              </h3>
            </div>
            <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-[#EBE6DF] shadow-xs">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-700">Online</span>
            </div>
          </div>

          {/* AI Response Card Container */}
          <div className="flex-1 bg-white p-6 border border-[#EBE6DF] shadow-sm flex flex-col gap-5 rounded-xl mb-6">
            
            {/* Environmental AI Insight Box */}
            <div className="bg-[#FDFCFB] p-4 border-l-2 border-[#C5A059] rounded-r-lg space-y-1">
              <span className="text-[9px] uppercase tracking-widest font-bold text-[#C5A059] block">Environmental Diagnostics</span>
              <p className="text-[13px] leading-relaxed italic text-stone-800">
                "Hello Countess, based on the current weather and UV index, I recommend layering our 24K Gold Cellular Serum under your SPF 50+ Velvet Cream to preserve dermal barrier integrity."
              </p>
            </div>

            {/* Quick Action Diagnostic Tiles */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setActivePage('ai-skin-analysis')}
                className="aspect-square bg-[#F9F8F6] hover:bg-[#F0EEEA] flex flex-col items-center justify-center p-4 border border-[#F0EEEA] rounded-xl transition-all group"
              >
                <div className="w-10 h-10 rounded-full border border-dashed border-[#C5A059] mb-2 flex items-center justify-center group-hover:scale-110 transition-transform bg-white">
                  <Scan className="w-5 h-5 text-[#C5A059]" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-center text-[#121212]">
                  Skin Scan
                </span>
                <span className="text-[9px] text-stone-500 text-center mt-0.5">Upload Portrait</span>
              </button>

              <button
                onClick={() => setActivePage('ai-beauty-consultant')}
                className="aspect-square bg-[#F9F8F6] hover:bg-[#F0EEEA] flex flex-col items-center justify-center p-4 border border-[#F0EEEA] rounded-xl transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-[#121212] mb-2 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-center text-[#121212]">
                  AI Concierge
                </span>
                <span className="text-[9px] text-stone-500 text-center mt-0.5">Chat in Real-Time</span>
              </button>
            </div>

            {/* Routine Recommendation Badge */}
            <div className="p-3 bg-[#F5F5F0]/80 rounded-lg border border-[#EBE6DF] flex items-center justify-between text-xs">
              <span className="text-stone-700 text-[11px] font-medium">✨ Customized DENON Morning & Night Protocol</span>
              <button 
                onClick={() => setActivePage('ai-beauty-consultant')}
                className="text-[10px] font-bold uppercase text-[#C5A059] hover:underline"
              >
                View
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3">
            <button
              onClick={handleWhatsAppClick}
              className="w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2.5 text-[11px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-emerald-100 rounded-xl transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Order Routine on WhatsApp</span>
            </button>

            <button
              onClick={() => setActivePage('shop')}
              className="w-full py-3.5 border border-[#121212] hover:bg-[#121212] hover:text-white text-[#121212] text-[11px] uppercase tracking-[0.2em] font-bold rounded-xl transition-colors"
            >
              Explore Full Catalog
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
