import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { MessageCircle, X, Sparkles, Send } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const { whatsAppSettings } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');

  if (!whatsAppSettings.showFloatingButton) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNum = whatsAppSettings.primaryNumber.replace(/[^0-9+]/g, '');
    const finalMsg = userMsg.trim() || whatsAppSettings.welcomeMessage;
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(finalMsg)}`, '_blank');
    setIsOpen(false);
    setUserMsg('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Widget Box */}
      {isOpen && (
        <div className="mb-4 bg-white border border-[#C5A059]/40 w-80 sm:w-96 rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[#121212] text-white p-4 border-b border-[#C5A059]/30 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5 fill-white" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white font-serif-luxury">DENON VIP Hotline</h4>
                <p className="text-[10px] text-emerald-400 font-medium">● Online • Instant Reply</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 bg-[#F5F5F0] space-y-3">
            <div className="p-3 bg-white border border-stone-200 rounded-xl text-xs space-y-1 text-stone-800">
              <span className="text-[10px] uppercase font-bold text-[#C5A059] block">Swiss Dermal Concierge</span>
              <p>{whatsAppSettings.welcomeMessage}</p>
            </div>

            <form onSubmit={handleSend} className="space-y-2 pt-1">
              <textarea
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                placeholder="Type your inquiry or order request..."
                rows={2}
                className="w-full bg-white border border-[#EBE6DF] focus:border-[#C5A059] rounded-xl p-2.5 text-xs text-stone-900 outline-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs uppercase font-bold tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2 shadow"
              >
                <span>Chat on WhatsApp</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Trigger Circle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all relative border-2 border-white"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
        <span className="absolute -top-1 -right-1 bg-amber-400 text-black w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center animate-bounce">
          1
        </span>
      </button>
    </div>
  );
};
