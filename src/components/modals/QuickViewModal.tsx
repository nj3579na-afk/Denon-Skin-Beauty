import React, { useState } from 'react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { X, Star, ShoppingBag, MessageCircle, Heart, Check, ShieldCheck } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart, generateWhatsAppLink, toggleWishlist, isInWishlist, navigateToProduct } = useStore();
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isWishlisted = isInWishlist(product.id);

  const handleWhatsAppOrder = () => {
    const link = generateWhatsAppLink(product, quantity);
    window.open(link, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#FAF9F6] border border-[#D4AF37]/40 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 text-stone-700 hover:bg-black hover:text-white transition-all flex items-center justify-center shadow"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
          {/* Images Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-xl overflow-hidden border border-stone-200 relative">
              <img
                src={product.images[selectedImg] || product.images[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'}
                alt={product.name || 'Product'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImg(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImg === idx ? 'border-[#D4AF37]' : 'border-stone-200 opacity-70'
                    }`}
                  >
                    <img src={img || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">{product.category}</span>
                <span className="text-xs font-mono text-stone-400">SKU: {product.sku}</span>
              </div>

              <h2 className="font-serif-luxury text-2xl font-bold text-stone-900 leading-tight">
                {product.name}
              </h2>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.rating}</span>
                </div>
                <span className="text-stone-300">|</span>
                <span className="text-xs text-stone-500">{product.reviewsCount} Verified Customer Reviews</span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#1A1A1A]">
                  ${product.salePrice && product.isOnSale ? product.salePrice : product.retailPrice}
                </span>
                {product.isOnSale && product.salePrice && (
                  <span className="text-sm text-stone-400 line-through">${product.retailPrice}</span>
                )}
              </div>

              <p className="text-xs text-stone-600 leading-relaxed">
                {product.description}
              </p>

              {/* Key Ingredients Pill list */}
              <div className="space-y-1.5 pt-2">
                <span className="text-xs font-semibold text-stone-800">Key Formulation Actives:</span>
                <div className="flex flex-wrap gap-1.5">
                  {product.ingredients.slice(0, 4).map((ing, i) => (
                    <span key={i} className="text-[11px] bg-white border border-stone-200 text-stone-700 px-2.5 py-0.5 rounded-full">
                      ✨ {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-stone-200">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-stone-300 rounded-xl bg-white overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-stone-600 hover:bg-stone-100 text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-xs font-bold text-stone-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-stone-600 hover:bg-stone-100 text-sm font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-[#1A1A1A] hover:bg-black text-[#E5C158] font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors shadow"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Shopping Cart</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-xl border transition-all ${
                    isWishlisted ? 'bg-rose-600 text-white border-rose-600' : 'bg-white border-stone-300 text-stone-700 hover:border-[#D4AF37]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                </button>
              </div>

              {/* WhatsApp Order Button */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-[#25D366] hover:bg-[#1ebd53] text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Instant Order via WhatsApp Hotline</span>
              </button>

              <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> Authentic Swiss Formulation
                </span>
                <button 
                  onClick={() => {
                    onClose();
                    navigateToProduct(product.id);
                  }}
                  className="text-[#D4AF37] hover:underline font-bold"
                >
                  View Full Product Details →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
