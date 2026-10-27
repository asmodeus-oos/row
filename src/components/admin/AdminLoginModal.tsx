'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { Lock, ShieldCheck, UserCheck, X, Sparkles } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose }) => {
  const { loginAsAdmin, locale } = useRawiya();
  const isAr = locale === 'ar';

  const [email, setEmail] = useState('chef.abdullah@rawiya.sa');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedRole, setSelectedRole] = useState<'executive_chef' | 'manager'>('executive_chef');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsAdmin(selectedRole);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fade-in">
      <div 
        className="relative w-full max-w-md bg-[var(--card-white)] text-[var(--foreground)] rounded-[44px] p-8 sm:p-10 shadow-plush-modal space-y-6 border border-[var(--foreground)]/5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 end-6 w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 active:scale-95 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 text-center pt-2">
          <div className="w-16 h-16 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] mx-auto flex items-center justify-center shadow-inner">
            <ShieldCheck className="w-8 h-8 stroke-[2]" />
          </div>
          <h2 className="text-2xl font-black text-[var(--foreground)]">
            {isAr ? 'بوابة إدارة راوية المعتمدة' : 'Rawiya Administrative Portal'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 max-w-xs mx-auto">
            {isAr 
              ? 'تسجيل الدخول المخصص للطهاة التنفيذيين ومدراء الفروع لإدارة المنتجات والمخزون.'
              : 'Authorized sign-in for Executive Chefs & GMs managing inventory, 86-matrix, and orders.'}
          </p>
        </div>

        {/* Role Quick Selection Pills */}
        <div className="p-1 rounded-full bg-[var(--secondary-color)] flex items-center">
          <button
            type="button"
            onClick={() => {
              setSelectedRole('executive_chef');
              setEmail('chef.abdullah@rawiya.sa');
            }}
            className={`flex-1 py-2.5 rounded-full text-xs font-bold transition-all ${
              selectedRole === 'executive_chef'
                ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm'
                : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
            }`}
          >
            {isAr ? 'الشيف التنفيذي' : 'Executive Chef'}
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedRole('manager');
              setEmail('gm.mansour@rawiya.sa');
            }}
            className={`flex-1 py-2.5 rounded-full text-xs font-bold transition-all ${
              selectedRole === 'manager'
                ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm'
                : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
            }`}
          >
            {isAr ? 'مدير العمليات' : 'General Manager'}
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
              {isAr ? 'البريد الإلكتروني المهني' : 'Work Email'}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--foreground)] border-0"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
              {isAr ? 'كلمة المرور المشفرة' : 'Password'}
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--foreground)] border-0"
            />
          </div>

          <button
            type="submit"
            className="w-full h-14 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-sm shadow-plush-card hover:opacity-90 transition-all flex items-center justify-center gap-2 mt-2"
          >
            <UserCheck className="w-4 h-4" />
            <span>{isAr ? 'دخول لوحة التحكم الفورية' : 'Authenticate & Open Dashboard'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
