import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Mail, Phone, MapPin, MessageCircle, ShieldCheck, HelpCircle, ChevronDown, ChevronUp, Send } from 'lucide-react';

interface InfoPagesProps {
  pageType: 'about' | 'contact' | 'faq' | 'policy';
}

export const InfoPages: React.FC<InfoPagesProps> = ({ pageType }) => {
  const { siteSettings, whatsAppSettings } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const faqs = [
    {
      q: "Where are DENON SKIN BEAUTY formulations manufactured?",
      a: "All DENON products are engineered, formulated, and bottled in Geneva, Switzerland in accordance with Swiss Dermal Safety & Quality Standards."
    },
    {
      q: "What makes 24K bio-gold colloidal particles effective?",
      a: "Sub-micron bio-gold nanoparticles act as cellular carriers that increase peptide absorption and neutralize free radical oxidation by up to 88%."
    },
    {
      q: "How does global express shipping work?",
      a: "We ship via DHL Express International with end-to-end tracking. Orders over $200 receive complimentary express delivery (2-4 business days worldwide)."
    },
    {
      q: "What is the DENON Return & Satisfaction Guarantee?",
      a: "If you are not 100% delighted with your cellular results within 30 days of delivery, contact our VIP Concierge for a full refund or exchange."
    }
  ];

  if (pageType === 'about') {
    return (
      <div className="py-12 bg-[#FAF9F6] min-h-screen">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Swiss Heritage</span>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl font-bold text-stone-900">
              The Legacy of DENON SKIN BEAUTY
            </h1>
            <p className="text-stone-600 text-sm max-w-2xl mx-auto leading-relaxed">
              Founded in Geneva, DENON SKIN BEAUTY represents the pinnacle of cellular rejuvenation science, fusing 24K bio-active gold with Swiss snow algae and AI dermatological precision.
            </p>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-stone-200/80 shadow-sm space-y-6 text-stone-700 text-xs sm:text-sm leading-relaxed">
            <h3 className="font-serif-luxury text-2xl font-bold text-stone-900">Cellular Perfection Without Compromise</h3>
            <p>
              DENON SKIN BEAUTY was established with a singular vision: to create ageless, radiantly vital skin using pure 24K colloidal gold matrices and bio-identical signal peptides.
            </p>
            <p>
              Every batch undergo rigorous double-blind clinical trials conducted by European dermatological panels to ensure maximum efficacy, dermal safety, and instant texture improvement.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-stone-200 text-center">
              <div className="p-4 bg-[#FAF9F6] rounded-2xl">
                <span className="font-bold text-2xl text-[#AA771C] block">100%</span>
                <span className="text-[10px] uppercase tracking-wider text-stone-500">Swiss Formulated</span>
              </div>
              <div className="p-4 bg-[#FAF9F6] rounded-2xl">
                <span className="font-bold text-2xl text-[#AA771C] block">24K</span>
                <span className="text-[10px] uppercase tracking-wider text-stone-500">Bio-Gold Active</span>
              </div>
              <div className="p-4 bg-[#FAF9F6] rounded-2xl">
                <span className="font-bold text-2xl text-[#AA771C] block">AI</span>
                <span className="text-[10px] uppercase tracking-wider text-stone-500">Precision Routine</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pageType === 'contact') {
    return (
      <div className="py-12 bg-[#FAF9F6] min-h-screen">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">24/7 VIP Concierge</span>
            <h1 className="font-serif-luxury text-4xl font-bold text-stone-900">Contact DENON SKIN BEAUTY</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-stone-900 text-white p-8 rounded-3xl space-y-6">
              <h3 className="font-serif-luxury text-2xl font-bold text-[#E5C158]">Geneva Headquarters</h3>

              <div className="space-y-4 text-xs text-stone-300">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span>{siteSettings.officeAddress}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span>{siteSettings.contactEmail}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span>{siteSettings.contactPhone}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-stone-800">
                <button
                  onClick={() => {
                    const cleanNum = whatsAppSettings.primaryNumber.replace(/[^0-9+]/g, '');
                    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(whatsAppSettings.welcomeMessage)}`, '_blank');
                  }}
                  className="w-full bg-[#25D366] text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp VIP Hotline</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-4">
              <h3 className="font-serif-luxury text-xl font-bold text-stone-900">Send A Direct Inquiry</h3>

              {contactSubmitted ? (
                <div className="bg-emerald-100 text-emerald-800 p-4 rounded-xl text-xs font-bold">
                  Thank you. Our VIP Concierge team will respond to your message within 2 hours.
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-stone-700 uppercase mb-1">Your Name</label>
                    <input type="text" required placeholder="Lady Katherine" className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]" />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 uppercase mb-1">Email Address</label>
                    <input type="email" required placeholder="katherine@domain.com" className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]" />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 uppercase mb-1">Message</label>
                    <textarea required rows={4} placeholder="How may we assist your routine?" className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2.5 outline-none focus:border-[#D4AF37]" />
                  </div>
                  <button type="submit" className="gold-gradient-bg text-black font-bold px-8 py-3 rounded-xl text-xs uppercase">Send Inquiry</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pageType === 'faq') {
    return (
      <div className="py-12 bg-[#FAF9F6] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Help Center</span>
            <h1 className="font-serif-luxury text-4xl font-bold text-stone-900">Frequently Asked Questions</h1>
          </div>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-5 text-left font-bold text-stone-900 flex items-center justify-between text-xs sm:text-sm"
                >
                  <span>{f.q}</span>
                  {openFaq === i ? <ChevronUp className="w-4 h-4 text-[#D4AF37]" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
                </button>
                {openFaq === i && (
                  <div className="p-5 bg-[#FAF9F6] text-xs text-stone-600 leading-relaxed border-t border-stone-200">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Legal & Shipping</span>
          <h1 className="font-serif-luxury text-4xl font-bold text-stone-900">Shipping & Return Policies</h1>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6 text-xs text-stone-700 leading-relaxed">
          <h3 className="font-serif-luxury text-xl font-bold text-stone-900">Global Express Shipping</h3>
          <p>
            All DENON orders are dispatched directly from our Geneva logistics hub. Shipping times range between 2 to 4 business days worldwide.
          </p>

          <h3 className="font-serif-luxury text-xl font-bold text-stone-900">30-Day Dermal Satisfaction Guarantee</h3>
          <p>
            If you are not thoroughly satisfied with the visible results of your DENON 24K gold formulations within 30 days, we accept returns for a 100% refund.
          </p>
        </div>
      </div>
    </div>
  );
};
