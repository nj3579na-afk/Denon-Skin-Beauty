import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Sparkles, X, MessageSquare } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const { siteSettings, whatsAppSettings, setActivePage } = useStore();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#1A1A1A] text-[#E5C158] text-xs py-2 px-4 border-b border-[#D4AF37]/30 transition-all relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden md:flex items-center gap-2 text-xs text-[#D4AF37]">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#E5C158]" />
          <span className="font-medium tracking-wide">DENON CELLULAR INNOVATION</span>
        </div>

        <div className="flex-1 text-center font-medium tracking-wider uppercase text-[11px] sm:text-xs text-[#FAF9F6] truncate">
          {siteSettings.announcementBarText}
        </div>

        <div className="flex items-center gap-4 text-xs">
          <button 
            onClick={() => {
              const num = whatsAppSettings.primaryNumber.replace(/[^0-9+]/g, '');
              window.open(`https://wa.me/${num}?text=${encodeURIComponent('Hello DENON Concierge, I have an inquiry about global delivery and products.')}`, '_blank');
            }}
            className="hidden sm:flex items-center gap-1.5 text-[#25D366] hover:text-[#34E775] transition-colors font-semibold"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>VIP WhatsApp</span>
          </button>

          <button 
            onClick={() => setActivePage('admin-dashboard')}
            className="hidden lg:inline-block text-[10px] uppercase tracking-widest px-2 py-0.5 border border-[#D4AF37]/40 rounded text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
          >
            Admin Panel
          </button>

          <button 
            onClick={() => setVisible(false)}
            className="text-stone-400 hover:text-white transition-colors"
            title="Close announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
