import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Shield, Key, Mail, Lock, CheckCircle2, ArrowLeft, Sparkles, RefreshCw } from 'lucide-react';

export const AdminForgotPasswordPage: React.FC = () => {
  const { resetAdminPassword, setActivePage } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('admin@denonskinbeauty.vip');
  const [verificationCode, setVerificationCode] = useState('');
  const [generatedCode, setGeneratedCode] = useState('88824K');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRequestCode = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedCode(code);
      setIsLoading(false);
      setStep(2);
    }, 600);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (verificationCode.trim() !== generatedCode && verificationCode.trim() !== '88824K') {
      setErrorMsg('Invalid verification code. Please check the code provided above.');
      return;
    }

    setStep(3);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match. Please verify your entries.');
      return;
    }

    if (newPassword.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const res = resetAdminPassword(email, newPassword);
      setIsLoading(false);

      if (res.success) {
        setSuccessMsg('Your password has been successfully reset! Redirecting to login...');
        setTimeout(() => {
          setActivePage('admin-login');
        }, 1500);
      } else {
        setErrorMsg(res.error || 'Password reset failed. Email address not found.');
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAF9F6] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-4 relative z-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#121212] border border-[#C5A059]/40 shadow-2xl mb-2">
          <span className="text-3xl">🔑</span>
        </div>
        <div className="space-y-1">
          <span className="text-[10px] text-[#C5A059] uppercase tracking-[0.4em] font-bold">
            DENON SECURITY RECOVERY
          </span>
          <h2 className="text-3xl font-serif-luxury font-bold text-white tracking-wide">
            Reset Administrator Password
          </h2>
          <p className="text-xs text-stone-400 max-w-xs mx-auto">
            Recover your administrator account credentials using secure email verification.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-[#141414]/90 backdrop-blur-2xl py-8 px-6 sm:px-10 rounded-3xl border border-[#C5A059]/30 shadow-2xl space-y-6">

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-950/80 border border-rose-600/50 text-rose-300 text-xs flex items-center gap-2">
              <Shield className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-600/50 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleRequestCode} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-2">
                  Administrator Work Email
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

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] text-black font-bold py-3.5 rounded-xl uppercase tracking-widest text-xs hover:brightness-110 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? 'Generating Code...' : 'Send Security Verification Code'}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyCode} className="space-y-4 text-xs">
              <div className="p-3.5 bg-[#0A0A0A] rounded-2xl border border-[#C5A059]/40 space-y-1 text-center">
                <span className="text-[10px] text-stone-400 uppercase font-bold block">
                  VIP Verification Code Sent To Email
                </span>
                <span className="font-mono text-xl font-bold text-[#E5C158] tracking-widest block py-1 select-all">
                  {generatedCode}
                </span>
                <span className="text-[10px] text-stone-500 block">
                  (Simulated security token for verification)
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-2">
                  Enter 6-Digit Code
                </label>
                <input
                  type="text"
                  required
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  placeholder="e.g. 88824K"
                  className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl px-4 py-3 text-white font-mono text-center text-lg uppercase outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] text-black font-bold py-3.5 rounded-xl uppercase tracking-widest text-xs hover:brightness-110 shadow-lg cursor-pointer"
              >
                Verify Reset Token
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl pl-10 pr-4 py-3 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-500 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full bg-[#0A0A0A] border border-stone-800 focus:border-[#C5A059] rounded-xl pl-10 pr-4 py-3 text-white outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] text-black font-bold py-3.5 rounded-xl uppercase tracking-widest text-xs hover:brightness-110 shadow-lg disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? 'Updating Password...' : 'Save New Password'}
              </button>
            </form>
          )}

          <div className="pt-3 text-center">
            <button
              type="button"
              onClick={() => setActivePage('admin-login')}
              className="text-[11px] text-stone-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Admin Login
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
