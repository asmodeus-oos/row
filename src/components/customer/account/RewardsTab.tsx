'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { RAWIYA_REWARDS_CATALOG } from '@/data/rawiyaCustomerMock';
import { LoyaltyRewardItem } from '@/types/rawiya';
import { Award, Crown, Gift, Sparkles, Check, ArrowDownLeft, ArrowUpRight, Copy, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const RewardsTab: React.FC = () => {
  const { currentCustomer, redeemLoyaltyReward, locale } = useRawiya();
  const isAr = locale === 'ar';

  const [copied, setCopied] = useState(false);
  const [redeemedMsg, setRedeemedMsg] = useState('');

  const points = currentCustomer?.savedLoyaltyPoints || 1250;
  const history = currentCustomer?.loyaltyHistory || [];

  const handleRedeem = (reward: LoyaltyRewardItem) => {
    if (points < reward.pointsCost) {
      setRedeemedMsg(isAr ? 'عفواً، رصيد نقاطك غير كافٍ لاستبدال هذه المكافأة' : 'Insufficient points for this reward');
      setTimeout(() => setRedeemedMsg(''), 3000);
      return;
    }

    const success = redeemLoyaltyReward(reward);
    if (success) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#000000', '#444444', '#888888', '#ffffff'],
        });
      } catch {}

      setRedeemedMsg(
        isAr
          ? `تم استبدال "${reward.title.ar}" بنجاح وإضافتها لطلبك!`
          : `Successfully redeemed "${reward.title.en}"!`
      );
      setTimeout(() => setRedeemedMsg(''), 4000);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText('RAWIYA-SULTAN-26');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8 animate-fade-in text-start">
      {/* 1. Royal Sultan Loyalty Status Card */}
      <div className="p-6 sm:p-8 rounded-[32px] bg-stone-950 text-white dark:bg-white dark:text-stone-950 shadow-plush-card relative overflow-hidden space-y-6">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-stone-300 dark:text-stone-700" />
              <span className="text-xs font-black uppercase tracking-widest text-stone-400 dark:text-stone-600">
                {isAr ? 'رتبة ولاء ضيوف الراوية' : 'Royal Loyalty Tier'}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              {isAr ? 'سلطان الراوية الذهبي' : 'Royal Sultan Tier'}
            </h3>
            <p className="text-xs text-stone-400 dark:text-stone-600 max-w-md">
              {isAr
                ? 'أعلى درجات الضيافة الملكية: أولوية في التجهيز، توصيل كونسيرج مجاني، وتذوق حصري للأطباق التراثية الجديدة.'
                : 'Highest echelon of heirloom hospitality: priority kitchen dispatch and complimentary tastings.'}
            </p>
          </div>

          <div className="text-start sm:text-end bg-stone-900 dark:bg-stone-100 p-5 rounded-[24px] border border-white/10 dark:border-stone-950/10 min-w-[180px]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500 block">
              {isAr ? 'رصيد النقاط المتاح' : 'Available Balance'}
            </span>
            <div className="flex items-baseline gap-1.5 pt-1">
              <span className="text-3xl sm:text-4xl font-black font-mono">
                {points.toLocaleString()}
              </span>
              <span className="text-xs font-bold text-stone-400 dark:text-stone-500">
                {isAr ? 'نقطة' : 'Pts'}
              </span>
            </div>
            <span className="text-[11px] font-bold text-stone-300 dark:text-stone-700 block pt-1">
              ≈ {(points / 10).toFixed(0)} {isAr ? 'ج.م رصيد شراء' : 'EGP Store Credit'}
            </span>
          </div>
        </div>

        {/* Tier Progress Bar */}
        <div className="relative z-10 space-y-2 pt-2 border-t border-white/10 dark:border-stone-950/10">
          <div className="flex items-center justify-between text-xs font-bold text-stone-400 dark:text-stone-600">
            <span>{isAr ? 'برونزي (0)' : 'Bronze (0)'}</span>
            <span>{isAr ? 'فضي (500)' : 'Silver (500)'}</span>
            <span>{isAr ? 'ذهبي (1000)' : 'Gold (1000)'}</span>
            <span className="text-white dark:text-stone-950 font-black">
              ★ {isAr ? 'سلطان (2500+)' : 'Sultan (2500+)'}
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-stone-800 dark:bg-stone-200 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-white dark:bg-stone-950 transition-all duration-500"
              style={{ width: `${Math.min(100, (points / 2500) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Feedback Alert */}
      {redeemedMsg && (
        <div className="p-4 rounded-2xl bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-bold flex items-center justify-between animate-fade-in shadow-md">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>{redeemedMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setRedeemedMsg('')}
            className="text-[10px] font-bold opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* 2. Redeemable Perks Catalog */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-black uppercase tracking-wider text-[var(--foreground)] flex items-center gap-2">
              <Gift className="w-4 h-4 text-stone-900 dark:text-white" />
              <span>{isAr ? 'كتالوج مكافآت وأطايب الراوية' : 'Redeemable Culinary Perks Catalog'}</span>
            </h4>
            <p className="text-xs text-[var(--foreground)]/60">
              {isAr
                ? 'استبدل نقاطك الملكية بأطباق مجانية، قسائم نقدية أو توصيل مجاني فورياً.'
                : 'Exchange your loyalty points for complimentary dishes and direct discounts.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RAWIYA_REWARDS_CATALOG.map((reward) => {
            const canAfford = points >= reward.pointsCost;

            return (
              <div
                key={reward.id}
                className="p-5 rounded-[28px] bg-[var(--card-white)] border border-[var(--foreground)]/10 hover:border-[var(--foreground)]/25 transition-all shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-sm font-black text-[var(--foreground)] leading-snug">
                      {isAr ? reward.title.ar : reward.title.en}
                    </span>
                    <span className="text-xs font-mono font-black bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-3 py-1 rounded-full whitespace-nowrap shadow-xs">
                      {reward.pointsCost} {isAr ? 'نقطة' : 'Pts'}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--foreground)]/70 leading-relaxed">
                    {isAr ? reward.description.ar : reward.description.en}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--foreground)]/10">
                  <span className="text-[10px] font-bold text-[var(--foreground)]/50">
                    {isAr ? `صالحة لمدة ${reward.expiresInDays} يوماً` : `Valid for ${reward.expiresInDays} days`}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleRedeem(reward)}
                    disabled={!canAfford}
                    className={`h-9 px-5 rounded-full text-xs font-black transition-all shadow-sm ${
                      canAfford
                        ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 hover:opacity-90 active:scale-95'
                        : 'bg-stone-200 dark:bg-stone-800 text-stone-400 dark:text-stone-600 cursor-not-allowed'
                    }`}
                  >
                    {canAfford ? (isAr ? 'استبدال الآن' : 'Redeem Now') : (isAr ? 'نقاط غير كافية' : 'Need More Pts')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Referral Program Card */}
      <div className="p-6 rounded-[28px] bg-[var(--secondary-color)] border border-[var(--foreground)]/10 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="space-y-1 text-center sm:text-start">
          <h4 className="text-sm font-black text-[var(--foreground)] flex items-center justify-center sm:justify-start gap-2">
            <Share2 className="w-4 h-4 text-stone-900 dark:text-white" />
            <span>{isAr ? 'شارك كود الدعوة الملكي واكسب 200 نقطة' : 'Share Royal Code & Earn 200 Pts'}</span>
          </h4>
          <p className="text-xs text-[var(--foreground)]/60 max-w-md">
            {isAr
              ? 'امنح أصدقاءك وعائلتك خصم 15٪ على طلبهم الأول واحصل على 200 نقطة ولاء مجانية في حسابك فور اكتمال طلبهم.'
              : 'Give friends 15% off their first order and receive 200 points upon delivery.'}
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="h-11 px-4 rounded-xl bg-[var(--card-white)] border border-[var(--foreground)]/10 font-mono font-black text-sm flex items-center text-[var(--foreground)] select-all">
            RAWIYA-SULTAN-26
          </div>
          <button
            type="button"
            onClick={handleCopyCode}
            className="h-11 px-5 rounded-xl bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-sm hover:opacity-90 active:scale-95 transition flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (isAr ? 'تم النسخ!' : 'Copied!') : (isAr ? 'نسخ الكود' : 'Copy')}</span>
          </button>
        </div>
      </div>

      {/* 4. Points Activity Ledger */}
      <div className="space-y-3">
        <h4 className="text-sm font-black uppercase tracking-wider text-[var(--foreground)] flex items-center gap-2">
          <Award className="w-4 h-4 text-stone-900 dark:text-white" />
          <span>{isAr ? 'سجل حركات واكتساب النقاط' : 'Loyalty Points Activity Ledger'}</span>
        </h4>

        <div className="rounded-[24px] bg-[var(--secondary-color)] border border-[var(--foreground)]/5 divide-y divide-[var(--foreground)]/10 overflow-hidden">
          {history.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--foreground)]/60 font-bold">
              {isAr ? 'لا توجد حركات نقاط مسجلة بعد.' : 'No loyalty points activity recorded.'}
            </div>
          ) : (
            history.map((tx) => {
              const isEarned = tx.points > 0;
              return (
                <div key={tx.id} className="p-4 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                        isEarned
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'bg-stone-500/10 text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      {isEarned ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div>
                      <span className="font-bold text-[var(--foreground)] block">
                        {isAr ? tx.title.ar : tx.title.en}
                      </span>
                      <span className="text-[10px] text-[var(--foreground)]/50 font-mono">
                        {tx.date} {tx.orderNo && `· ${tx.orderNo}`}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-mono font-black text-sm ${
                      isEarned
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-stone-950 dark:text-white'
                    }`}
                  >
                    {isEarned ? `+${tx.points}` : `${tx.points}`} {isAr ? 'نقطة' : 'Pts'}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
