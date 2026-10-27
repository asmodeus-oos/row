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
    setAdminAuthModalOpen
  } = useRawiya();
  const isAr = locale === 'ar';

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  
  // Sign In State
  const [loginIdentifier, setLoginIdentifier] = useState('tarek.shennawy@gmail.com');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  
  // Sign Up State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+20 10 ');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      const ok = customerLogin(loginIdentifier, loginPassword);
      setIsSubmitting(false);
      if (ok) {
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
        setErrorMsg(isAr ? 'بيانات الدخول غير صحيحة' : 'Invalid login credentials');
      }
    }, 400);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg(isAr ? 'يرجى استكمال الحقول المطلوبة' : 'Please fill all required fields');
      return;
    }
    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      customerSignup({
        name,
        email,
        phone,
        address: address.trim() || undefined
      });
      setIsSubmitting(false);
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
        });
      } catch {}
      onClose();
    }, 500);
  };

  const fillQuickDemo = () => {
    setMode('signin');
    setLoginIdentifier('tarek.shennawy@gmail.com');
    setLoginPassword('••••••••');
    customerLogin('tarek.shennawy@gmail.com');
    try {
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
      });
    } catch {}
    onClose();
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

                {/* Quick Demo Pill */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={fillQuickDemo}
                    className="w-full py-2.5 px-4 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--foreground)] hover:text-[var(--card-white)] text-[var(--foreground)] text-xs font-extrabold flex items-center justify-center gap-2 transition"
                  >
                    <span>⚡ {isAr ? 'دخول فوري كضيف تجريبي (طارق الشناوي)' : 'One-Click Demo Guest (Tarek El-Shennawy)'}</span>
                  </button>
                </div>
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
