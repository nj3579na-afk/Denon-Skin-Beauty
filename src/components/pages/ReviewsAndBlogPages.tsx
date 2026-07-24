import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Star, ThumbsUp, CheckCircle, Plus, BookOpen, ArrowRight } from 'lucide-react';

export const ReviewsPage: React.FC = () => {
  const { reviews, voteReviewHelpful, addReview } = useStore();
  const [selectedStar, setSelectedStar] = useState<number | 'all'>('all');
  const [showModal, setShowModal] = useState(false);

  const [custName, setCustName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [prodName, setProdName] = useState('DENON 24K Gold Cellular Serum');

  const filtered = selectedStar === 'all' 
    ? reviews 
    : reviews.filter(r => r.rating === selectedStar);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReview({
      id: Date.now().toString(),
      productId: 'denon-gold-serum',
      productName: prodName,
      customerName: custName,
      rating,
      comment,
      images: [],
      isVerified: true,
      helpfulVotes: 0,
      status: 'approved',
      date: new Date().toISOString().split('T')[0]
    });
    setShowModal(false);
    setCustName('');
    setComment('');
  };

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-2 border-b border-[#EBE6DF] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Voices of Excellence</span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#121212]">Verified Customer Reviews</h1>
          <p className="text-xs text-stone-500">Authentic experiences from DENON international VIP clients.</p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-[#EBE6DF] p-4 rounded-xl">
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="text-stone-500">Filter By Rating:</span>
            {['all', 5, 4, 3].map(st => (
              <button
                key={st}
                onClick={() => setSelectedStar(st as any)}
                className={`px-3 py-1 rounded-full border transition-all ${
                  selectedStar === st ? 'bg-[#121212] text-white border-[#121212]' : 'bg-[#F9F8F6] text-stone-700 border-stone-200'
                }`}
              >
                {st === 'all' ? 'All Reviews' : `${st} Stars`}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-[#C5A059] hover:bg-[#A88238] text-black text-xs uppercase font-bold tracking-widest px-6 py-2.5 rounded-xl transition-colors"
          >
            Submit Review
          </button>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filtered.map(r => (
            <div key={r.id} className="bg-white border border-[#EBE6DF] p-6 rounded-2xl shadow-xs space-y-3">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <h4 className="text-xs font-bold text-[#121212]">{r.productName}</h4>
                </div>
                <span className="text-[10px] text-stone-400">{r.date}</span>
              </div>

              <p className="text-xs text-stone-800 leading-relaxed italic">"{r.comment}"</p>

              <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                <span className="font-bold text-[#121212] flex items-center gap-1">
                  {r.customerName} {r.isVerified && <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />}
                </span>

                <button onClick={() => voteReviewHelpful(r.id)} className="flex items-center gap-1 text-stone-500 hover:text-[#C5A059]">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Helpful ({r.helpfulVotes})</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-white border border-[#EBE6DF] p-6 rounded-2xl max-w-md w-full space-y-4">
              <h3 className="font-serif-luxury text-2xl font-bold text-[#121212]">Write Review</h3>
              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold block mb-1">Your Name</label>
                  <input required type="text" value={custName} onChange={e => setCustName(e.target.value)} className="w-full bg-[#F9F8F6] border border-stone-300 p-2 rounded-xl" />
                </div>
                <div>
                  <label className="font-bold block mb-1">Formula Name</label>
                  <input required type="text" value={prodName} onChange={e => setProdName(e.target.value)} className="w-full bg-[#F9F8F6] border border-stone-300 p-2 rounded-xl" />
                </div>
                <div>
                  <label className="font-bold block mb-1">Review</label>
                  <textarea required rows={4} value={comment} onChange={e => setComment(e.target.value)} className="w-full bg-[#F9F8F6] border border-stone-300 p-2 rounded-xl" />
                </div>
                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2 border rounded-xl font-bold">Cancel</button>
                  <button type="submit" className="flex-1 py-2 bg-[#121212] text-white rounded-xl font-bold uppercase">Submit</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const BlogPage: React.FC = () => {
  const articles = [
    {
      id: '1',
      title: 'The Cellular Science Behind 24K Colloidal Bio-Gold in Epidermal Rejuvenation',
      category: 'Swiss Bio-Science',
      date: 'March 14, 2026',
      readTime: '5 min read',
      excerpt: 'Discover how nano-colloidal bio-gold acts as an electron shuttle, neutralizing free radical oxidative stress and accelerating intracellular collagen synthesis.',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '2',
      title: 'Adaptive AI Skincare: How Environmental Humidity Impacts Your Dermal Barrier',
      category: 'Dermatological AI',
      date: 'March 10, 2026',
      readTime: '4 min read',
      excerpt: 'How temperature shifts from dry indoor heating to UV radiance dictate real-time lipid layer requirements.',
      image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="bg-[#FDFCFB] min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-2 border-b border-[#EBE6DF] pb-4">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#C5A059]">Beauty Secrets & Science</span>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#121212]">DENON Journal</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map(art => (
            <div key={art.id} className="bg-white border border-[#EBE6DF] rounded-2xl overflow-hidden shadow-xs space-y-4 p-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="aspect-video rounded-xl overflow-hidden bg-stone-100">
                  <img src={art.image || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-[#C5A059]">
                  <span>{art.category}</span>
                  <span className="text-stone-400">{art.date}</span>
                </div>
                <h3 className="font-serif-luxury text-xl font-bold text-[#121212]">{art.title}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{art.excerpt}</p>
              </div>

              <button className="text-xs uppercase font-bold text-[#121212] hover:text-[#C5A059] flex items-center gap-1.5 pt-2 border-t border-stone-100">
                <span>Read Full Journal Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
