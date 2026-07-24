import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Star, CheckCircle2, ThumbsUp, Sparkles, Filter } from 'lucide-react';

export const ReviewsPage: React.FC = () => {
  const { reviews, voteHelpful } = useStore();
  const [filterRating, setFilterRating] = useState<number | 'All'>('All');

  const filtered = filterRating === 'All' ? reviews : reviews.filter(r => r.rating === filterRating);

  return (
    <div className="py-10 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="border-b border-stone-200 pb-4 text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Verified Client Feedback</span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
            Dermatologist & VIP Client Reviews
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm">
            Read authentic reviews from international clients experiencing DENON cellular formulations.
          </p>
        </div>

        {/* Rating Filter Pills */}
        <div className="flex items-center justify-center gap-2 text-xs font-bold">
          <button
            onClick={() => setFilterRating('All')}
            className={`px-4 py-2 rounded-full transition-all ${filterRating === 'All' ? 'bg-black text-[#E5C158]' : 'bg-white border text-stone-700'}`}
          >
            All Ratings ({reviews.length})
          </button>
          {[5, 4, 3].map(star => (
            <button
              key={star}
              onClick={() => setFilterRating(star)}
              className={`px-4 py-2 rounded-full transition-all ${filterRating === star ? 'bg-black text-[#E5C158]' : 'bg-white border text-stone-700'}`}
            >
              ⭐ {star} Stars ({reviews.filter(r => r.rating === star).length})
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map(r => (
            <div key={r.id} className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-stone-900 text-sm">{r.customerName}</span>
                  {r.isVerifiedPurchase && (
                    <span className="bg-emerald-50 text-emerald-800 text-[10px] px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified Purchase
                    </span>
                  )}
                </div>
                <span className="text-stone-400 text-xs">{r.date}</span>
              </div>

              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>

              <p className="text-stone-700 text-xs leading-relaxed italic">
                "{r.comment}"
              </p>

              {r.photoUrls && r.photoUrls.length > 0 && (
                <div className="flex gap-2">
                  {r.photoUrls.filter(Boolean).map((img, i) => (
                    <img key={i} src={img || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-16 h-16 rounded-xl object-cover border" />
                  ))}
                </div>
              )}

              {r.adminReply && (
                <div className="bg-[#FAF9F6] p-3 rounded-xl border border-[#D4AF37]/30 text-[11px] text-stone-700 space-y-1">
                  <span className="font-bold text-[#AA771C]">DENON Concierge Reply:</span>
                  <p>{r.adminReply}</p>
                </div>
              )}

              <div className="flex items-center justify-end pt-2 border-t border-stone-100">
                <button
                  onClick={() => voteHelpful(r.id)}
                  className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1 font-medium"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Helpful ({r.helpfulCount})</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
