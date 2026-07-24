import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Product, Review } from '../../types';
import { ProductCard } from '../common/ProductCard';
import { Star, Heart, ArrowLeftRight, ShoppingBag, MessageCircle, Sparkles, Check, ShieldCheck, Play, ThumbsUp, Plus, ChevronRight, Video, Image as ImageIcon } from 'lucide-react';

interface ProductDetailPageProps {
  productId: string;
  onQuickView: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, onQuickView }) => {
  const { 
    products, 
    reviews, 
    addReview, 
    voteReviewHelpful, 
    priceTier, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    toggleCompare, 
    isInCompare, 
    generateWhatsAppLink,
    setActivePage,
    navigateToProduct
  } = useStore();

  const product = products.find(p => p.id === productId) || products[0];

  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'usage' | 'reviews' | 'qa'>('benefits');

  // Review modal state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewImg, setReviewImg] = useState('');

  // Q&A state
  const [qaList, setQaList] = useState([
    { question: "Is this formula suitable for post-chemical peel sensitive skin?", answer: "Yes, DENON 24K Gold Cellular Serum is formulated with soothing Swiss Centella and bio-peptides specifically to accelerate epidermal barrier recovery." },
    { question: "Can I use this under daily sunscreen?", answer: "Absolutley. Allow 60 seconds for absorption before applying your SPF 50+ day moisturizer." }
  ]);
  const [newQuestion, setNewQuestion] = useState('');

  if (!product) return null;

  const productReviews = reviews.filter(r => r.productId === product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  // Frequently Bought Together product
  const fbtProduct = products.find(p => p.id !== product.id) || products[1];

  const handleWhatsAppOrder = () => {
    const link = generateWhatsAppLink(product, quantity);
    window.open(link, '_blank');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setActivePage('checkout');
  };

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    addReview({
      id: Date.now().toString(),
      productId: product.id,
      productName: product.name,
      customerName: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      images: reviewImg ? [reviewImg] : [],
      isVerified: true,
      helpfulVotes: 0,
      status: 'approved',
      date: new Date().toISOString().split('T')[0]
    });

    setShowReviewModal(false);
    setReviewName('');
    setReviewComment('');
    setReviewImg('');
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (newQuestion.trim()) {
      setQaList([...qaList, { question: newQuestion, answer: "Thank you for asking! Our DENON Dermal Concierge will publish an answer shortly." }]);
      setNewQuestion('');
    }
  };

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-stone-500 uppercase tracking-widest">
          <button onClick={() => setActivePage('home')} className="hover:text-[#C5A059]">Home</button>
          <ChevronRight className="w-3 h-3 text-stone-400" />
          <button onClick={() => setActivePage('shop')} className="hover:text-[#C5A059]">{product.category}</button>
          <ChevronRight className="w-3 h-3 text-stone-400" />
          <span className="text-[#121212] font-bold truncate">{product.name}</span>
        </div>

        {/* Top Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Image & Video Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div 
              className="aspect-square bg-[#F5F5F0] border border-[#EBE6DF] rounded-2xl overflow-hidden relative group cursor-zoom-in"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={product.images[selectedImgIdx] || product.images[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'}
                alt={product.name || 'Product'}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-500 ${isZoomed ? 'scale-150' : 'group-hover:scale-105'}`}
              />

              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                <span className="bg-[#121212] text-[#C5A059] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-[#C5A059]">
                  ✨ Swiss Formulation
                </span>
                {product.isOnSale && (
                  <span className="bg-rose-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    SAVE ${product.retailPrice - (product.salePrice || 0)}
                  </span>
                )}
              </div>

              <span className="absolute bottom-4 right-4 bg-white/80 backdrop-blur text-[10px] font-bold px-2.5 py-1 rounded-full text-stone-700">
                {isZoomed ? 'Click to Reset Zoom' : 'Click to Zoom High-Res'}
              </span>
            </div>

            {/* Thumbnail Row */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImgIdx(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImgIdx === idx ? 'border-[#C5A059] scale-105' : 'border-[#EBE6DF] opacity-70'
                  }`}
                >
                  <img src={img || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}

              {product.videoUrl && (
                <a
                  href={product.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-20 h-20 rounded-xl border-2 border-[#C5A059] bg-[#121212] text-white flex flex-col items-center justify-center gap-1 shrink-0 text-[9px] uppercase font-bold"
                >
                  <Play className="w-5 h-5 text-[#C5A059] fill-[#C5A059]" />
                  <span>Watch Video</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Product Core Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A059]">{product.category}</span>
                <span className="text-xs font-mono text-stone-400">SKU: {product.sku}</span>
              </div>

              <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#121212] leading-tight">
                {product.name}
              </h1>

              <p className="text-xs text-stone-500 italic font-serif">
                "{product.tagLine}"
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-xs text-stone-900">{product.rating}</span>
                </div>
                <span className="text-stone-300">|</span>
                <button onClick={() => setActiveTab('reviews')} className="text-xs text-[#C5A059] hover:underline font-bold">
                  {productReviews.length} Verified Customer Reviews
                </button>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-4 bg-[#F5F5F0] border border-[#EBE6DF] rounded-xl flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-serif font-bold text-[#121212]">
                    ${product.isOnSale && product.salePrice ? product.salePrice : product.retailPrice}.00
                  </span>
                  {product.isOnSale && product.salePrice && (
                    <span className="text-sm text-stone-400 line-through">${product.retailPrice}.00</span>
                  )}
                </div>
                <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block mt-1">
                  ✓ In Stock ({product.stock} units) • Ready For Express Dispatch
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-stone-500 uppercase tracking-widest block font-bold">Price Tier:</span>
                <span className="text-xs font-bold text-[#121212] uppercase bg-white px-2 py-0.5 rounded border border-stone-200">
                  {priceTier}
                </span>
              </div>
            </div>

            {/* Short Description & Skin Type */}
            <p className="text-xs text-stone-600 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-1.5 text-xs">
              <span className="font-bold text-[#121212] uppercase tracking-wider text-[10px]">Suitable Skin Types:</span>
              <div className="flex flex-wrap gap-1.5">
                {product.skinType.map((st, i) => (
                  <span key={i} className="bg-white border border-[#EBE6DF] text-stone-700 px-2.5 py-0.5 rounded-full text-[11px]">
                    {st}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Recommendation Badge */}
            <div className="p-3.5 bg-[#C5A059]/10 border border-[#C5A059] rounded-xl flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#C5A059] shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-[#121212] block">AI Match Score: 98% Compatibility</span>
                <span className="text-stone-600 text-[11px]">Ideal for climate barriers and expression line softening.</span>
              </div>
            </div>

            {/* Quantity & CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#EBE6DF] bg-white rounded-xl overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 text-stone-600 hover:bg-stone-100 text-xs font-bold">-</button>
                  <span className="px-4 py-2 text-xs font-bold text-[#121212]">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 text-stone-600 hover:bg-stone-100 text-xs font-bold">+</button>
                </div>

                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-[#121212] hover:bg-[#C5A059] hover:text-black text-white text-xs uppercase tracking-widest font-bold py-3.5 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleBuyNow}
                  className="w-full bg-[#C5A059] hover:bg-[#A88238] text-black text-xs uppercase tracking-widest font-bold py-3 px-4 rounded-xl transition-colors shadow"
                >
                  Buy Now (Checkout)
                </button>

                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs uppercase tracking-widest font-bold py-3 px-4 rounded-xl transition-colors shadow flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div className="pt-4 border-t border-[#EBE6DF] grid grid-cols-3 gap-2 text-[10px] text-stone-500 uppercase tracking-widest text-center">
              <div className="p-2 bg-white rounded border border-stone-100">🔒 256-Bit SSL</div>
              <div className="p-2 bg-white rounded border border-stone-100">⚡ Global Express</div>
              <div className="p-2 bg-white rounded border border-stone-100">🛡️ 100% Swiss Guarantee</div>
            </div>

          </div>
        </div>

        {/* Frequently Bought Together Box */}
        <div className="bg-[#F5F5F0] border border-[#EBE6DF] rounded-2xl p-6 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Bespoke Synergy Pair</span>
          <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Frequently Bought Together</h3>

          <div className="flex flex-col sm:flex-row items-center gap-6 bg-white p-5 rounded-xl border border-stone-200">
            <div className="flex items-center gap-3">
              <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-16 h-16 rounded-lg object-cover bg-stone-100" />
              <div>
                <h4 className="text-xs font-bold text-[#121212]">{product.name}</h4>
                <span className="text-xs font-serif font-bold text-[#C5A059]">${product.retailPrice}.00</span>
              </div>
            </div>

            <Plus className="w-5 h-5 text-[#C5A059]" />

            <div className="flex items-center gap-3">
              <img src={fbtProduct.images?.[0] || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-16 h-16 rounded-lg object-cover bg-stone-100" />
              <div>
                <h4 className="text-xs font-bold text-[#121212]">{fbtProduct.name}</h4>
                <span className="text-xs font-serif font-bold text-[#C5A059]">${fbtProduct.retailPrice}.00</span>
              </div>
            </div>

            <div className="sm:ml-auto text-right space-y-2">
              <div className="text-xs font-bold text-[#121212]">
                Total: <span className="text-lg font-serif text-[#C5A059]">${product.retailPrice + fbtProduct.retailPrice}.00</span>
              </div>
              <button
                onClick={() => {
                  addToCart(product, 1);
                  addToCart(fbtProduct, 1);
                }}
                className="bg-[#121212] text-white hover:bg-[#C5A059] hover:text-black text-[10px] uppercase tracking-widest font-bold py-2 px-4 rounded-lg transition-colors"
              >
                Add Both To Cart
              </button>
            </div>
          </div>
        </div>

        {/* Tabbed Deep Info: Benefits, Ingredients, Usage, Reviews, Q&A */}
        <div className="space-y-6">
          <div className="flex border-b border-[#EBE6DF] overflow-x-auto gap-8 text-xs uppercase tracking-widest font-bold">
            <button
              onClick={() => setActiveTab('benefits')}
              className={`pb-3 transition-all ${activeTab === 'benefits' ? 'border-b-2 border-[#C5A059] text-[#121212]' : 'text-stone-400 hover:text-stone-800'}`}
            >
              Benefits & Results
            </button>
            <button
              onClick={() => setActiveTab('ingredients')}
              className={`pb-3 transition-all ${activeTab === 'ingredients' ? 'border-b-2 border-[#C5A059] text-[#121212]' : 'text-stone-400 hover:text-stone-800'}`}
            >
              Full Ingredients
            </button>
            <button
              onClick={() => setActiveTab('usage')}
              className={`pb-3 transition-all ${activeTab === 'usage' ? 'border-b-2 border-[#C5A059] text-[#121212]' : 'text-stone-400 hover:text-stone-800'}`}
            >
              How to Apply
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 transition-all ${activeTab === 'reviews' ? 'border-b-2 border-[#C5A059] text-[#121212]' : 'text-stone-400 hover:text-stone-800'}`}
            >
              Reviews ({productReviews.length})
            </button>
            <button
              onClick={() => setActiveTab('qa')}
              className={`pb-3 transition-all ${activeTab === 'qa' ? 'border-b-2 border-[#C5A059] text-[#121212]' : 'text-stone-400 hover:text-stone-800'}`}
            >
              Q&A
            </button>
          </div>

          {/* Benefits Content */}
          {activeTab === 'benefits' && (
            <div className="bg-white border border-[#EBE6DF] p-6 sm:p-8 rounded-2xl space-y-4">
              <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Swiss Cellular Dermal Benefits</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 bg-[#F9F8F6] rounded-xl border border-[#EBE6DF] text-xs text-stone-800">
                    <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Ingredients Content */}
          {activeTab === 'ingredients' && (
            <div className="bg-white border border-[#EBE6DF] p-6 sm:p-8 rounded-2xl space-y-4">
              <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Pure Active Ingredients Matrix</h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing, i) => (
                  <span key={i} className="bg-[#F5F5F0] border border-stone-200 text-stone-800 px-3 py-1.5 rounded-full text-xs font-medium">
                    ✨ {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Usage Content */}
          {activeTab === 'usage' && (
            <div className="bg-white border border-[#EBE6DF] p-6 sm:p-8 rounded-2xl space-y-3">
              <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Ritual Usage Instructions</h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic bg-[#F9F8F6] p-4 rounded-xl border border-[#EBE6DF]">
                "{product.usageInstructions}"
              </p>
            </div>
          )}

          {/* Customer Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="bg-white border border-[#EBE6DF] p-6 sm:p-8 rounded-2xl space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Verified Customer Reviews</h3>
                  <p className="text-xs text-stone-500">Read what international VIP customers say about {product.name}</p>
                </div>

                <button
                  onClick={() => setShowReviewModal(true)}
                  className="bg-[#121212] hover:bg-[#C5A059] hover:text-black text-white text-xs uppercase font-bold tracking-widest px-6 py-3 rounded-xl transition-colors"
                >
                  Write A Review
                </button>
              </div>

              <div className="space-y-4">
                {productReviews.length === 0 ? (
                  <p className="text-xs text-stone-500 italic py-6 text-center">Be the first VIP customer to write a review for this formula.</p>
                ) : (
                  productReviews.map(rev => (
                    <div key={rev.id} className="p-5 bg-[#F9F8F6] rounded-xl border border-stone-200 space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 text-amber-400">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <span className="text-xs font-bold text-[#121212]">{rev.customerName}</span>
                          {rev.isVerified && (
                            <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">Verified Buyer</span>
                          )}
                        </div>
                        <span className="text-[10px] text-stone-400">{rev.date}</span>
                      </div>

                      <p className="text-xs text-stone-800 leading-relaxed">"{rev.comment}"</p>

                      {rev.images && rev.images.length > 0 && (
                        <div className="flex gap-2 pt-2">
                          {rev.images.filter(Boolean).map((img, i) => (
                            <img key={i} src={img || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-16 h-16 rounded-lg object-cover border border-stone-300" />
                          ))}
                        </div>
                      )}

                      <div className="pt-2 flex items-center justify-between text-[11px] text-stone-500">
                        <button
                          onClick={() => voteReviewHelpful(rev.id)}
                          className="flex items-center gap-1 hover:text-[#C5A059] font-medium"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>Helpful ({rev.helpfulVotes})</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Q&A Tab */}
          {activeTab === 'qa' && (
            <div className="bg-white border border-[#EBE6DF] p-6 sm:p-8 rounded-2xl space-y-6">
              <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Questions & Answers</h3>

              <form onSubmit={handleAddQuestion} className="flex gap-2">
                <input
                  type="text"
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Ask a question about this product..."
                  className="flex-1 bg-[#F9F8F6] border border-[#EBE6DF] rounded-xl px-4 py-3 text-xs text-stone-900 outline-none focus:border-[#C5A059]"
                />
                <button
                  type="submit"
                  className="bg-[#121212] hover:bg-[#C5A059] hover:text-black text-white text-xs uppercase font-bold tracking-widest px-6 py-3 rounded-xl transition-colors shrink-0"
                >
                  Submit Question
                </button>
              </form>

              <div className="space-y-4 pt-2">
                {qaList.map((q, idx) => (
                  <div key={idx} className="p-4 bg-[#F9F8F6] rounded-xl border border-stone-200 space-y-2 text-xs">
                    <p className="font-bold text-[#121212]">Q: {q.question}</p>
                    <p className="text-stone-600 pl-4 border-l-2 border-[#C5A059]">A: {q.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Write Review Modal */}
        {showReviewModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-[#EBE6DF] w-full max-w-md rounded-2xl p-6 space-y-4 shadow-2xl">
              <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Write Verified Review</h3>

              <form onSubmit={handleAddReviewSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full bg-[#F9F8F6] border border-stone-300 rounded-xl px-3 py-2 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className={`p-2 rounded-lg border ${reviewRating >= star ? 'bg-amber-100 border-amber-400 text-amber-500' : 'bg-stone-100 text-stone-400'}`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-bold block mb-1">Review Details</label>
                  <textarea
                    required
                    rows={4}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Describe your skin texture improvement, scent, and results..."
                    className="w-full bg-[#F9F8F6] border border-stone-300 rounded-xl px-3 py-2 outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">Upload Photo URL (Optional)</label>
                  <input
                    type="text"
                    value={reviewImg}
                    onChange={(e) => setReviewImg(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-[#F9F8F6] border border-stone-300 rounded-xl px-3 py-2 outline-none"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="flex-1 py-3 border border-stone-300 rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[#121212] text-white hover:bg-[#C5A059] hover:text-black rounded-xl font-bold uppercase tracking-wider"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 pt-10 border-t border-[#EBE6DF]">
            <h3 className="font-serif-luxury text-3xl font-bold text-[#121212]">Complementary Formulations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
