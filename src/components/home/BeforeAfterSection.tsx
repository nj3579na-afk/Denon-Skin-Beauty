import React, { useState } from 'react';
import { Sparkles, ShieldCheck, Star } from 'lucide-react';

export const BeforeAfterSection: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const testifiers = [
    {
      name: "Baroness Helene de Montfort",
      age: "48",
      concern: "Deep expression lines & elasticity loss",
      routine: "DENON 24K Gold Elixir + Diamond Recovery Oil",
      duration: "14 Days Clinical Study",
      beforeImg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
      afterImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
      quote: "My skin elasticity was restored by 94% within two weeks. The 24K gold serum is irreplaceable."
    }
  ];

  const caseStudy = testifiers[0];

  return (
    <section className="py-20 bg-[#FAF9F6] text-[#1A1A1A] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3.5 py-1 rounded-full text-[#AA771C] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CLINICAL DERMAL RESULTS</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight">
            Proven 14-Day Cellular Transformations
          </h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            Witness independent dermatologist-verified clinical trials evaluating DENON 24K Bio-Gold and Swiss Cellular Complex formulations.
          </p>
        </div>

        {/* Interactive Comparison Slider */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Slider Box */}
          <div className="lg:col-span-7 relative aspect-[4/3] rounded-2xl overflow-hidden select-none border border-stone-200">
            {/* After Image */}
            <img
              src={caseStudy.afterImg || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800'}
              alt="After DENON Skincare"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow z-10">
              DAY 14 AFTER
            </span>

            {/* Before Image (Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={caseStudy.beforeImg || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800'}
                alt="Before DENON Skincare"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: '100%' }}
              />
              <span className="absolute top-4 left-4 bg-stone-900 text-[#E5C158] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow z-10">
                DAY 1 BEFORE
              </span>
            </div>

            {/* Slider Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] shadow-xl z-20 cursor-ew-resize"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full gold-gradient-bg border-2 border-black flex items-center justify-center text-black font-bold text-xs shadow-xl">
                ↔
              </div>
            </div>

            {/* Range Input overlay */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />
          </div>

          {/* Testimonial Data */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-xs text-stone-500 ml-2 font-bold">5.0 / 5.0 Clinical Score</span>
            </div>

            <blockquote className="font-serif-luxury text-xl sm:text-2xl font-bold text-stone-900 italic leading-snug">
              "{caseStudy.quote}"
            </blockquote>

            <div className="space-y-2 pt-2 text-xs text-stone-600 border-t border-stone-200">
              <p><strong className="text-stone-900">Subject:</strong> {caseStudy.name}, Age {caseStudy.age}</p>
              <p><strong className="text-stone-900">Primary Concern:</strong> {caseStudy.concern}</p>
              <p><strong className="text-stone-900">Bespoke Regimen:</strong> {caseStudy.routine}</p>
              <p><strong className="text-stone-900">Verification:</strong> {caseStudy.duration}</p>
            </div>

            {/* Metric badges */}
            <div className="grid grid-cols-2 gap-3 pt-3">
              <div className="bg-[#FAF9F6] border border-[#D4AF37]/30 p-3 rounded-xl text-center">
                <span className="font-bold text-2xl text-[#AA771C] block">+94%</span>
                <span className="text-[10px] text-stone-600 uppercase tracking-wider font-medium">Hydration Retention</span>
              </div>
              <div className="bg-[#FAF9F6] border border-[#D4AF37]/30 p-3 rounded-xl text-center">
                <span className="font-bold text-2xl text-[#AA771C] block">-88%</span>
                <span className="text-[10px] text-stone-600 uppercase tracking-wider font-medium">Wrinkle Depth</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2 text-[11px] text-stone-500">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Independent Swiss Dermatologist Panel Evaluation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
