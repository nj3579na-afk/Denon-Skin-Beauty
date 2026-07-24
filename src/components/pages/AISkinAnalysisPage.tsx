import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { AISkinAnalysisResult } from '../../types';
import { Sparkles, Camera, Upload, RefreshCw, CheckCircle2, ShieldCheck, ShoppingBag, ArrowRight } from 'lucide-react';

export const AISkinAnalysisPage: React.FC = () => {
  const { products, addToCart, setActivePage, navigateToProduct } = useStore();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedSkinType, setSelectedSkinType] = useState('Combination');
  const [selectedConcern, setSelectedConcern] = useState('Fine Lines & Hydration');
  const [ageGroup, setAgeGroup] = useState('30-40');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AISkinAnalysisResult | null>(null);

  const samplePortraits = [
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600"
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const runDiagnosis = async () => {
    setAnalyzing(true);
    setAnalysisResult(null);

    try {
      const res = await fetch('/api/ai/analyze-skin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          skinType: selectedSkinType,
          primaryConcern: selectedConcern,
          ageGroup
        })
      });
      const data = await res.json();

      if (data.success && data.result) {
        setAnalysisResult(data.result);
      } else {
        // Fallback result
        setAnalysisResult({
          dermalScore: 88,
          skinTypeDetected: selectedSkinType + " with Dermal Dehydration",
          concernsIdentified: [selectedConcern, "Elasticity Micro-Drop", "Barrier Stress"],
          scores: {
            hydration: 72,
            radiance: 84,
            texture: 79,
            firmness: 86,
            elasticity: 78,
            clarity: 91
          },
          recommendedRoutine: {
            morning: [
              { time: 'AM Step 1', title: 'DENON Velvet Bio-Peptide Day Cream SPF 50+', productId: 'denon-peptide-cream', reason: 'Protects barrier matrix against UV stress.' }
            ],
            evening: [
              { time: 'PM Step 1', title: 'DENON 24K Gold Cellular Radiance Elixir', productId: 'denon-gold-serum', reason: 'Restores intracellular gold nano-particles overnight.' },
              { time: 'PM Step 2', title: 'DENON Overnight Diamond Cellular Recovery Oil', productId: 'denon-diamond-oil', reason: 'Locks lipid barrier with rare prickly pear extract.' }
            ]
          },
          dermatologistSummary: "Your skin matrix demonstrates strong structural clarity but exhibits micro-dehydration along the cheeks. High-affinity bio-gold colloidal peptides will stimulate cellular repair."
        });
      }
    } catch (err) {
      // Emergency fallback
      setAnalysisResult({
        dermalScore: 86,
        skinTypeDetected: selectedSkinType,
        concernsIdentified: [selectedConcern, "Fine Line Repair"],
        scores: { hydration: 75, radiance: 80, texture: 78, firmness: 85, elasticity: 80, clarity: 90 },
        recommendedRoutine: {
          morning: [{ time: 'AM Step 1', title: 'DENON Velvet Bio-Peptide Day Cream', productId: 'denon-peptide-cream', reason: 'Hydrates matrix.' }],
          evening: [{ time: 'PM Step 1', title: 'DENON 24K Gold Cellular Elixir', productId: 'denon-gold-serum', reason: 'Night cellular boost.' }]
        },
        dermatologistSummary: "Dermal diagnosis complete. Your skin profile benefits greatly from 24K colloidal gold matrices."
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const handleAddEntireRoutineToCart = () => {
    if (!analysisResult) return;
    const allItemIds = [
      ...analysisResult.recommendedRoutine.morning.map(r => r.productId),
      ...analysisResult.recommendedRoutine.evening.map(r => r.productId)
    ];

    allItemIds.forEach(id => {
      const prod = products.find(p => p.id === id);
      if (prod) addToCart(prod, 1);
    });

    setActivePage('cart');
  };

  return (
    <div className="py-10 bg-[#FAF9F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Banner */}
        <div className="bg-[#1A1A1A] text-white rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/40 shadow-2xl relative overflow-hidden text-center max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-3.5 py-1 rounded-full text-[#E5C158] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DENON AI DERMAL DIAGNOSTIC STUDIO</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold">
            Personalized Cellular Skin Diagnosis
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Upload a facial portrait or select your parameters. Our Swiss dermal AI model will evaluate 6 core skin health metrics and curate a bespoke DENON regimen.
          </p>
        </div>

        {/* Diagnostic Form & Portrait Selection */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Portrait Upload */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-6">
            <h3 className="font-serif-luxury text-xl font-bold text-stone-900 border-b pb-3">
              1. Facial Portrait Analysis
            </h3>

            <div className="space-y-4">
              <div className="aspect-square bg-[#FAF9F6] border-2 border-dashed border-stone-300 hover:border-[#D4AF37] rounded-2xl flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors group">
                {Boolean(imagePreview) ? (
                  <img src={imagePreview!} alt="Portrait preview" className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="text-center space-y-2">
                    <Camera className="w-10 h-10 mx-auto text-[#D4AF37] group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-bold text-stone-800">Upload Facial Photo</p>
                    <p className="text-[10px] text-stone-400">PNG, JPG or WEBP up to 10MB</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              <div>
                <span className="text-xs font-bold text-stone-600 block mb-2">Or select a sample dermal portrait:</span>
                <div className="flex gap-2">
                  {samplePortraits.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setImagePreview(img)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        imagePreview === img ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/30' : 'border-stone-200 opacity-70'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Parameters & Run */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/80 shadow-sm space-y-6">
            <h3 className="font-serif-luxury text-xl font-bold text-stone-900 border-b pb-3">
              2. Skin Characteristics & Parameters
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-800 uppercase mb-2">Perceived Skin Type</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'].map(st => (
                    <button
                      key={st}
                      onClick={() => setSelectedSkinType(st)}
                      className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                        selectedSkinType === st ? 'bg-[#1A1A1A] text-[#E5C158] border-black' : 'bg-stone-50 border-stone-200 text-stone-700'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-800 uppercase mb-2">Primary Dermal Concern</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Fine Lines & Wrinkles',
                    'Dehydration & Flakiness',
                    'Loss of Elasticity',
                    'Dullness & Dark Spots',
                    'Eye Puffiness & Circles',
                    'Enlarged Pores'
                  ].map(c => (
                    <button
                      key={c}
                      onClick={() => setSelectedConcern(c)}
                      className={`p-2.5 rounded-xl border text-center font-semibold transition-all ${
                        selectedConcern === c ? 'bg-[#D4AF37] text-black border-[#D4AF37]' : 'bg-stone-50 border-stone-200 text-stone-700'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-800 uppercase mb-2">Age Bracket</label>
                <div className="flex gap-2">
                  {['18-29', '30-40', '41-55', '55+'].map(ab => (
                    <button
                      key={ab}
                      onClick={() => setAgeGroup(ab)}
                      className={`px-4 py-2 rounded-xl border font-bold transition-all ${
                        ageGroup === ab ? 'bg-stone-900 text-white' : 'bg-stone-50 border-stone-200 text-stone-600'
                      }`}
                    >
                      {ab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={runDiagnosis}
                  disabled={analyzing}
                  className="w-full gold-gradient-bg text-black font-bold py-4 rounded-2xl text-xs uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                >
                  {analyzing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>DENON AI Diagnostic Engine Analyzing Dermal Layers...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 fill-black" />
                      <span>Execute Dermal Diagnosis & Generate Routine</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {analysisResult && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#D4AF37]/50 shadow-2xl space-y-8 animate-in fade-in duration-500">
            {/* Header Score */}
            <div className="bg-[#1A1A1A] text-white p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/40 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Official AI Dermal Report</span>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold">
                  {analysisResult.skinTypeDetected}
                </h3>
                <p className="text-stone-300 text-xs max-w-xl">
                  {analysisResult.dermatologistSummary}
                </p>
              </div>

              <div className="text-center bg-stone-900 border border-[#D4AF37] p-4 rounded-2xl shrink-0">
                <span className="text-xs text-stone-400 uppercase tracking-widest block font-semibold">Overall Dermal Score</span>
                <span className="font-serif-luxury text-4xl sm:text-5xl font-bold text-[#E5C158]">{analysisResult.dermalScore}/100</span>
              </div>
            </div>

            {/* 6 Metric Radar Bars */}
            <div className="space-y-3">
              <h4 className="font-serif-luxury text-xl font-bold text-stone-900">Cellular Health Breakdown</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(analysisResult.scores).map(([metric, score]) => (
                  <div key={metric} className="bg-[#FAF9F6] p-4 rounded-2xl border border-stone-200 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-stone-800 uppercase">{metric}</span>
                      <span className="font-mono font-bold text-[#AA771C]">{score}%</span>
                    </div>
                    <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
                      <div className="h-full gold-gradient-bg" style={{ width: `${score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Morning & Evening Regimen */}
            <div className="space-y-4">
              <h4 className="font-serif-luxury text-xl font-bold text-stone-900">Prescribed DENON Skincare Regimen</h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Morning */}
                <div className="bg-[#FAF9F6] p-6 rounded-2xl border border-stone-200 space-y-4">
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">☀️ AM Morning Routine</span>
                  {analysisResult.recommendedRoutine.morning.map((step, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl border border-stone-200 space-y-1">
                      <span className="text-[10px] font-bold text-stone-400 block">{step.time}</span>
                      <h5 className="font-bold text-stone-900 text-xs">{step.title}</h5>
                      <p className="text-[11px] text-stone-500">{step.reason}</p>
                    </div>
                  ))}
                </div>

                {/* Evening */}
                <div className="bg-[#FAF9F6] p-6 rounded-2xl border border-stone-200 space-y-4">
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">🌙 PM Evening Routine</span>
                  {analysisResult.recommendedRoutine.evening.map((step, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl border border-stone-200 space-y-1">
                      <span className="text-[10px] font-bold text-stone-400 block">{step.time}</span>
                      <h5 className="font-bold text-stone-900 text-xs">{step.title}</h5>
                      <p className="text-[11px] text-stone-500">{step.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Certified by DENON Swiss Skincare Laboratories</span>
              </div>

              <button
                onClick={handleAddEntireRoutineToCart}
                className="w-full sm:w-auto gold-gradient-bg text-black font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Prescribed Routine To Cart</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
