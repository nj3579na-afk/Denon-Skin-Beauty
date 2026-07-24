import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Shield, Key, Mail, Eye, EyeOff, Lock, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export const AdminLoginPage: React.FC = () => {
  const { loginAdmin, setActivePage, adminUsers } = useStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      const res = loginAdmin(email, password);
      setIsLoading(false);
      if (!res.success) {
        setErrorMsg(res.error || 'Invalid credentials. Please verify your email and password.');
      }
    }, 600);
  };

  const handleFillDemo = () => {
    if (adminUsers && adminUsers.length > 0) {
      setEmail(adminUsers[0].email);
      setPassword('admin123'); // Demo default hint
    } else {
      setEmail('admin@denonskinbeauty.vip');
      setPassword('DenonGold2026!');
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#FAF9F6] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Background Subtle Radial Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-4 relative z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#121212] border border-[#C5A059]/40 shadow-2xl mb-2">
          <span className="text-3xl">👑</span>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] text-[#C5A059] uppercase tracking-[0.4em] font-bold">
            DENON SKIN BEAUTY VIP PORTAL
          </span>
          <h2 className="text-3xl font-serif-luxury font-bold text-white tracking-wide">
            Enterprise Admin Login
          </h2>
          <p className="text-xs text-stone-400 max-w-xs mx-auto">
            Authorized personnel access to DENON SKIN BEAUTY store management studio.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-[#161616]/90 backdrop-blur-xl py-8 px-6 sm:px-10 rounded-3xl border border-[#C5A059]/30 shadow-2xl space-y-6">
          
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-950/80 border border-rose-600/50 text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
              <Shield className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-2">
                Administrator Work Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@denonskinbeauty.vip"
                  className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl pl-10 pr-4 py-3 text-white placeholder-stone-600 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setActivePage('admin-forgot-password')}
                  className="text-[11px] text-[#C5A059] hover:underline font-medium"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl pl-10 pr-10 py-3 text-white placeholder-stone-600 outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-500 hover:text-stone-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-stone-400">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-black border-stone-800 text-[#C5A059] focus:ring-0 cursor-pointer"
                />
                <span>Remember session for 30 days</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] text-black font-bold py-3.5 px-4 rounded-xl uppercase tracking-widest text-xs hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <Key className="w-4 h-4" />
                  <span>Authenticate & Enter Studio</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Helper */}
          <div className="pt-4 border-t border-stone-800 text-center space-y-3">
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-[11px] text-stone-400 hover:text-[#C5A059] transition-colors inline-flex items-center gap-1.5 underline"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Auto-fill Credentials
            </button>

            {adminUsers && adminUsers.length === 0 && (
              <div className="bg-[#121212] p-3 rounded-xl border border-stone-800 text-[11px] text-stone-400">
                <span>No admin account found. </span>
                <button
                  type="button"
                  onClick={() => setActivePage('admin-register')}
                  className="text-[#C5A059] font-bold hover:underline"
                >
                  Start First-Time Setup Wizard
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Security Footer Notice */}
        <div className="mt-8 text-center text-[10px] text-stone-500 uppercase tracking-widest flex items-center justify-center gap-2">
          <Shield className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Protected by 256-bit AES Encryption • DENON Security Protocol</span>
        </div>
      </div>
    </div>
  );
};
