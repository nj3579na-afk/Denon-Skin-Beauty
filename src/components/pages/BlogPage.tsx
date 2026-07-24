import React from 'react';
import { Sparkles, Calendar, User, ArrowRight } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const articles = [
    {
      id: 1,
      title: "The Cellular Dermal Science Behind 24K Colloidal Gold Nanoparticles",
      excerpt: "Discover how micronized 24K bio-gold particles penetrate the epidermal barrier to boost collagen synthesis and cellular longevity.",
      author: "Dr. Henriette de Rothschild",
      date: "July 20, 2026",
      category: "Dermal Science",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Bio-Peptides vs Traditional Retinol: The Gentle Luxury Revolution",
      excerpt: "Why Swiss dermatologists prefer biomimetic signal peptides for sensitive aging skin without cellular redness or irritation.",
      author: "Swiss Cellular Research Institute",
      date: "July 12, 2026",
      category: "Skincare Guide",
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Overnight Dermal Repair: Harnessing Rare Prickly Pear & Micronized Diamond",
      excerpt: "Nighttime is when cellular mitosis accelerates by 300%. Learn how to layer face oils for maximum lipid barrier restoration.",
      author: "Dr. Henriette de Rothschild",
      date: "June 28, 2026",
      category: "Night Secrets",
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="py-10 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2 border-b border-stone-200 pb-4">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Swiss Journal</span>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
            Beauty Secrets & Cellular Science
          </h1>
          <p className="text-stone-600 text-xs sm:text-sm">
            Insights on cellular longevity, bio-gold formulation science, and luxury skin care routines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art) => (
            <div key={art.id} className="bg-white rounded-3xl border border-stone-200/80 shadow-sm overflow-hidden flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                  <img src={art.image || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'} alt={art.title || ''} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[10px] text-stone-400 font-bold uppercase">
                    <span className="text-[#D4AF37]">{art.category}</span>
                    <span>{art.date}</span>
                  </div>

                  <h3 className="font-serif-luxury font-bold text-stone-900 text-lg group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs text-stone-600 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-stone-100 flex items-center justify-between text-xs pt-4">
                <span className="text-stone-500 font-semibold">{art.author}</span>
                <span className="text-[#D4AF37] font-bold flex items-center gap-1">Read Article <ArrowRight className="w-3.5 h-3.5" /></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
