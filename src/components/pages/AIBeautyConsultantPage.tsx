import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Bot, Send, Sparkles, User, ShoppingBag, ArrowRight } from 'lucide-react';

export const AIBeautyConsultantPage: React.FC = () => {
  const { products, addToCart, navigateToProduct } = useStore();

  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    {
      role: 'assistant',
      content: 'Bonjour! I am your DENON SKIN BEAUTY AI Concierge. How may I assist your skincare journey today? I can recommend 24K bio-gold formulations, explain cellular active ingredients, or craft a bespoke AM/PM skincare regimen.'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const samplePrompts = [
    "Recommend a luxury routine for dry, mature skin with fine lines",
    "What are the anti-aging benefits of 24K colloidal gold?",
    "Explain the difference between DENON Gold Elixir and Diamond Oil",
    "Suggest a gift box for a 50th birthday"
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const newMsgs = [...messages, { role: 'user' as const, content: query }];
    setMessages(newMsgs);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/beauty-consultant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMsgs })
      });
      const data = await response.json();

      if (data.success && data.reply) {
        setMessages([...newMsgs, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages([
          ...newMsgs,
          {
            role: 'assistant',
            content: 'Our DENON 24K Gold Cellular Elixir paired with the Velvet Bio-Peptide Day Cream provides intense hydration and cellular revitalizations for a youthful radiance.'
          }
        ]);
      }
    } catch (err) {
      setMessages([
        ...newMsgs,
        {
          role: 'assistant',
          content: 'For your specific skin profile, we recommend starting with our DENON 24K Gold Cellular Radiance Elixir followed by the Overnight Diamond Cellular Recovery Oil.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-10 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        {/* Banner */}
        <div className="bg-[#1A1A1A] text-white rounded-3xl p-8 border border-[#D4AF37]/40 text-center space-y-2 shadow-xl">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-3.5 py-1 rounded-full text-[#E5C158] text-xs font-bold uppercase tracking-widest">
            <Bot className="w-3.5 h-3.5" />
            <span>DENON AI DERMATOLOGY CONCIERGE</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold">
            Interactive AI Skincare Studio
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm max-w-xl mx-auto">
            Ask any question regarding skin type compatibility, cellular science, or DENON formulation regimens.
          </p>
        </div>

        {/* Chat Studio */}
        <div className="bg-white rounded-3xl border border-stone-200/80 shadow-2xl overflow-hidden flex flex-col h-[600px]">
          {/* Header */}
          <div className="bg-stone-900 text-white p-4 flex items-center justify-between border-b border-stone-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full gold-gradient-bg flex items-center justify-center text-black font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-luxury font-bold text-white text-sm">DENON AI Concierge</h3>
                <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Real-time Swiss Skincare AI
                </span>
              </div>
            </div>

            <button
              onClick={() => setMessages([{
                role: 'assistant',
                content: 'Chat history cleared. How may I assist your skincare routine today?'
              }])}
              className="text-xs text-stone-400 hover:text-[#D4AF37]"
            >
              Clear Chat
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 text-xs bg-[#FAF9F6]">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-4 rounded-2xl leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#D4AF37] text-black font-semibold rounded-tr-none shadow-sm'
                      : 'bg-white border border-stone-200 text-stone-800 rounded-tl-none shadow-sm'
                  }`}
                >
                  {m.content}
                </div>

                {m.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-stone-800 text-white flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 items-center text-stone-500 text-xs">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <span>DENON AI is analyzing dermatological data...</span>
              </div>
            )}
          </div>

          {/* Sample Questions */}
          <div className="p-3 bg-stone-100 border-t border-stone-200 flex items-center gap-2 overflow-x-auto text-[11px]">
            <span className="text-stone-500 font-bold shrink-0">Prompts:</span>
            {samplePrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="bg-white hover:bg-[#D4AF37] hover:text-black border border-stone-200 text-stone-700 px-3 py-1 rounded-full whitespace-nowrap font-medium transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-4 bg-white border-t border-stone-200 flex items-center gap-3"
          >
            <input
              type="text"
              placeholder="Type your skincare question or concern..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-stone-50 border border-stone-200 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs text-stone-900 outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="gold-gradient-bg text-black p-3.5 rounded-xl hover:opacity-90 disabled:opacity-40 transition-opacity"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
