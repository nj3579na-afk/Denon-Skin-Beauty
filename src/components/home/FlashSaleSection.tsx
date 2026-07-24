import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Sparkles, Clock, Flame } from 'lucide-react';

export const FlashSaleSection: React.FC = () => {
  const { products, setActivePage } = useStore();

  // Timer state for flash sale (e.g., 18 hours 42 mins 10 secs countdown)
  const [timeLeft, setTimeLeft] = useState({ hours: 18, minutes: 42, seconds: 10 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const saleProducts = products.filter(p => p.isOnSale || p.isBestSeller).slice(0, 4);

  return (
    <section className="py-16 bg-[#1A1A1A] text-white border-y border-[#D4AF37]/30 relative">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Top Header + Timer */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-800 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-rose-950/80 border border-rose-800 px-3 py-1 rounded-full text-rose-400 text-xs font-bold uppercase tracking-widest">
              <Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              <span>LIMITED TIME EXCLUSIVE OFFERS</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white">
              VIP Flash Sale & Complimentary Gifts
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm">
              Enjoy up to 25% savings on select 24K bio-gold formulations before midnight.
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="flex items-center gap-3 bg-stone-900 border border-[#D4AF37]/40 p-3 rounded-2xl shrink-0">
            <Clock className="w-5 h-5 text-[#D4AF37] animate-spin" />
            <span className="text-xs text-stone-400 font-medium">Ends in:</span>
            <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-[#E5C158]">
              <span className="bg-black px-2.5 py-1 rounded border border-stone-800">{String(timeLeft.hours).padStart(2, '0')}h</span>
              <span>:</span>
              <span className="bg-black px-2.5 py-1 rounded border border-stone-800">{String(timeLeft.minutes).padStart(2, '0')}m</span>
              <span>:</span>
              <span className="bg-black px-2.5 py-1 rounded border border-stone-800">{String(timeLeft.seconds).padStart(2, '0')}s</span>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {saleProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Banner callout */}
        <div className="text-center pt-4">
          <button
            onClick={() => setActivePage('offers')}
            className="gold-gradient-bg text-black font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-widest hover:opacity-90 transition-opacity shadow-lg"
          >
            Explore All Special Offers & Gift Sets
          </button>
        </div>
      </div>
    </section>
  );
};
