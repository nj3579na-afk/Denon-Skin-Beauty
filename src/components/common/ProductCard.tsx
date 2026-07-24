import React, { useState } from 'react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { Star, Heart, ArrowLeftRight, ShoppingBag, Eye, MessageCircle, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { 
    priceTier, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    toggleCompare, 
    isInCompare,
    navigateToProduct,
    generateWhatsAppLink,
    whatsAppSettings
  } = useStore();

  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  const isWishlisted = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  // Price calculation
  const getDisplayPrice = () => {
    if (priceTier === 'wholesale') return { current: product.wholesalePrice, original: product.retailPrice, label: 'Wholesale' };
    if (priceTier === 'distributor') return { current: product.distributorPrice, original: product.retailPrice, label: 'Distributor' };
    if (product.isOnSale && product.salePrice) return { current: product.salePrice, original: product.retailPrice, label: 'Sale' };
    return { current: product.retailPrice, original: null, label: 'Retail' };
  };

  const prices = getDisplayPrice();

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    const link = generateWhatsAppLink(product, 1);
    window.open(link, '_blank');
  };

  return (
    <div 
      onClick={() => navigateToProduct(product.id)}
      className="group bg-white rounded-2xl border border-stone-200/80 hover:border-[#D4AF37]/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between relative"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/5] bg-[#FDFBF7] overflow-hidden">
        <img
          src={product.images?.[currentImgIdx] || product.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'}
          alt={product.name || 'Product'}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />

        {/* Hover Multi-Image Dots */}
        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-20">
            {product.images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImgIdx(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all ${currentImgIdx === idx ? 'bg-[#D4AF37] w-4' : 'bg-white/80'}`}
              />
            ))}
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestSeller && (
            <span className="gold-gradient-bg text-black font-extrabold text-[10px] tracking-wider px-2.5 py-0.5 rounded-full uppercase shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-black" /> Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-black text-[#E5C158] font-extrabold text-[10px] tracking-wider px-2.5 py-0.5 rounded-full uppercase shadow-md">
              New Arrival
            </span>
          )}
          {product.isOnSale && priceTier === 'retail' && (
            <span className="bg-rose-700 text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
              SALE
            </span>
          )}
          {priceTier !== 'retail' && (
            <span className="bg-stone-900 text-[#D4AF37] font-bold text-[10px] px-2 py-0.5 rounded-full border border-[#D4AF37]/40 uppercase">
              {prices.label} Tier
            </span>
          )}
        </div>

        {/* Quick Action Overlay Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isWishlisted ? 'bg-rose-600 text-white' : 'bg-white/90 text-stone-700 hover:bg-[#D4AF37] hover:text-black shadow'
            }`}
            title="Add to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              isCompared ? 'bg-[#D4AF37] text-black font-bold' : 'bg-white/90 text-stone-700 hover:bg-[#D4AF37] hover:text-black shadow'
            }`}
            title="Compare Product"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>

          {onQuickView && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="w-8 h-8 rounded-full bg-white/90 text-stone-700 hover:bg-[#D4AF37] hover:text-black shadow flex items-center justify-center transition-all"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Details Container */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 bg-white">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="uppercase tracking-widest text-[10px] text-[#D4AF37] font-semibold">{product.category}</span>
            <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-stone-400 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 className="font-serif-luxury text-lg font-bold text-[#1A1A1A] group-hover:text-[#D4AF37] transition-colors line-clamp-1 leading-snug">
            {product.name}
          </h3>

          <p className="text-stone-500 text-xs line-clamp-2 leading-relaxed">
            {product.tagLine}
          </p>
        </div>

        {/* Pricing & Stock */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-base sm:text-lg text-[#1A1A1A]">
                ${prices.current}
              </span>
              {prices.original && (
                <span className="text-xs text-stone-400 line-through">
                  ${prices.original}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-600 font-medium">In Stock ({product.stock} units)</span>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-mono text-stone-400 block">{product.sku}</span>
          </div>
        </div>

        {/* Action Buttons: Add to Cart & WhatsApp Order */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 1);
            }}
            className="w-full bg-[#1A1A1A] hover:bg-black text-[#E5C158] font-semibold py-2 px-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add to Cart</span>
            <span className="sm:hidden">Cart</span>
          </button>

          {whatsAppSettings.showProductButton && (
            <button
              onClick={handleWhatsAppOrder}
              className="w-full bg-[#25D366] hover:bg-[#1ebd53] text-white font-semibold py-2 px-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              title="Order on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span className="truncate">WhatsApp</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
