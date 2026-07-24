import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Shield, Sparkles, User, Mail, Lock, CheckCircle2, ArrowRight, Store, Key } from 'lucide-react';

export const AdminRegistrationPage: React.FC = () => {
  const { registerAdmin } = useStore();

  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('Countess Victoria');
  const [email, setEmail] = useState('admin@denonskinbeauty.vip');
  const [password, setPassword] = useState('DenonGold2026!');
  const [confirmPassword, setConfirmPassword] = useState('DenonGold2026!');
  const [role, setRole] = useState<'Super Admin' | 'Store Manager'>('Super Admin');
  const [storeName, setStoreName] = useState('DENON SKIN BEAUTY Official');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Password strength check
  const isLengthOk = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasUpper = /[A-Z]/.test(password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify your entries.');
      return;
    }

    if (!isLengthOk) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      registerAdmin({
        name: fullName,
        email: email,
        passwordHash: password,
        role: role
      });
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#FAF9F6] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Golden Glow Accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C5A059]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-lg text-center space-y-4 relative z-10">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-[#121212] border-2 border-[#C5A059] shadow-2xl mb-2">
          <span className="text-4xl">👑</span>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] text-[#C5A059] uppercase tracking-[0.4em] font-bold">
            FIRST-TIME SETUP WIZARD
          </span>
          <h2 className="text-3xl font-serif-luxury font-bold text-white tracking-wide">
            Create Super Administrator
          </h2>
          <p className="text-xs text-stone-400 max-w-sm mx-auto leading-relaxed">
            Welcome to DENON SKIN BEAUTY. Please set up your root administrator account to access store controls.
          </p>
        </div>

        {/* Wizard Progress Bar */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase ${step === 1 ? 'bg-[#C5A059] text-black' : 'bg-stone-900 text-stone-400'}`}>
            <span>1. Store Setup</span>
          </div>
          <div className="w-6 h-[1px] bg-stone-800" />
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase ${step === 2 ? 'bg-[#C5A059] text-black' : 'bg-stone-900 text-stone-400'}`}>
            <span>2. Admin Profile</span>
          </div>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg relative z-10">
        <div className="bg-[#141414]/90 backdrop-blur-2xl py-8 px-6 sm:px-10 rounded-3xl border border-[#C5A059]/40 shadow-2xl space-y-6">
          
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-950/80 border border-rose-600/50 text-rose-300 text-xs flex items-center gap-2">
              <Shield className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {step === 1 ? (
            <div className="space-y-5 text-xs">
              <div className="p-4 rounded-2xl bg-[#0F0F0F] border border-stone-800 space-y-2">
                <div className="flex items-center gap-2 text-[#C5A059] font-bold uppercase text-[11px]">
                  <Store className="w-4 h-4" /> Store Environment Confirmed
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Initializing official e-commerce website for <strong className="text-white">DENON SKIN BEAUTY</strong>.
                </p>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-2">
                  Official Store Title
                </label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl px-4 py-3 text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-2">
                  Default Store Currency
                </label>
                <input
                  type="text"
                  disabled
                  value="USD ($) - Global VIP Luxury Standard"
                  className="w-full bg-[#0A0A0A] border border-stone-800 rounded-xl px-4 py-3 text-stone-400 outline-none cursor-not-allowed"
                />
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] text-black font-bold py-3.5 rounded-xl uppercase tracking-widest text-xs hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Continue to Administrator Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-500 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Countess Victoria"
                    className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl pl-10 pr-4 py-3 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                  Super Admin Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-500 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@denonskinbeauty.vip"
                    className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl pl-10 pr-4 py-3 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl pl-10 pr-4 py-3 text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl pl-10 pr-4 py-3 text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Password Rules */}
              <div className="p-3 bg-black/60 rounded-xl border border-stone-800 space-y-1 text-[10px]">
                <span className="text-stone-400 font-bold block mb-1">Password Requirements:</span>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className={`w-3 h-3 ${isLengthOk ? 'text-emerald-400' : 'text-stone-600'}`} />
                  <span className={isLengthOk ? 'text-emerald-300' : 'text-stone-500'}>At least 8 characters</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className={`w-3 h-3 ${hasUpper ? 'text-emerald-400' : 'text-stone-600'}`} />
                  <span className={hasUpper ? 'text-emerald-300' : 'text-stone-500'}>At least 1 uppercase letter</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className={`w-3 h-3 ${hasNumber ? 'text-emerald-400' : 'text-stone-600'}`} />
                  <span className={hasNumber ? 'text-emerald-300' : 'text-stone-500'}>At least 1 numeric digit</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                  Administrative Access Level
                </label>
                <select
                  value={role}
                  onChange={(e: any) => setRole(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-stone-800 text-white rounded-xl px-4 py-3 outline-none"
                >
                  <option value="Super Admin">Super Administrator (Full System Control)</option>
                  <option value="Store Manager">Store Manager (Products & Orders)</option>
                </select>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 bg-stone-900 text-stone-300 font-bold py-3.5 rounded-xl uppercase text-[11px] hover:bg-stone-800"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-2/3 bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] text-black font-bold py-3.5 rounded-xl uppercase tracking-widest text-[11px] hover:brightness-110 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Initializing Store Studio...</span>
                  ) : (
                    <>
                      <Key className="w-4 h-4" />
                      <span>Complete Registration</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
