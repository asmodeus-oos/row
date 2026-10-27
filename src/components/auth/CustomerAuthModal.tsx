'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { 
  User, 
  Mail, 
  Lock, 
  Phone, 
  MapPin, 
  Sparkles, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  ShieldCheck,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { supabase } from '@/lib/supabase';

interface CustomerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomerAuthModal: React.FC<CustomerAuthModalProps> = ({ isOpen, onClose }) => {
  const { 
    locale, 
    customerLogin, 
    customerSignup, 
    currentCustomer, 
    customerLogout,
    setAdminAuthModalOpen,
    oauthNotice,
    clearOAuthNotice,
  } = useRawiya();
  const isAr = locale === 'ar';

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  
  // Sign In State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Sign Up State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+20 10 ');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle incoming OAuth notices (e.g. user tried 3rd party without registering first)
  React.useEffect(() => {
    if (oauthNotice) {
      setMode('signup');
      if (oauthNotice.name) setName(oauthNotice.name);
      if (oauthNotice.email) setEmail(oauthNotice.email);
      if (oauthNotice.error) setErrorMsg(oauthNotice.error);
      clearOAuthNotice();
    }
  }, [oauthNotice, clearOAuthNotice]);

  if (!isOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const res = await customerLogin(loginIdentifier, loginPassword);
    setIsSubmitting(false);
    if (res.success) {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
        });
      } catch {}
      onClose();
    } else {
      setErrorMsg(res.error || (isAr ? 'بيانات الدخول غير صحيحة' : 'Invalid login credentials'));
      if (res.mustSignUp) {
        if (loginIdentifier.includes('@')) {
          setEmail(loginIdentifier);
        } else if (loginIdentifier.trim()) {
          setPhone(loginIdentifier);
        }
        setMode('signup');
      }
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !password.trim()) {
      setErrorMsg(isAr ? 'يرجى استكمال الحقول المطلوبة' : 'Please fill all required fields');
      return;
    }
    setIsSubmitting(true);
    setErrorMsg('');

    const res = await customerSignup({
      name,
      email,
      phone,
      password,
      address: address.trim() || undefined
    });
    setIsSubmitting(false);
    if (res.success) {
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
        });
      } catch {}
      onClose();
    } else {
      setErrorMsg(res.error || (isAr ? 'تعذر إنشاء الحساب' : 'Failed to create account'));
    }
  };

  const handleOAuthLogin = async (provider: 'google' | 'github' | 'apple') => {
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const redirectUrl = typeof window !== 'undefined' ? `${window.location.origin}/` : undefined;
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: redirectUrl,
        },
      });
      if (error) {
        setIsSubmitting(false);
        setErrorMsg(isAr ? `تنبيه: مزود ${provider} يحتاج تفعيل في Supabase Console > Authentication > Providers` : `${provider} OAuth requires activation in Supabase Console > Authentication > Providers: ${error.message}`);
      }
    } catch (e: any) {
      setIsSubmitting(false);
      setErrorMsg(e.message || 'OAuth error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-[var(--card-white)] text-[var(--foreground)] rounded-[44px] p-6 sm:p-10 shadow-plush-modal space-y-6 border border-[var(--foreground)]/5 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 end-6 w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 active:scale-95 transition shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Branding Header */}
        <div className="text-center space-y-2 pt-1">
          <div className="w-16 h-16 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 mx-auto flex items-center justify-center shadow-inner">
            <User className="w-8 h-8 stroke-[2]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--foreground)]">
            {isAr ? 'بوابة ضيوف الراوية' : 'Rawiya Guest Portal'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 max-w-sm mx-auto leading-relaxed">
            {isAr 
              ? 'سجل دخولك لتتبع طلباتك، جمع نقاط الولاء الملكية، والاستمتاع بتجربة الضيافة المصرية الفاخرة.'
              : 'Sign in to track live orders, earn royal loyalty points, and savor heirloom Egyptian dining.'}
          </p>
        </div>

        {/* If user is already logged in, show current status with Logout option */}
        {currentCustomer ? (
          <div className="p-6 rounded-[32px] bg-[var(--secondary-color)]/60 space-y-4 text-center">
            <div className="w-16 h-16 rounded-full mx-auto overflow-hidden ring-4 ring-[var(--foreground)]/10">
              <img 
                src={currentCustomer.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'} 
                alt={currentCustomer.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-lg font-black text-[var(--foreground)]">{currentCustomer.name}</div>
              <div className="text-xs text-[var(--foreground)]/60 font-mono mt-0.5">{currentCustomer.phone} • {currentCustomer.email}</div>
            </div>
            
            <div className="flex items-center justify-center gap-3 py-1">
              <span className="px-3.5 py-1.5 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] font-extrabold text-xs flex items-center gap-1.5 shadow-xs">
                <Award className="w-4 h-4" />
                <span>{currentCustomer.savedLoyaltyPoints} {isAr ? 'نقطة ولاء' : 'Loyalty Pts'}</span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                <span>{isAr ? 'حساب موثق ✓' : 'Verified Guest'}</span>
              </span>
            </div>

            <button
              onClick={() => {
                customerLogout();
                onClose();
              }}
              className="w-full h-12 rounded-full bg-stone-900 dark:bg-stone-800 text-stone-200 hover:text-white font-bold text-xs shadow-sm transition"
            >
              {isAr ? 'تسجيل الخروج من الحساب' : 'Sign Out of Account'}
            </button>
          </div>
        ) : (
          <>
            {/* Tab Switcher: Sign In vs Sign Up */}
            <div className="p-1.5 rounded-full bg-[var(--secondary-color)] flex items-center shadow-inner">
              <button
                type="button"
                onClick={() => { setMode('signin'); setErrorMsg(''); }}
                className={`flex-1 py-3 rounded-full text-xs font-black transition-all ${
                  mode === 'signin'
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-md scale-[1.02]'
                    : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
                }`}
              >
                {isAr ? 'تسجيل الدخول' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={() => { setMode('signup'); setErrorMsg(''); }}
                className={`flex-1 py-3 rounded-full text-xs font-black transition-all ${
                  mode === 'signup'
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-md scale-[1.02]'
                    : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
                }`}
              >
                {isAr ? 'حساب جديد (تسجيل)' : 'Create Account'}
              </button>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-500/15 text-rose-500 text-xs font-bold text-center">
                {errorMsg}
              </div>
            )}

            {mode === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="p-3 rounded-2xl bg-[var(--secondary-color)]/70 text-center text-xs text-[var(--foreground)]/80 flex items-center justify-between gap-2 border border-[var(--foreground)]/5">
                  <span className="text-[11px] font-medium">
                    {isAr ? 'ضيف جديد؟ لا يمكنك تسجيل الدخول دون حساب مسبق.' : 'New guest? You must sign up first before signing in.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => { setMode('signup'); setErrorMsg(''); }}
                    className="font-bold underline text-[var(--foreground)] hover:opacity-80 shrink-0 text-xs"
                  >
                    {isAr ? 'أنشئ حسابك الآن' : 'Sign Up First'}
                  </button>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1.5">
                    {isAr ? 'البريد الإلكتروني أو رقم المحمول' : 'Email or Egyptian Mobile'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      placeholder={isAr ? 'name@domain.com أو +20 1X...' : 'Email or +20 1X...'}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--foreground)] border-0"
                    />
                    <Mail className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1.5">
                    {isAr ? 'كلمة المرور' : 'Password'}
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--foreground)] border-0"
                    />
                    <Lock className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 border-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSubmitting ? (isAr ? 'جاري الدخول...' : 'Signing In...') : (isAr ? 'دخول لحسابي' : 'Sign In')}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'الاسم الكريم بالكامل' : 'Full Name'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isAr ? 'مثال: أحمد عبد الرحمن' : 'e.g. Ahmed Abdelrahman'}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0 focus:ring-2 focus:ring-[var(--foreground)]"
                    />
                    <User className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                      {isAr ? 'رقم المحمول المصري' : 'Egyptian Mobile'}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+20 1X XXXX XXXX"
                        className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-mono font-semibold text-[var(--foreground)] border-0"
                      />
                      <Phone className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                      {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="guest@domain.eg"
                        className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                      />
                      <Mail className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'كلمة المرور' : 'Password'}
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                    />
                    <Lock className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'عنوان التوصيل المفضل (اختياري)' : 'Default Delivery Address (Optional)'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={isAr ? 'حي الزمالك - شارع حسن صبري...' : 'Zamalek - Hassan Sabry St...'}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                    />
                    <MapPin className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                  </div>
                </div>

                {/* Loyalty Bonus Banner */}
                <div className="p-3.5 rounded-2xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs flex items-center gap-3">
                  <Award className="w-5 h-5 text-[var(--foreground)] shrink-0" />
                  <span className="text-[11px] text-[var(--foreground)]/80">
                    {isAr 
                      ? 'مكافأة فورية: تحصل على 50 نقطة ولاء مجانية فور إتمام التسجيل!'
                      : 'Welcome Gift: Receive 50 complimentary loyalty points upon registration!'}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 border-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSubmitting ? (isAr ? 'جاري إنشاء الحساب...' : 'Creating Account...') : (isAr ? 'تأكيد التسجيل وبدء التجربة' : 'Create Account & Begin')}</span>
                </button>
              </form>
            )}

            {/* OAuth Social Login Section */}
            <div className="space-y-3 pt-2">
              <div className="relative flex items-center justify-center">
                <div className="border-t border-[var(--foreground)]/10 w-full" />
                <span className="bg-[var(--card-white)] px-3 text-[10px] font-black text-[var(--foreground)]/50 uppercase tracking-wider text-center absolute">
                  {mode === 'signin' 
                    ? (isAr ? 'الدخول بحساب مسجل مسبقاً عبر' : 'SIGN IN (REGISTERED ONLY) VIA')
                    : (isAr ? 'أو التسجيل السريع عبر' : 'OR QUICK SIGN UP WITH')}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {/* Google */}
                <button
                  type="button"
                  onClick={() => handleOAuthLogin('google')}
                  disabled={isSubmitting}
                  className="h-11 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--foreground)] hover:text-[var(--card-white)] text-[var(--foreground)] text-xs font-bold flex items-center justify-center gap-2 transition border border-[var(--foreground)]/5 shadow-2xs active:scale-95"
                  title="Google"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span className="font-bold">Google</span>
                </button>

                {/* GitHub */}
                <button
                  type="button"
                  onClick={() => handleOAuthLogin('github')}
                  disabled={isSubmitting}
                  className="h-11 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--foreground)] hover:text-[var(--card-white)] text-[var(--foreground)] text-xs font-bold flex items-center justify-center gap-2 transition border border-[var(--foreground)]/5 shadow-2xs active:scale-95"
                  title="GitHub"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span className="font-bold">GitHub</span>
                </button>

                {/* Apple */}
                <button
                  type="button"
                  onClick={() => handleOAuthLogin('apple')}
                  disabled={isSubmitting}
                  className="h-11 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--foreground)] hover:text-[var(--card-white)] text-[var(--foreground)] text-xs font-bold flex items-center justify-center gap-2 transition border border-[var(--foreground)]/5 shadow-2xs active:scale-95"
                  title="Apple"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.98.6-2.61 1.35-.56.65-.95 1.7-0.82 2.72 1 .08 2-.57 2.5-1.22z" />
                  </svg>
                  <span className="font-bold">Apple</span>
                </button>
              </div>

              {mode === 'signin' && (
                <p className="text-[10px] text-center text-[var(--foreground)]/50 pt-0.5">
                  {isAr 
                    ? 'تنبيه: يتطلب النظام إنشاء حساب أولاً قبل إمكانية تسجيل الدخول بأي وسيلة.' 
                    : 'Notice: Registration is mandatory before signing in with any method.'}
                </p>
              )}
            </div>

            {/* Discreet Staff Portal Link */}
            <div className="pt-4 mt-2 border-t border-[var(--foreground)]/10 text-center">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setAdminAuthModalOpen(true);
                }}
                className="text-xs font-semibold text-[var(--foreground)]/60 hover:text-[var(--foreground)] inline-flex items-center gap-1.5 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--foreground)]" />
                <span>
                  {isAr ? 'عضو في كادر المطبخ أو الإدارة؟ الدخول لبوابة الإدارة' : 'Restaurant staff or chef? Staff Portal'}
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
