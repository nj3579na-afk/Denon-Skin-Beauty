import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Heart, Sparkles } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, products, setActivePage } = useStore();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="py-10 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="border-b border-stone-200 pb-4 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Saved Formulations</span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
              Your Personal Wishlist ({wishlistedProducts.length})
            </h1>
          </div>
          <button
            onClick={() => setActivePage('shop')}
            className="text-xs font-bold text-[#D4AF37] hover:underline"
          >
            Explore Full Catalog →
          </button>
        </div>

        {wishlistedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl text-center border border-stone-200 shadow-sm space-y-4">
            <Heart className="w-12 h-12 mx-auto text-stone-300" />
            <h3 className="font-serif-luxury text-2xl font-bold text-stone-800">Your Wishlist Is Empty</h3>
            <p className="text-stone-500 text-xs">Save products by clicking the heart icon on any formulation card.</p>
            <button
              onClick={() => setActivePage('shop')}
              className="gold-gradient-bg text-black font-bold px-8 py-3 rounded-full text-xs uppercase tracking-widest"
            >
              Browse Products Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
