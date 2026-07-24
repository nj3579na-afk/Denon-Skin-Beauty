import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ActivePage } from '../../types';
import { Sparkles, MessageCircle, Mail, MapPin, Phone, ShieldCheck, ArrowRight, Instagram, Facebook, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  const { siteSettings, whatsAppSettings, setActivePage, setSelectedCategory } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNavClick = (page: ActivePage, category?: string) => {
    if (category) setSelectedCategory(category);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#111111] text-stone-300 pt-16 pb-8 border-t border-[#D4AF37]/30 relative overflow-hidden">
      {/* Background Gold Ambient Radial */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#D4AF37]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-12">
        {/* Newsletter Banner */}
        <div className="glass-dark-luxury p-8 sm:p-10 rounded-2xl border border-[#D4AF37]/30 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>DENON VIP Private Circle</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
              Receive 15% Off Your First Luxury Order
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm max-w-xl">
              Subscribe for exclusive invitations to private 24K gold formulation launches, bespoke skin analysis insights, and VIP events.
            </p>
          </div>

          <div className="w-full lg:w-auto min-w-[320px]">
            {subscribed ? (
              <div className="bg-[#D4AF37]/20 border border-[#D4AF37] text-[#E5C158] p-4 rounded-xl text-xs font-semibold text-center flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Welcome to DENON VIP Circle. Check your inbox for your 15% code.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-black/60 border border-stone-800 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs text-white placeholder-stone-500 outline-none flex-1"
                />
                <button
                  type="submit"
                  className="gold-gradient-bg text-black font-bold px-6 py-3 rounded-xl text-xs hover:opacity-90 transition-opacity flex items-center gap-1 shrink-0"
                >
                  <span>JOIN</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4 Column Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-6">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div>
              <span className="font-serif-luxury text-2xl font-bold tracking-widest text-white">
                {siteSettings.logoText}
              </span>
              <span className="block text-[10px] tracking-[0.3em] text-[#D4AF37] uppercase font-semibold">
                {siteSettings.logoSubtext}
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              DENON SKIN BEAUTY represents Swiss cellular skincare perfection. Formulated with 24K bio-gold, pure stem cell matrices, and micro-peptides for ageless international luxury.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a href={siteSettings.socialLinks?.instagram || '#'} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={siteSettings.socialLinks?.facebook || '#'} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={siteSettings.socialLinks?.youtube || '#'} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Luxury Collections */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-white tracking-wide border-b border-stone-800 pb-2">
              Collections & AI
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={() => handleNavClick('shop')} className="hover:text-[#D4AF37] transition-colors">All Products Catalog</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('categories', 'Serums & Elixirs')} className="hover:text-[#D4AF37] transition-colors">24K Gold Cellular Serums</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('categories', 'Moisturizers')} className="hover:text-[#D4AF37] transition-colors">Velvet Bio-Peptide Creams</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('categories', 'Face Oils & Treatments')} className="hover:text-[#D4AF37] transition-colors">Overnight Diamond Oils</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('ai-skin-analysis')} className="hover:text-[#D4AF37] transition-colors font-semibold text-[#D4AF37]">✨ AI Skin Diagnosis Tool</button>
              </li>
              <li>
                <button onClick={() => handleNavClick('ai-beauty-consultant')} className="hover:text-[#D4AF37] transition-colors font-semibold text-[#D4AF37]">🤖 AI Beauty Consultant</button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care & Policies */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-white tracking-wide border-b border-stone-800 pb-2">
              Customer Experience
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><button onClick={() => handleNavClick('customer-dashboard')} className="hover:text-[#D4AF37] transition-colors">My Account & Orders</button></li>
              <li><button onClick={() => handleNavClick('reviews')} className="hover:text-[#D4AF37] transition-colors">Verified Customer Reviews</button></li>
              <li><button onClick={() => handleNavClick('blog')} className="hover:text-[#D4AF37] transition-colors">Beauty Secrets & Science</button></li>
              <li><button onClick={() => handleNavClick('faq')} className="hover:text-[#D4AF37] transition-colors">Frequently Asked Questions</button></li>
              <li><button onClick={() => handleNavClick('policy')} className="hover:text-[#D4AF37] transition-colors">Shipping & Global Express</button></li>
              <li><button onClick={() => handleNavClick('policy')} className="hover:text-[#D4AF37] transition-colors">Return & Refund Guarantee</button></li>
              <li><button onClick={() => handleNavClick('policy')} className="hover:text-[#D4AF37] transition-colors">Privacy & Terms</button></li>
              <li><button onClick={() => handleNavClick('admin-dashboard')} className="hover:text-[#D4AF37] transition-colors font-bold text-[#D4AF37]">👑 Enterprise Admin Studio</button></li>
            </ul>
          </div>

          {/* Col 4: Contact & VIP WhatsApp */}
          <div className="space-y-3">
            <h4 className="font-serif-luxury text-lg font-bold text-white tracking-wide border-b border-stone-800 pb-2">
              VIP Concierge & Contact
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{siteSettings.officeAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`mailto:${siteSettings.contactEmail}`} className="hover:text-[#D4AF37]">{siteSettings.contactEmail}</a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{siteSettings.contactPhone}</span>
              </p>

              <div className="pt-2">
                <button
                  onClick={() => {
                    const cleanNum = whatsAppSettings.primaryNumber.replace(/[^0-9+]/g, '');
                    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(whatsAppSettings.welcomeMessage)}`, '_blank');
                  }}
                  className="w-full bg-[#25D366]/20 border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all py-2.5 px-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp Hotline</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© 2026 DENON SKIN BEAUTY. All Rights Reserved. Manufactured in Switzerland.</p>
          <div className="flex items-center gap-4 text-stone-400 font-medium">
            <span>🔒 256-Bit SSL Encrypted</span>
            <span>⚡ Express Global Shipping</span>
            <span>💳 COD & Cards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
