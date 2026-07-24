import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { MessageCircle, X, ChevronRight, PhoneCall, Clock, ShieldCheck } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const { whatsAppSettings } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  if (!whatsAppSettings.showFloatingButton) return null;

  const positionClass = whatsAppSettings.floatingPosition === 'left' ? 'left-6' : 'right-6';

  const departmentsList = [
    { name: "VIP Sales Concierge", number: whatsAppSettings.departments.sales, desc: "Instant product ordering & custom sets" },
    { name: "Customer Support", number: whatsAppSettings.departments.support, desc: "Order tracking & shipping assistance" },
    { name: "Wholesale & B2B", number: whatsAppSettings.departments.wholesale, desc: "Luxury spa & distributor pricing" },
    { name: "International Export", number: whatsAppSettings.departments.distributor, desc: "Global retail & salon inquiries" },
  ];

  const handleOpenWhatsApp = (num: string) => {
    const cleanNum = num.replace(/[^0-9+]/g, '');
    const url = `https://wa.me/${cleanNum}?text=${encodeURIComponent(whatsAppSettings.welcomeMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <div className={`fixed bottom-6 ${positionClass} z-50 flex flex-col items-end`}>
      {/* Pop-over Concierge Box */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-[#1A1A1A] border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C5A059] p-4 text-black flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-black/10 flex items-center justify-center font-bold text-black border border-black/20">
                <MessageCircle className="w-5 h-5 fill-black" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-base leading-tight">DENON VIP Concierge</h4>
                <p className="text-[11px] font-medium opacity-85">Swiss Beauty Advisors Online</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-black" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 bg-[#111111] text-stone-200 text-xs">
            <div className="bg-stone-900/90 border border-stone-800 p-3 rounded-xl flex items-start gap-2.5">
              <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse mt-1" />
              <div>
                <p className="text-stone-300 leading-relaxed">{whatsAppSettings.welcomeMessage}</p>
                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-amber-300/80">
                  <Clock className="w-3 h-3" />
                  <span>{whatsAppSettings.businessWorkingHours}</span>
                </div>
              </div>
            </div>

            <p className="text-[11px] font-medium tracking-wider uppercase text-[#D4AF37] pt-1">Select Department</p>

            <div className="space-y-2">
              {departmentsList.map((dept, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOpenWhatsApp(dept.number)}
                  className="w-full text-left bg-stone-900 hover:bg-[#25D366]/10 hover:border-[#25D366]/40 border border-stone-800 p-3 rounded-xl transition-all flex items-center justify-between group"
                >
                  <div className="space-y-0.5">
                    <p className="font-semibold text-stone-100 group-hover:text-[#25D366] transition-colors">{dept.name}</p>
                    <p className="text-[10px] text-stone-400">{dept.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-500 group-hover:text-[#25D366] group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-stone-800 text-[10px] text-stone-400 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> Verified Official DENON Line
              </span>
              <span className="text-stone-500">Fast 1-Click Order</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-[#25D366]/40 transition-all transform hover:scale-105 active:scale-95 border-2 border-white/20"
        title="Chat or Order via WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <MessageCircle className="w-6 h-6 fill-white" />
        <span className="font-semibold text-sm tracking-wide hidden sm:inline">
          {whatsAppSettings.buttonText}
        </span>
      </button>
    </div>
  );
};
