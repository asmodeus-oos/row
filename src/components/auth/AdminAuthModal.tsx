'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { AdminUser } from '@/types/rawiya';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  User, 
  Building2, 
  KeyRound, 
  X, 
  Sparkles, 
  CheckCircle2,
  AlertCircle,
  Briefcase
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ isOpen, onClose }) => {
  const { 
    locale, 
    currentUser, 
    loginAsAdmin, 
    adminSignup, 
    adminLogout, 
    setCurrentSurface,
    activeBranch 
  } = useRawiya();
  const isAr = locale === 'ar';

  const [tab, setTab] = useState<'signin' | 'signup'>('signin');

  // Sign In State
  const [selectedRole, setSelectedRole] = useState<AdminUser['role']>('executive_chef');
  const [email, setEmail] = useState('chef.mahmoud@rawiya.eg');
  const [password, setPassword] = useState('••••••••••••');

  // Sign Up State
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<AdminUser['role']>('executive_chef');
  const [newStaffBranch, setNewStaffBranch] = useState(activeBranch.id);
  const [adminAuthCode, setAdminAuthCode] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      loginAsAdmin(selectedRole);
      setIsSubmitting(false);
      try {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.5 },
          colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
        });
      } catch {}
      setCurrentSurface('admin');
      onClose();
    }, 400);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffEmail.trim()) {
      setErrorMsg(isAr ? 'يرجى إدخال اسم الكادر الإداري وبريده المهني' : 'Please provide staff name and work email');
      return;
    }
    // Check Authorization Passkey
    if (adminAuthCode.trim() !== 'RAWIYA2026' && adminAuthCode.trim() !== 'EGYPT2026' && adminAuthCode.trim() !== 'ADMIN') {
      setErrorMsg(isAr ? 'رمز التفويض الإداري غير صحيح (جرّب RAWIYA2026)' : 'Invalid staff authorization key (try RAWIYA2026)');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    setTimeout(() => {
      adminSignup({
        name: newStaffName,
        email: newStaffEmail,
        role: newStaffRole,
        branchId: newStaffBranch,
      });
      setIsSubmitting(false);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.5 },
          colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
        });
      } catch {}
      setCurrentSurface('admin');
      onClose();
    }, 500);
  };

  const setRoleQuickPreset = (role: AdminUser['role']) => {
    setSelectedRole(role);
    if (role === 'executive_chef') {
      setEmail('chef.mahmoud@rawiya.eg');
    } else if (role === 'manager') {
      setEmail('gm.mansour@rawiya.eg');
    } else {
      setEmail('inventory.lead@rawiya.eg');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-[var(--card-white)] text-[var(--foreground)] rounded-[44px] p-6 sm:p-10 shadow-plush-modal space-y-6 border border-[var(--foreground)]/5 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 end-6 w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 active:scale-95 transition shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Branding Header */}
        <div className="text-center space-y-2 pt-1">
          <div className="w-16 h-16 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 mx-auto flex items-center justify-center shadow-inner">
            <ShieldCheck className="w-8 h-8 stroke-[2.2]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--foreground)]">
            {isAr ? 'بوابة إدارة مطاعم راوية' : 'Rawiya Admin & Staff Portal'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 max-w-xs mx-auto leading-relaxed">
            {isAr 
              ? 'بوابة آمنة ومخصصة للشيف التنفيذي، إدارة الفروع، ومراقبي المخزون والتموين.'
              : 'Secure access for Executive Chefs, GMs, and Inventory Controllers.'}
          </p>
        </div>

        {/* If Admin is logged in */}
        {currentUser ? (
          <div className="p-6 rounded-[32px] bg-[var(--secondary-color)]/60 space-y-4 text-center">
            <div className="w-16 h-16 rounded-full mx-auto overflow-hidden ring-4 ring-[var(--foreground)]/10">
              <img 
                src={currentUser.avatar || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=120'} 
                alt={currentUser.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-lg font-black text-[var(--foreground)]">{currentUser.name}</div>
              <div className="text-xs text-[var(--foreground)]/60 font-mono mt-0.5">{currentUser.email}</div>
              <div className="inline-block mt-2 px-3.5 py-1 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] font-bold text-xs uppercase tracking-wider">
                {currentUser.role.replace('_', ' ')}
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setCurrentSurface('admin');
                  onClose();
                }}
                className="flex-1 h-12 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-xs shadow-md transition"
              >
                {isAr ? 'فتح لوحة التحكم' : 'Open Admin Dashboard'}
              </button>
              <button
                type="button"
                onClick={() => {
                  adminLogout();
                  setCurrentSurface('customer');
                  onClose();
                }}
                className="h-12 px-6 rounded-full bg-stone-900 dark:bg-stone-800 text-stone-200 hover:text-white font-bold text-xs transition"
              >
                {isAr ? 'تسجيل الخروج' : 'Sign Out'}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Tab Selection */}
            <div className="p-1.5 rounded-full bg-[var(--secondary-color)] flex items-center shadow-inner">
              <button
                type="button"
                onClick={() => { setTab('signin'); setErrorMsg(''); }}
                className={`flex-1 py-3 rounded-full text-xs font-black transition-all ${
                  tab === 'signin'
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-md scale-[1.02]'
                    : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
                }`}
              >
                {isAr ? 'دخول الإدارة' : 'Admin Sign In'}
              </button>
              <button
                type="button"
                onClick={() => { setTab('signup'); setErrorMsg(''); }}
                className={`flex-1 py-3 rounded-full text-xs font-black transition-all ${
                  tab === 'signup'
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-md scale-[1.02]'
                    : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
                }`}
              >
                {isAr ? 'تسجيل كادر إداري' : 'Register New Staff'}
              </button>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-500/15 text-rose-500 text-xs font-bold text-center">
                {errorMsg}
              </div>
            )}

            {tab === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                {/* Role Switcher Pills */}
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1.5">
                    {isAr ? 'الدور القيادي المطلوب' : 'Administrative Role'}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-[var(--secondary-color)]">
                    <button
                      type="button"
                      onClick={() => setRoleQuickPreset('executive_chef')}
                      className={`py-2 px-2 rounded-full text-[11px] font-black transition-all truncate ${
                        selectedRole === 'executive_chef'
                          ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm'
                          : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
                      }`}
                    >
                      {isAr ? 'الشيف التنفيذي' : 'Executive Chef'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRoleQuickPreset('manager')}
                      className={`py-2 px-2 rounded-full text-[11px] font-black transition-all truncate ${
                        selectedRole === 'manager'
                          ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm'
                          : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
                      }`}
                    >
                      {isAr ? 'مدير العمليات' : 'General Manager'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRoleQuickPreset('inventory_controller')}
                      className={`py-2 px-2 rounded-full text-[11px] font-black transition-all truncate ${
                        selectedRole === 'inventory_controller'
                          ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm'
                          : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
                      }`}
                    >
                      {isAr ? 'مسؤول التموين' : 'Inventory Lead'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'البريد المهني المعتمد' : 'Work Email'}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0 focus:ring-2 focus:ring-[var(--foreground)]"
                    />
                    <Mail className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'رمز الحماية / كلمة المرور' : 'Password'}
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0 focus:ring-2 focus:ring-[var(--foreground)]"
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
                  <span>{isSubmitting ? (isAr ? 'جاري التحقق...' : 'Authenticating...') : (isAr ? 'دخول لوحة التحكم' : 'Sign In as Admin')}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'اسم الشيف أو المدير' : 'Staff Member Name'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={newStaffName}
                      onChange={(e) => setNewStaffName(e.target.value)}
                      placeholder={isAr ? 'مثال: شيف أحمد الشربيني' : 'e.g. Chef Ahmed El-Sherbini'}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0 focus:ring-2 focus:ring-[var(--foreground)]"
                    />
                    <User className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'البريد المهني (@rawiya.eg)' : 'Staff Email (@rawiya.eg)'}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      value={newStaffEmail}
                      onChange={(e) => setNewStaffEmail(e.target.value)}
                      placeholder="staff@rawiya.eg"
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0 focus:ring-2 focus:ring-[var(--foreground)]"
                    />
                    <Mail className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                      {isAr ? 'المسمى الإداري' : 'Role'}
                    </label>
                    <select
                      value={newStaffRole}
                      onChange={(e) => setNewStaffRole(e.target.value as AdminUser['role'])}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-4 text-xs font-semibold text-[var(--foreground)] border-0"
                    >
                      <option value="executive_chef">{isAr ? 'الشيف التنفيذي' : 'Executive Chef'}</option>
                      <option value="manager">{isAr ? 'مدير العمليات (GM)' : 'General Manager'}</option>
                      <option value="inventory_controller">{isAr ? 'مسؤول التموين والمخزون' : 'Inventory Controller'}</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                      {isAr ? 'الفرع التابع له' : 'Assigned Branch'}
                    </label>
                    <select
                      value={newStaffBranch}
                      onChange={(e) => setNewStaffBranch(e.target.value)}
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-4 text-xs font-semibold text-[var(--foreground)] border-0"
                    >
                      <option value="branch-zamalek">{isAr ? 'قصر النيل - الزمالك' : 'Zamalek Nile Palace'}</option>
                      <option value="branch-new-cairo">{isAr ? 'التجمع الخامس' : 'New Cairo'}</option>
                      <option value="branch-sheikh-zayed">{isAr ? 'أركان بلازا - زايد' : 'Arkan Plaza Sheikh Zayed'}</option>
                      <option value="branch-alexandria">{isAr ? 'ستانلي - الإسكندرية' : 'Stanley Alexandria'}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'كود التفويض الإداري (Staff Authorization Key)' : 'Staff Authorization Key'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={adminAuthCode}
                      onChange={(e) => setAdminAuthCode(e.target.value)}
                      placeholder="e.g. RAWIYA2026"
                      className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-mono font-semibold text-[var(--foreground)] border-0 focus:ring-2 focus:ring-[var(--foreground)]"
                    />
                    <KeyRound className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)] pointer-events-none" />
                  </div>
                  <span className="text-[10px] text-[var(--foreground)]/50 block mt-1">
                    {isAr ? 'كود التجربة المعتمد: RAWIYA2026' : 'Demo authorization key: RAWIYA2026'}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2 border-0"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSubmitting ? (isAr ? 'جاري الاعتماد...' : 'Authorizing...') : (isAr ? 'اعتماد كادر إداري جديد' : 'Authorize & Register Staff')}</span>
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
