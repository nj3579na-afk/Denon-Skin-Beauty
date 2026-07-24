import React from 'react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../common/ProductCard';
import { Heart, ArrowLeftRight, Trash2, ShoppingBag } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, products, setActivePage } = useStore();
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-1 border-b border-[#EBE6DF] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Saved Favorites</span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#121212]">Your DENON Wishlist ({wishlistedProducts.length})</h1>
        </div>

        {wishlistedProducts.length === 0 ? (
          <div className="bg-white border border-[#EBE6DF] rounded-2xl p-12 text-center space-y-3 max-w-md mx-auto">
            <Heart className="w-12 h-12 text-[#C5A059] mx-auto opacity-50" />
            <p className="text-xs text-stone-500">You haven't saved any formulas to your wishlist yet.</p>
            <button
              onClick={() => setActivePage('shop')}
              className="px-6 py-3 bg-[#121212] text-white rounded-xl text-xs uppercase font-bold tracking-widest"
            >
              Browse Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const ComparePage: React.FC = () => {
  const { compareList, products, toggleCompare, addToCart, setActivePage } = useStore();
  const comparedProducts = products.filter(p => compareList.includes(p.id));

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-1 border-b border-[#EBE6DF] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Dermatological Matrix Comparison</span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#121212]">Compare Formulations ({comparedProducts.length})</h1>
        </div>

        {comparedProducts.length === 0 ? (
          <div className="bg-white border border-[#EBE6DF] rounded-2xl p-12 text-center space-y-3 max-w-md mx-auto">
            <ArrowLeftRight className="w-12 h-12 text-[#C5A059] mx-auto opacity-50" />
            <p className="text-xs text-stone-500">Select up to 4 products from the catalog to compare side-by-side.</p>
            <button onClick={() => setActivePage('shop')} className="px-6 py-3 bg-[#121212] text-white rounded-xl text-xs uppercase font-bold tracking-widest">
              Go To Shop
            </button>
          </div>
        ) : (
          <div className="bg-white border border-[#EBE6DF] rounded-2xl p-6 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#EBE6DF]">
                  <th className="p-3 uppercase tracking-widest text-[#C5A059] font-bold w-48">Metric</th>
                  {comparedProducts.map(p => (
                    <th key={p.id} className="p-3 min-w-[220px]">
                      <div className="space-y-2">
                        <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-20 h-20 rounded-xl object-cover bg-stone-100" />
                        <h4 className="font-bold text-[#121212]">{p.name}</h4>
                        <span className="font-serif font-bold text-sm text-[#C5A059]">${p.retailPrice}.00</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                <tr>
                  <td className="p-3 font-bold uppercase text-stone-500 text-[10px]">Category</td>
                  {comparedProducts.map(p => <td key={p.id} className="p-3">{p.category}</td>)}
                </tr>
                <tr>
                  <td className="p-3 font-bold uppercase text-stone-500 text-[10px]">Key Ingredients</td>
                  {comparedProducts.map(p => <td key={p.id} className="p-3">{p.ingredients.slice(0, 3).join(', ')}</td>)}
                </tr>
                <tr>
                  <td className="p-3 font-bold uppercase text-stone-500 text-[10px]">Skin Compatibility</td>
                  {comparedProducts.map(p => <td key={p.id} className="p-3">{p.skinType.join(', ')}</td>)}
                </tr>
                <tr>
                  <td className="p-3 font-bold uppercase text-stone-500 text-[10px]">Rating</td>
                  {comparedProducts.map(p => <td key={p.id} className="p-3 font-bold text-amber-500">★ {p.rating}</td>)}
                </tr>
                <tr>
                  <td className="p-3 font-bold uppercase text-stone-500 text-[10px]">Actions</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="p-3 space-y-2">
                      <button onClick={() => addToCart(p, 1)} className="w-full bg-[#121212] text-white py-1.5 rounded text-[10px] uppercase font-bold">Add to Cart</button>
                      <button onClick={() => toggleCompare(p.id)} className="w-full text-rose-600 text-[10px] font-bold">Remove</button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
