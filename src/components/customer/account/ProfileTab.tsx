'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { CustomerUser } from '@/types/rawiya';
import { User, Phone, Mail, Check, Shield, Globe, Sparkles, Heart } from 'lucide-react';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=140',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=140',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=140',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=140',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=140',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=140',
];

const DIETARY_TAGS = [
  { id: 'halal', labelAr: 'حلال معتمد 100٪', labelEn: '100% Halal Certified' },
  { id: 'gluten-free', labelAr: 'خالٍ من الغلوتين', labelEn: 'Gluten Free' },
  { id: 'dairy-free', labelAr: 'خالٍ من منتجات الألبان', labelEn: 'Dairy Free' },
  { id: 'nut-free', labelAr: 'حساسية المكسرات', labelEn: 'Nut Allergy Safe' },
  { id: 'vegetarian', labelAr: 'نباتي هادئ', labelEn: 'Vegetarian' },
  { id: 'low-sodium', labelAr: 'قليل الصوديوم', labelEn: 'Low Sodium' },
];

export const ProfileTab: React.FC = () => {
  const { currentCustomer, updateCustomerProfile, locale, setLocale } = useRawiya();
  const isAr = locale === 'ar';

  const [name, setName] = useState(currentCustomer?.name || 'طارق الشناوي');
  const [email, setEmail] = useState(currentCustomer?.email || 'tarek.shennawy@gmail.com');
  const [phone, setPhone] = useState(currentCustomer?.phone || '+20 10 847 2910');
  const [avatar, setAvatar] = useState(currentCustomer?.avatar || AVATAR_PRESETS[0]);
  const [dietary, setDietary] = useState<string[]>(currentCustomer?.dietaryPreferences || ['halal', 'gluten-free']);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleDietary = (id: string) => {
    setDietary((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({
      name,
      email,
      phone,
      avatar,
      dietaryPreferences: dietary,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 animate-fade-in text-start">
      {/* 1. Avatar Selector & Sultan Identity */}
      <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-[var(--secondary-color)] rounded-[28px] border border-[var(--foreground)]/5">
        <div className="relative">
          <img
            src={avatar}
            alt={name}
            className="w-24 h-24 rounded-full object-cover ring-4 ring-stone-900/10 dark:ring-white/20 shadow-md"
          />
          <span className="absolute bottom-1 end-1 w-5 h-5 rounded-full bg-emerald-500 ring-2 ring-[var(--card-white)] flex items-center justify-center">
            <Check className="w-3 h-3 text-white" />
          </span>
        </div>

        <div className="space-y-2 flex-1 text-center sm:text-start">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h3 className="text-lg font-black text-[var(--foreground)]">{name}</h3>
            <span className="text-[11px] font-black uppercase tracking-wider bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-3 py-0.5 rounded-full shadow-xs">
              ★ {currentCustomer?.savedLoyaltyPoints || 1250} {isAr ? 'نقطة ولاء' : 'Pts'} · {isAr ? 'سلطان الراوية' : 'Royal Sultan'}
            </span>
          </div>
          <p className="text-xs text-[var(--foreground)]/60">
            {isAr
              ? 'اختر مظهر شخصيتك المفضلة من شخصيات التراث المصري:'
              : 'Choose your signature Egyptian culinary avatar:'}
          </p>

          <div className="flex items-center gap-2 pt-1 justify-center sm:justify-start">
            {AVATAR_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setAvatar(preset)}
                className={`w-9 h-9 rounded-full overflow-hidden transition-all ${
                  avatar === preset
                    ? 'ring-2 ring-stone-950 dark:ring-white scale-110 shadow-sm'
                    : 'opacity-60 hover:opacity-100 hover:scale-105'
                }`}
              >
                <img src={preset} alt={`Preset ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Personal Contact Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-black uppercase tracking-wider text-[var(--foreground)]/70 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            <span>{isAr ? 'الاسم الكامل للعميل' : 'Full Name'}</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full h-12 px-4 rounded-2xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-sm font-bold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-white transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-black uppercase tracking-wider text-[var(--foreground)]/70 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            <span>{isAr ? 'رقم الهاتف المصري (+20)' : 'Egyptian Phone (+20)'}</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="w-full h-12 px-4 rounded-2xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-sm font-mono font-bold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-white transition"
            dir="ltr"
          />
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="text-xs font-black uppercase tracking-wider text-[var(--foreground)]/70 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" />
            <span>{isAr ? 'البريد الإلكتروني (لاستلام الفواتير الضريبية ETA)' : 'Email (For ETA Tax Invoices)'}</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full h-12 px-4 rounded-2xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-sm font-bold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-stone-900 dark:focus:ring-white transition"
          />
        </div>
      </div>

      {/* 3. Dietary Allergies & Preferences */}
      <div className="space-y-3 p-5 rounded-[24px] bg-[var(--secondary-color)] border border-[var(--foreground)]/5">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-stone-900 dark:text-white" />
          <h4 className="text-xs font-black uppercase tracking-wider text-[var(--foreground)]">
            {isAr ? 'التفضيلات الغذائية وضوابط الحساسية للطهي' : 'Dietary Safeguards & Preferences'}
          </h4>
        </div>
        <p className="text-xs text-[var(--foreground)]/60">
          {isAr
            ? 'يقوم شيف الراوية بمطابقة هذه المعايير تلقائياً وتنبيه المطبخ عند تجهيز طلباتك:'
            : 'Chef alerts and automatic filter indicators applied to your dishes:'}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {DIETARY_TAGS.map((tag) => {
            const isSelected = dietary.includes(tag.id);
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => toggleDietary(tag.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm scale-102'
                    : 'bg-[var(--card-white)] text-[var(--foreground)]/70 border border-[var(--foreground)]/10 hover:border-[var(--foreground)]/30'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                <span>{isAr ? tag.labelAr : tag.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Language Preference & Save Action */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[var(--foreground)]/10">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Globe className="w-4 h-4 text-[var(--foreground)]/60" />
          <span className="text-xs font-bold text-[var(--foreground)]/70">
            {isAr ? 'لغة واجهة الحساب:' : 'Account Interface Language:'}
          </span>
          <div className="flex items-center gap-1 bg-[var(--secondary-color)] p-1 rounded-full border border-[var(--foreground)]/10">
            <button
              type="button"
              onClick={() => setLocale('ar')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                isAr ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950' : 'text-[var(--foreground)]/60'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                !isAr ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950' : 'text-[var(--foreground)]/60'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {savedSuccess && (
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-fade-in">
              <Check className="w-4 h-4" />
              <span>{isAr ? 'تم حفظ التعديلات بنجاح' : 'Profile updated successfully'}</span>
            </span>
          )}
          <button
            type="submit"
            className="w-full sm:w-auto h-12 px-8 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-plush-pill hover:opacity-90 active:scale-95 transition"
          >
            {isAr ? 'حفظ بيانات الملف الشخصي' : 'Save Profile Changes'}
          </button>
        </div>
      </div>
    </form>
  );
};
