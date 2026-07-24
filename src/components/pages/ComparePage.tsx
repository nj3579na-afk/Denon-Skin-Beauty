import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';
import { ArrowLeftRight, X, ShoppingBag, Star, Sparkles } from 'lucide-react';

export const ComparePage: React.FC = () => {
  const { compareList, products, toggleCompare, addToCart, setActivePage } = useStore();

  const comparedProducts = products.filter(p => compareList.includes(p.id));

  return (
    <div className="py-10 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="border-b border-stone-200 pb-4 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Side-By-Side Comparison</span>
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
              Compare DENON Formulations ({comparedProducts.length})
            </h1>
          </div>
          <button
            onClick={() => setActivePage('shop')}
            className="text-xs font-bold text-[#D4AF37] hover:underline"
          >
            Add More Products →
          </button>
        </div>

        {comparedProducts.length > 0 ? (
          <div className="bg-white rounded-3xl border border-stone-200/80 shadow-sm overflow-x-auto p-6">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200">
                  <th className="p-4 font-bold text-stone-500 uppercase tracking-wider w-44">Product Feature</th>
                  {comparedProducts.map(p => (
                    <th key={p.id} className="p-4 min-w-[240px] text-center align-top relative">
                      <button
                        onClick={() => toggleCompare(p.id)}
                        className="absolute top-2 right-2 text-stone-400 hover:text-rose-600 p-1"
                        title="Remove"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-28 h-28 mx-auto rounded-xl object-cover mb-2 border" />
                      <h4 className="font-serif-luxury font-bold text-stone-900 text-sm">{p.name}</h4>
                      <span className="font-bold text-[#D4AF37] text-sm block mt-1">${p.salePrice || p.retailPrice}</span>
                      <button
                        onClick={() => addToCart(p, 1)}
                        className="mt-3 gold-gradient-bg text-black font-bold px-4 py-1.5 rounded-full text-[10px] uppercase w-full"
                      >
                        Add To Cart
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                <tr>
                  <td className="p-4 font-bold text-stone-900 bg-[#FAF9F6]">Category</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="p-4 text-center">{p.category}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-stone-900 bg-[#FAF9F6]">Customer Rating</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="p-4 text-center font-bold text-amber-500">
                      ⭐ {p.rating} ({p.reviewsCount} reviews)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-stone-900 bg-[#FAF9F6]">Key Ingredients</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="p-4 text-center text-stone-600">
                      {p.ingredients.join(', ')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-stone-900 bg-[#FAF9F6]">Primary Benefits</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="p-4 text-center text-stone-600">
                      <ul className="space-y-1">
                        {p.benefits.map((b, i) => <li key={i}>• {b}</li>)}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-bold text-stone-900 bg-[#FAF9F6]">Skin Types</td>
                  {comparedProducts.map(p => (
                    <td key={p.id} className="p-4 text-center text-stone-600">{p.skinType.join(', ')}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl text-center border border-stone-200 shadow-sm space-y-4">
            <ArrowLeftRight className="w-12 h-12 mx-auto text-stone-300" />
            <h3 className="font-serif-luxury text-2xl font-bold text-stone-800">No Formulations To Compare</h3>
            <p className="text-stone-500 text-xs">Add products to comparison by clicking the compare icon on product cards.</p>
            <button
              onClick={() => setActivePage('shop')}
              className="gold-gradient-bg text-black font-bold px-8 py-3 rounded-full text-xs uppercase tracking-widest"
            >
              Browse Catalog
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
