'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { SavedPaymentMethod } from '@/types/rawiya';
import { CreditCard, Plus, Check, Trash2, Smartphone, ShieldCheck, Zap, Lock, Sparkles } from 'lucide-react';

export const PaymentsTab: React.FC = () => {
  const { currentCustomer, addSavedPaymentMethod, deleteSavedPaymentMethod, setDefaultPaymentMethod, locale } = useRawiya();
  const isAr = locale === 'ar';

  const [isAdding, setIsAdding] = useState(false);
  const [methodType, setMethodType] = useState<'meeza' | 'card' | 'instapay' | 'wallet'>('meeza');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryMonth, setExpiryMonth] = useState('09');
  const [expiryYear, setExpiryYear] = useState('28');
  const [cardholderName, setCardholderName] = useState('');
  const [instapayHandle, setInstapayHandle] = useState('');
  const [walletPhone, setWalletPhone] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  const paymentMethods = currentCustomer?.paymentMethods || [];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let newMethod: Omit<SavedPaymentMethod, 'id'>;

    if (methodType === 'meeza') {
      const cleanNum = cardNumber.replace(/\s+/g, '');
      const last4 = cleanNum.slice(-4) || '9044';
      newMethod = {
        type: 'meeza',
        label: isAr ? 'بطاقة ميزة الوطنية (البنك الأهلي المصري)' : 'Meeza National Debit Card (NBE)',
        last4,
        expiryMonth,
        expiryYear,
        cardholderName: cardholderName.toUpperCase() || 'TAREK EL SHENNAWY',
        brand: 'meeza',
        isDefault: isDefault || paymentMethods.length === 0,
      };
    } else if (methodType === 'card') {
      const cleanNum = cardNumber.replace(/\s+/g, '');
      const last4 = cleanNum.slice(-4) || '4821';
      const isVisa = cleanNum.startsWith('4');
      newMethod = {
        type: 'card',
        label: isVisa ? 'Visa Platinum' : 'Mastercard World Elite',
        last4,
        expiryMonth,
        expiryYear,
        cardholderName: cardholderName.toUpperCase() || 'TAREK EL SHENNAWY',
        brand: isVisa ? 'visa' : 'mastercard',
        isDefault: isDefault || paymentMethods.length === 0,
      };
    } else if (methodType === 'instapay') {
      newMethod = {
        type: 'instapay',
        label: isAr ? 'شبكة المدفوعات اللحظية (إنستاباي)' : 'InstaPay Instant Network',
        instapayHandle: instapayHandle.includes('@') ? instapayHandle : `${instapayHandle || 'tarek'}@instapay`,
        brand: 'instapay',
        isDefault: isDefault || paymentMethods.length === 0,
      };
    } else {
      newMethod = {
        type: 'wallet',
        label: isAr ? 'محفظة الهاتف الذكية (فودافون كاش)' : 'Smart Mobile Wallet (Vodafone Cash)',
        walletPhone: walletPhone || '+20 10 847 2910',
        brand: 'vodafone_cash',
        isDefault: isDefault || paymentMethods.length === 0,
      };
    }

    addSavedPaymentMethod(newMethod);
    setIsAdding(false);
    setCardNumber('');
    setCardholderName('');
    setInstapayHandle('');
    setWalletPhone('');
    setIsDefault(false);
  };

  return (
    <div className="space-y-6 animate-fade-in text-start">
      {/* Header bar with Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-[var(--secondary-color)] rounded-[28px] border border-[var(--foreground)]/5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-stone-900 dark:text-white" />
            <h3 className="text-sm font-black uppercase tracking-wider text-[var(--foreground)]">
              {isAr ? 'طرق الدفع والمحافظ الرقمية في مصر' : 'Egyptian Payment Methods & Wallets'}
            </h3>
          </div>
          <p className="text-xs text-[var(--foreground)]/60">
            {isAr
              ? 'دعم رسمي لبطاقات ميزة، شبكة إنستاباي، المحافظ الذكية والبطاقات الدولية.'
              : 'Full support for Meeza cards, InstaPay handles, and Mobile Cash Wallets.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding(!isAdding)}
          className="h-11 px-5 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black flex items-center justify-center gap-2 shadow-sm hover:opacity-90 active:scale-95 transition"
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إضافة وسيلة دفع' : 'Add Payment Method'}</span>
        </button>
      </div>

      {/* Add Payment Method Form */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} className="p-6 bg-[var(--card-white)] rounded-[28px] border-2 border-stone-950 dark:border-white space-y-5 animate-scale-in shadow-plush-card">
          <div className="flex items-center justify-between border-b border-[var(--foreground)]/10 pb-3">
            <h4 className="text-sm font-black text-[var(--foreground)] flex items-center gap-2">
              <Lock className="w-4 h-4 text-stone-900 dark:text-white" />
              <span>{isAr ? 'إضافة وسيلة دفع جديدة مشفرة' : 'Add Encrypted Payment Method'}</span>
            </h4>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-xs font-bold text-stone-500 hover:text-stone-950 dark:hover:text-white"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
          </div>

          {/* Payment Type Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'meeza', labelAr: 'ميزة الوطنية', labelEn: 'Meeza Card' },
              { id: 'card', labelAr: 'فيزا / ماستركارد', labelEn: 'Visa / Mastercard' },
              { id: 'instapay', labelAr: 'إنستاباي لحظي', labelEn: 'InstaPay Handle' },
              { id: 'wallet', labelAr: 'محفظة كاش', labelEn: 'Mobile Wallet' },
            ].map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setMethodType(type.id as any)}
                className={`p-3 rounded-2xl text-xs font-bold text-center border transition ${
                  methodType === type.id
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 border-stone-950 dark:border-white shadow-xs'
                    : 'bg-[var(--secondary-color)] border-[var(--foreground)]/10 text-[var(--foreground)]/70 hover:border-[var(--foreground)]/30'
                }`}
              >
                {isAr ? type.labelAr : type.labelEn}
              </button>
            ))}
          </div>

          {/* Card / Meeza Inputs */}
          {(methodType === 'meeza' || methodType === 'card') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                  {isAr ? 'رقم البطاقة (16 رقماً)' : 'Card Number (16 Digits)'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={methodType === 'meeza' ? '5078 •••• •••• 9044' : '4152 •••• •••• 4821'}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-mono font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
                  dir="ltr"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                  {isAr ? 'الاسم على البطاقة' : 'Cardholder Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="TAREK EL SHENNAWY"
                  value={cardholderName}
                  onChange={(e) => setCardholderName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                  {isAr ? 'شهر الانتهاء (MM)' : 'Expiry Month'}
                </label>
                <input
                  type="text"
                  placeholder="08"
                  value={expiryMonth}
                  onChange={(e) => setExpiryMonth(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-mono font-bold text-[var(--foreground)] text-center focus:ring-2 focus:ring-stone-900"
                  dir="ltr"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                  {isAr ? 'سنة الانتهاء (YY)' : 'Expiry Year'}
                </label>
                <input
                  type="text"
                  placeholder="28"
                  value={expiryYear}
                  onChange={(e) => setExpiryYear(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-mono font-bold text-[var(--foreground)] text-center focus:ring-2 focus:ring-stone-900"
                  dir="ltr"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                  {isAr ? 'رمز الأمان (CVV)' : 'Security CVV'}
                </label>
                <input
                  type="password"
                  maxLength={4}
                  placeholder="•••"
                  className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-mono font-bold text-[var(--foreground)] text-center focus:ring-2 focus:ring-stone-900"
                  dir="ltr"
                />
              </div>
            </div>
          )}

          {/* InstaPay Inputs */}
          {methodType === 'instapay' && (
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'عنوان الدفع اللحظي (InstaPay IPA Handle)' : 'InstaPay IPA Handle'}
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="tarek.shennawy@instapay"
                  value={instapayHandle}
                  onChange={(e) => setInstapayHandle(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-sm font-mono font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
                  dir="ltr"
                />
                <span className="absolute end-3 top-3 text-xs font-bold text-stone-500">
                  @instapay
                </span>
              </div>
            </div>
          )}

          {/* Wallet Inputs */}
          {methodType === 'wallet' && (
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'رقم هاتف المحفظة (فودافون / أورنج / إتصالات كاش)' : 'Mobile Wallet Egyptian Phone'}
              </label>
              <input
                type="tel"
                required
                placeholder="+20 10 847 2910"
                value={walletPhone}
                onChange={(e) => setWalletPhone(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-sm font-mono font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
                dir="ltr"
              />
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isDefault}
                onChange={(e) => setIsDefault(e.target.checked)}
                className="w-4 h-4 rounded text-stone-950 focus:ring-stone-900"
              />
              <span className="text-xs font-bold text-[var(--foreground)]/80">
                {isAr ? 'تعيين كوسيلة دفع مفضلة افتراضية' : 'Set as preferred payment method'}
              </span>
            </label>

            <button
              type="submit"
              className="h-11 px-6 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-sm hover:opacity-90 active:scale-95 transition"
            >
              {isAr ? 'تأكيد وحفظ وسيلة الدفع' : 'Save Payment Method'}
            </button>
          </div>
        </form>
      )}

      {/* Payment Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paymentMethods.length === 0 ? (
          <div className="col-span-2 p-8 text-center bg-[var(--secondary-color)] rounded-[28px] space-y-2">
            <CreditCard className="w-8 h-8 text-[var(--foreground)]/30 mx-auto" />
            <p className="text-xs font-bold text-[var(--foreground)]/60">
              {isAr ? 'لم تقم بحفظ أي وسيلة دفع بعد.' : 'No saved payment methods.'}
            </p>
          </div>
        ) : (
          paymentMethods.map((pm) => {
            const isMeeza = pm.brand === 'meeza';
            const isInstapay = pm.brand === 'instapay';
            const isWallet = pm.brand === 'vodafone_cash';

            return (
              <div
                key={pm.id}
                className={`p-5 rounded-[28px] border transition-all space-y-4 relative flex flex-col justify-between ${
                  pm.isDefault
                    ? 'bg-[var(--card-white)] border-2 border-stone-950 dark:border-white shadow-plush-card'
                    : 'bg-[var(--secondary-color)] border-[var(--foreground)]/10 hover:border-[var(--foreground)]/25'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center font-black text-xs shadow-xs">
                        {isMeeza ? 'م' : isInstapay ? '⚡' : isWallet ? '📱' : '💳'}
                      </div>
                      <div>
                        <span className="text-xs font-black text-[var(--foreground)] block">
                          {pm.label}
                        </span>
                        <span className="text-[10px] uppercase font-mono text-[var(--foreground)]/50 tracking-wider">
                          {pm.brand.replace('_', ' ')}
                        </span>
                      </div>
                    </div>

                    {pm.isDefault ? (
                      <span className="text-[10px] font-black uppercase tracking-wider bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>{isAr ? 'الوسيلة الافتراضية' : 'Default'}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDefaultPaymentMethod(pm.id)}
                        className="text-[10px] font-bold text-[var(--foreground)]/60 hover:text-stone-950 dark:hover:text-white hover:underline transition"
                      >
                        {isAr ? 'تعيين كافتراضية' : 'Set as Default'}
                      </button>
                    )}
                  </div>

                  {/* Card / Method Display Body */}
                  {isInstapay ? (
                    <div className="p-3 rounded-2xl bg-[var(--card-white)] border border-[var(--foreground)]/5 flex items-center justify-between font-mono">
                      <span className="text-xs font-bold text-[var(--foreground)]">{pm.instapayHandle}</span>
                      <span className="text-[10px] font-black bg-stone-200 dark:bg-stone-800 px-2 py-0.5 rounded-full text-[var(--foreground)]">
                        IPN 100% Instant
                      </span>
                    </div>
                  ) : isWallet ? (
                    <div className="p-3 rounded-2xl bg-[var(--card-white)] border border-[var(--foreground)]/5 flex items-center justify-between font-mono">
                      <span className="text-xs font-bold text-[var(--foreground)]" dir="ltr">{pm.walletPhone}</span>
                      <span className="text-[10px] font-black bg-stone-200 dark:bg-stone-800 px-2 py-0.5 rounded-full text-[var(--foreground)]">
                        Vodafone Cash
                      </span>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-2xl bg-[var(--card-white)] border border-[var(--foreground)]/5 space-y-1">
                      <div className="flex items-center justify-between font-mono">
                        <span className="text-sm font-black text-[var(--foreground)] tracking-widest">
                          •••• •••• •••• {pm.last4}
                        </span>
                        <span className="text-[11px] font-bold text-[var(--foreground)]/60">
                          {pm.expiryMonth}/{pm.expiryYear}
                        </span>
                      </div>
                      {pm.cardholderName && (
                        <span className="text-[10px] font-bold text-[var(--foreground)]/50 block truncate">
                          {pm.cardholderName}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--foreground)]/10 text-xs">
                  <div className="flex items-center gap-1.5 text-[10px] text-[var(--foreground)]/50 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-stone-900 dark:text-white" />
                    <span>{isAr ? 'تشفير آمن CBE / PCI-DSS' : 'Encrypted & CBE Compliant'}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteSavedPaymentMethod(pm.id)}
                    className="p-1.5 rounded-full text-stone-400 hover:text-red-500 hover:bg-red-500/10 transition"
                    title={isAr ? 'حذف وسيلة الدفع' : 'Delete Payment Method'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
