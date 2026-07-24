import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Bot, Send, Sparkles, User, ArrowRight, ShieldCheck } from 'lucide-react';

export const AIBeautyConsultantWidget: React.FC = () => {
  const { setActivePage, navigateToProduct, products } = useStore();
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    {
      role: 'assistant',
      content: 'Bonjour! I am your DENON SKIN BEAUTY AI Concierge. Ask me anything about skin type concerns, 24K bio-gold benefits, or custom morning & night skincare routines.'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sampleQuestions = [
    "What is the best routine for fine lines and dull skin?",
    "How does 24K bio-gold help skin elasticity?",
    "Suggest a morning regimen with SPF 50+"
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
            content: 'Our DENON 24K Gold Cellular Elixir and Velvet Bio-Peptide Day Cream are specifically formulated for optimal cellular turnover and hydration.'
          }
        ]);
      }
    } catch (err) {
      setMessages([
        ...newMsgs,
        {
          role: 'assistant',
          content: 'For your skin type, we recommend pairing the DENON 24K Gold Cellular Radiance Elixir with our Overnight Diamond Cellular Recovery Oil.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-[#111111] text-white relative overflow-hidden border-y border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: AI Intro & Selling Points */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-3 py-1 rounded-full text-[#E5C158] text-xs font-semibold uppercase tracking-widest">
            <Bot className="w-3.5 h-3.5" />
            <span>DENON AI BEAUTY ADVISOR</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white leading-tight">
            Instant Personalized Beauty Concierge
          </h2>

          <p className="text-stone-300 text-sm leading-relaxed">
            Powered by real-time dermatological intelligence, our AI Beauty Consultant analyzes your unique skin profile to curate bespoke routines exclusively utilizing DENON SKIN BEAUTY formulations.
          </p>

          <div className="space-y-3 pt-2 text-xs text-stone-300">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center font-bold">1</div>
              <span>Tailored morning & evening skincare steps</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center font-bold">2</div>
              <span>Exclusive DENON ingredient explanations</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center font-bold">3</div>
              <span>100% confidential & certified safe</span>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => setActivePage('ai-beauty-consultant')}
              className="gold-gradient-bg text-black font-bold px-6 py-3 rounded-full text-xs tracking-wider uppercase hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <span>Open Full AI Chat Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Chat Interface Box */}
        <div className="lg:col-span-7">
          <div className="glass-dark-luxury rounded-2xl border border-[#D4AF37]/40 overflow-hidden shadow-2xl flex flex-col h-[480px]">
            {/* Header */}
            <div className="bg-stone-900/90 p-4 border-b border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center text-black font-bold shadow">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif-luxury font-bold text-white text-base">DENON AI Concierge</h4>
                  <p className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Active Dermatological AI
                  </p>
                </div>
              </div>
              <span className="text-[10px] text-stone-400 font-mono">DENON-AI-v2.6</span>
            </div>

            {/* Chat History */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-black/40">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0 border border-[#D4AF37]/40">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] p-3.5 rounded-2xl leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-[#D4AF37] text-black font-medium rounded-tr-none'
                        : 'bg-stone-900 border border-stone-800 text-stone-200 rounded-tl-none'
                    }`}
                  >
                    {m.content}
                  </div>

                  {m.role === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-stone-800 text-stone-300 flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex gap-3 items-center text-stone-400 text-xs">
                  <div className="w-7 h-7 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <span className="animate-pulse">DENON AI is formulating recommendation...</span>
                </div>
              )}
            </div>

            {/* Prompt Chips */}
            <div className="p-2.5 bg-stone-950 border-t border-stone-800 flex items-center gap-2 overflow-x-auto text-[11px]">
              <span className="text-stone-500 font-semibold shrink-0">Try asking:</span>
              {sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="bg-stone-900 hover:bg-[#D4AF37]/20 border border-stone-800 hover:border-[#D4AF37]/40 text-stone-300 hover:text-[#E5C158] px-2.5 py-1 rounded-full whitespace-nowrap transition-all"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-stone-900 border-t border-stone-800 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask DENON AI about skin type, serums, or routines..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-black border border-stone-800 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white placeholder-stone-500 outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="gold-gradient-bg text-black p-2.5 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
