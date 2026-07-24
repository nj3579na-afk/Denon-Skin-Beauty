import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Product } from '../../types';
import { Sparkles, ArrowRight, ShieldCheck, Star, Clock, CheckCircle, Instagram, Quote, Flame } from 'lucide-react';

interface FeaturedSectionsProps {
  onQuickView: (product: Product) => void;
}

export const FeaturedSections: React.FC<FeaturedSectionsProps> = ({ onQuickView }) => {
  const { products, reviews, setActivePage, setSelectedCategory, navigateToProduct } = useStore();

  // Countdown timer state for Limited-Time Flash Sale
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter(p => p.isNewArrival || p.createdAt.startsWith('2026-03')).slice(0, 4);
  const saleProducts = products.filter(p => p.isOnSale).slice(0, 3);

  const categoriesList = [
    { name: "Serums & Elixirs", count: "8 Formulas", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800" },
    { name: "Moisturizers", count: "6 Creams", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800" },
    { name: "Face Oils & Treatments", count: "5 Elixirs", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=800" },
    { name: "Cleansers", count: "4 Formulas", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800" },
    { name: "Eye Care", count: "3 Serums", image: "https://images.unsplash.com/photo-1512290900676-26c2a4d0b5ae?auto=format&fit=crop&q=80&w=800" },
    { name: "Masks & Treatments", count: "6 Sets", image: "https://images.unsplash.com/photo-1567928269937-25e22709a34d?auto=format&fit=crop&q=80&w=800" },
  ];

  const beforeAfterResults = [
    {
      title: "DENON 24K Gold Cellular Elixir - 14 Days",
      concern: "Deep Expression Lines & Dullness",
      metric: "98% Increased Radiance",
      quote: "My skin tone cleared up and fine lines around my mouth softened visibly in 2 weeks.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
      user: "Lady Alexandra, Geneva"
    },
    {
      title: "DENON Overnight Diamond Recovery Oil - 21 Days",
      concern: "Compromised Dermal Barrier & Texture",
      metric: "+140% Dermal Moisture Retention",
      quote: "After trying every luxury brand, DENON is the only formula that healed my winter cheek redness.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
      user: "Sophie M., Paris"
    }
  ];

  const instagramGallery = [
    { image: "https://images.unsplash.com/photo-1512290900676-26c2a4d0b5ae?auto=format&fit=crop&q=80&w=600", tag: "@denonskinbeauty" },
    { image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600", tag: "#DENON24KGold" },
    { image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=600", tag: "#SwissCellular" },
    { image: "https://images.unsplash.com/photo-1608248597369-2f22b7d9ef56?auto=format&fit=crop&q=80&w=600", tag: "#DiamondElixir" }
  ];

  return (
    <div className="space-y-20 py-16 bg-[#FDFCFB]">
      
      {/* 1. Category Collections Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-[#EBE6DF]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Curated Collections</span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury text-[#121212] mt-1">Explore By Dermal Need</h2>
          </div>
          <button 
            onClick={() => setActivePage('categories')}
            className="mt-4 md:mt-0 text-xs uppercase tracking-widest font-bold text-[#121212] hover:text-[#C5A059] flex items-center gap-1"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoriesList.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => {
                setSelectedCategory(cat.name);
                setActivePage('categories');
              }}
              className="group cursor-pointer bg-white border border-[#EBE6DF] rounded-xl p-3 text-center hover:border-[#C5A059] transition-all hover:shadow-lg"
            >
              <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-[#F5F5F0]">
                <img src={cat.image || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt={cat.name || ''} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-xs font-bold text-[#121212] group-hover:text-[#C5A059] transition-colors truncate">{cat.name}</h3>
              <p className="text-[10px] text-stone-500 mt-0.5">{cat.count}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Best Sellers Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#EBE6DF]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Iconic Formulations</span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury text-[#121212]">DENON Best Sellers</h2>
          </div>
          <button 
            onClick={() => setActivePage('best-sellers')}
            className="text-xs uppercase tracking-widest font-bold text-[#121212] hover:text-[#C5A059] underline underline-offset-4"
          >
            See All Bestsellers
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </section>

      {/* 3. Limited-Time Flash Sale Banner */}
      <section className="bg-[#121212] text-white py-14 px-4 relative overflow-hidden border-y border-[#C5A059]/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#C5A059]/20 border border-[#C5A059] px-3 py-1 rounded-full text-[#E5C158] text-[10px] uppercase tracking-widest font-bold">
              <Flame className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
              <span>Limited-Time VIP Privilege</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif-luxury text-white">
              Swiss Gold Cellular Event
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed">
              Enjoy up to 25% privilege savings on selected DENON 24K bio-gold sets and complimentary express global courier delivery.
            </p>

            {/* Countdown timer */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-stone-400 font-mono uppercase tracking-widest">Offers Expire In:</span>
              <div className="flex items-center gap-2 text-stone-900 font-mono font-bold text-sm">
                <div className="bg-[#C5A059] px-2.5 py-1 rounded">{String(timeLeft.hours).padStart(2, '0')}h</div>
                <span className="text-white">:</span>
                <div className="bg-[#C5A059] px-2.5 py-1 rounded">{String(timeLeft.minutes).padStart(2, '0')}m</div>
                <span className="text-white">:</span>
                <div className="bg-[#C5A059] px-2.5 py-1 rounded">{String(timeLeft.seconds).padStart(2, '0')}s</div>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={() => setActivePage('offers')}
                className="gold-gradient-bg text-black font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
              >
                Claim Privilege Offer
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {saleProducts.map(p => (
              <div key={p.id} className="bg-white text-[#121212] p-4 rounded-xl border border-[#EBE6DF] space-y-2 flex flex-col justify-between">
                <div className="aspect-square bg-[#F5F5F0] rounded-lg overflow-hidden">
                  <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt={p.name || ''} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-[9px] bg-rose-700 text-white font-bold px-1.5 py-0.5 rounded">SAVE ${p.retailPrice - (p.salePrice || 0)}</span>
                  <h4 className="text-xs font-bold text-[#121212] truncate mt-1">{p.name}</h4>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-bold text-sm">${p.salePrice}</span>
                    <span className="text-xs text-stone-400 line-through">${p.retailPrice}</span>
                  </div>
                </div>
                <button
                  onClick={() => navigateToProduct(p.id)}
                  className="w-full bg-[#121212] hover:bg-[#C5A059] hover:text-black text-white text-[10px] uppercase font-bold py-2 rounded transition-colors"
                >
                  View Offer
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. New Arrivals Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#EBE6DF]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Latest Innovation</span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury text-[#121212]">New Arrivals</h2>
          </div>
          <button 
            onClick={() => setActivePage('new-arrivals')}
            className="text-xs uppercase tracking-widest font-bold text-[#121212] hover:text-[#C5A059] underline underline-offset-4"
          >
            Explore New Releases
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
          ))}
        </div>
      </section>

      {/* 5. Clinical Before & After Results */}
      <section className="bg-[#F5F5F0] py-16 px-4 border-y border-[#EBE6DF]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Dermatological Proof</span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury text-[#121212]">Clinical Before & After Results</h2>
            <p className="text-xs text-stone-600 font-light">Tested by independent dermatological labs in Geneva across 120 subjects.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {beforeAfterResults.map((res, idx) => (
              <div key={idx} className="bg-white border border-[#EBE6DF] rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row gap-6 items-center">
                <div className="w-full sm:w-48 aspect-square rounded-xl overflow-hidden shrink-0 border border-stone-200">
                  <img src={res.image || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt={res.title || ''} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-3 flex-1">
                  <span className="bg-[#C5A059]/15 text-[#C5A059] text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-full">
                    {res.metric}
                  </span>
                  <h3 className="font-serif-luxury text-xl font-bold text-[#121212]">{res.title}</h3>
                  <p className="text-xs text-stone-600 italic">"{res.quote}"</p>
                  <p className="text-[11px] font-semibold text-stone-900">— {res.user}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Verified Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-1">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Voices of Excellence</span>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury text-[#121212]">Customer Reviews</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map(rev => (
            <div key={rev.id} className="bg-white border border-[#EBE6DF] p-6 rounded-2xl shadow-xs space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-700 italic leading-relaxed">"{rev.comment}"</p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#121212]">{rev.customerName}</p>
                  <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Verified Buyer
                  </span>
                </div>
                <span className="text-[10px] text-stone-400">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Instagram Gallery */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">#DENONSKINBEAUTY</span>
            <h2 className="text-2xl font-serif-luxury text-[#121212]">Instagram Luxury Gallery</h2>
          </div>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-xs text-[#C5A059] font-bold uppercase tracking-wider hover:underline flex items-center gap-1">
            <Instagram className="w-4 h-4" /> Follow @denonskinbeauty
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {instagramGallery.map((item, idx) => (
            <div key={idx} className="group relative aspect-square rounded-xl overflow-hidden bg-black/10 border border-[#EBE6DF]">
              <img src={item.image || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="DENON Instagram" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold tracking-wider">
                {item.tag}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
