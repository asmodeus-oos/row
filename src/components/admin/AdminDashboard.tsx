'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { ProductsManagement } from '@/components/admin/ProductsManagement';
import { BeveragesManagement } from '@/components/admin/BeveragesManagement';
import { InventoryManagement } from '@/components/admin/InventoryManagement';
import { AdminKanbanBoard } from '@/components/admin/AdminKanbanBoard';
import { ZatcaTaxLedger } from '@/components/admin/ZatcaTaxLedger';
import { AdminAuthModal } from '@/components/auth/AdminAuthModal';
import { 
  ShieldCheck, 
  Package, 
  UtensilsCrossed, 
  Coffee, 
  Kanban, 
  Receipt, 
  LogOut, 
  UserCheck, 
  Sparkles, 
  User,
  Sun,
  Moon
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    currentUser, 
    logout, 
    locale, 
    setLocale,
    theme,
    toggleTheme,
    activeBranch 
  } = useRawiya();
  const isAr = locale === 'ar';

  const [activeModule, setActiveModule] = useState<'foods' | 'beverages' | 'inventory' | 'kanban' | 'zatca'>('foods');
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // If user is logged out, show secure login prompt
  if (!currentUser) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] mx-auto flex items-center justify-center shadow-inner">
          <ShieldCheck className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-[var(--foreground)]">
            {isAr ? 'منطقة مخصصة للإدارة والطهاة' : 'Admins-Only Management Portal'}
          </h2>
          <p className="text-sm text-[var(--foreground)]/60 max-w-sm mx-auto mt-2 leading-relaxed">
            {isAr 
              ? 'تتطلب هذه المنطقة صلاحيات الشيف التنفيذي أو مدير العمليات للتحكم بالمخزون والأطباق.'
              : 'Access restricted to Executive Chefs & GMs managing inventory, recipe CRUD, and ETA tax ledgers.'}
          </p>
        </div>

        <button
          onClick={() => setAuthModalOpen(true)}
          className="h-14 px-8 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-sm shadow-plush-card hover:opacity-90 transition-all flex items-center justify-center gap-2 mx-auto"
        >
          <UserCheck className="w-4 h-4" />
          <span>{isAr ? 'تسجيل الدخول / تسجيل كادر إداري' : 'Sign In / Register Staff'}</span>
        </button>

        <AdminAuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
        />
      </div>
    );
  }

  const modules = [
    { id: 'foods', label: { ar: 'المأكولات والأطباق', en: 'Foods & Dishes' }, icon: UtensilsCrossed },
    { id: 'beverages', label: { ar: 'المشروبات والعصائر', en: 'Beverages & Juices' }, icon: Coffee },
    { id: 'inventory', label: { ar: 'المخزون والتموين 86', en: 'Inventory & Auto-86' }, icon: Package },
    { id: 'kanban', label: { ar: 'متابعة الطلبات (Kanban)', en: 'Live Orders Kanban' }, icon: Kanban },
    { id: 'zatca', label: { ar: 'التسويات وضريبة القيمة المضافة ETA', en: 'ETA Tax Ledger' }, icon: Receipt },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Admin Navigation Header */}
      <div className="p-6 sm:p-8 rounded-[44px] bg-[var(--card-white)] shadow-plush-card flex flex-col xl:flex-row xl:items-center justify-between gap-6 border border-[var(--foreground)]/5">
        <div className="flex items-center gap-4">
          <div className="w-13 h-13 rounded-2xl bg-stone-950 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center font-serif text-xl font-black shadow-inner shrink-0">
            {isAr ? 'ر' : 'R'}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xs uppercase px-3 py-1 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]">
                {currentUser.role === 'executive_chef' ? (isAr ? 'الشيف التنفيذي' : 'Executive Chef') : currentUser.role === 'manager' ? (isAr ? 'مدير العمليات' : 'General Manager') : (isAr ? 'مسؤول التموين' : 'Inventory Controller')}
              </span>
              <span className="text-xs text-[var(--foreground)]/50">
                {activeBranch.name[locale]}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-[var(--foreground)] mt-0.5">
              {currentUser.name}
            </h1>
          </div>
        </div>

        {/* Module Dock Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none bg-[var(--secondary-color)] p-1.5 rounded-full">
          {modules.map((m) => {
            const Icon = m.icon;
            const active = activeModule === m.id;

            return (
              <button
                key={m.id}
                onClick={() => setActiveModule(m.id as any)}
                className={`h-12 px-5 sm:px-6 rounded-full text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                  active
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-md font-black scale-102'
                    : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{m.label[locale]}</span>
              </button>
            );
          })}
        </div>

        {/* Admin Utilities: Language, Theme, Switch Staff & Admin Signout */}
        <div className="flex items-center gap-2 self-end xl:self-auto">
          {/* Language Toggle */}
          <button
            onClick={() => setLocale(locale === 'ar' ? 'en' : 'ar')}
            className="h-12 px-4 rounded-full bg-[var(--secondary-color)] text-xs font-black text-[var(--foreground)] hover:bg-[var(--secondary-color)]/80 transition"
            title="Toggle Arabic / English"
          >
            {locale === 'ar' ? 'EN' : 'AR'}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-12 h-12 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] hover:bg-[var(--secondary-color)]/80 flex items-center justify-center transition"
            title="Toggle Dark / Light Mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-stone-200" /> : <Moon className="w-4 h-4 text-[var(--foreground)]" />}
          </button>

          {/* Switch Staff Account */}
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="h-12 px-4 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] text-xs font-bold hover:bg-[var(--secondary-color)]/80 transition flex items-center gap-1.5"
            title={isAr ? 'تبديل الكادر الإداري' : 'Switch Staff Account'}
          >
            <User className="w-3.5 h-3.5 text-[var(--foreground)]" />
            <span className="hidden sm:inline">{isAr ? 'تبديل الكادر' : 'Switch'}</span>
          </button>

          {/* Admin Sign Out */}
          <button
            type="button"
            onClick={() => logout()}
            className="h-12 px-4 rounded-full bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 font-bold text-xs flex items-center gap-2 transition"
            title={isAr ? 'تسجيل خروج الإدارة' : 'Admin Sign Out'}
          >
            <LogOut className="w-4 h-4" />
            <span>{isAr ? 'خروج الإدارة' : 'Sign Out'}</span>
          </button>
        </div>
      </div>

      {/* Render Active Module */}
      {activeModule === 'foods' && <ProductsManagement />}
      {activeModule === 'beverages' && <BeveragesManagement />}
      {activeModule === 'inventory' && <InventoryManagement />}
      {activeModule === 'kanban' && <AdminKanbanBoard />}
      {activeModule === 'zatca' && <ZatcaTaxLedger />}

      <AdminAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
};
