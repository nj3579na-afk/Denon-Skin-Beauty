import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const InstagramGallerySection: React.FC = () => {
  const { siteSettings } = useStore();

  const posts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600",
      likes: "1.4k",
      comments: "128",
      caption: "Pure 24K bio-gold particles infusing cellular vitality. #DENONSKINBEAUTY #24KGoldSerum"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600",
      likes: "2.1k",
      comments: "210",
      caption: "Velvet Bio-Peptide Cream SPF 50+. The ultimate daily moisture shield. #SwissSkincare"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=600",
      likes: "3.8k",
      comments: "340",
      caption: "Overnight Diamond Recovery Oil infused with rare prickly pear seed extract. #LuxuryBeauty"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1512290900676-26c2a4d0b5ae?auto=format&fit=crop&q=80&w=600",
      likes: "980",
      comments: "84",
      caption: "Pearl Radiance Eye Contour tip soothing fatigue lines. #DENONBeauty"
    }
  ];

  return (
    <section className="py-16 bg-[#FAF9F6] text-[#1A1A1A] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold flex items-center justify-center sm:justify-start gap-1.5">
              <Instagram className="w-4 h-4" /> @DENONSKINBEAUTY
            </span>
            <h2 className="font-serif-luxury text-3xl font-bold">
              Follow Us On Instagram
            </h2>
          </div>

          <a
            href={siteSettings.socialLinks?.instagram || '#'}
            target="_blank"
            rel="noreferrer"
            className="bg-stone-900 text-[#E5C158] hover:bg-black font-semibold text-xs px-5 py-2.5 rounded-full flex items-center gap-2 transition-colors"
          >
            <span>Follow @DENONSKINBEAUTY</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {posts.map((post) => (
            <a
              key={post.id}
              href={siteSettings.socialLinks?.instagram || '#'}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square bg-stone-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <img
                src={post.image || 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'}
                alt={post.caption || ''}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white">
                <div className="flex items-center justify-end">
                  <Instagram className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <p className="text-[11px] line-clamp-3 leading-relaxed text-stone-200">
                  {post.caption}
                </p>
                <div className="flex items-center gap-4 text-xs font-bold text-[#E5C158]">
                  <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 fill-current" /> {post.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> {post.comments}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
