'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { Order } from '@/types/rawiya';
import { Button } from '@/components/ui/button';
import { 
  Flame, 
  Clock, 
  Check, 
  AlertTriangle, 
  Volume2, 
  Sparkles, 
  ChevronRight,
  Filter,
  CheckCircle2
} from 'lucide-react';

export const KitchenKDSView: React.FC = () => {
  const { orders, updateOrderStatus, locale, activeBranch } = useRawiya();
  const isAr = locale === 'ar';

  const [selectedStation, setSelectedStation] = useState<'all' | 'grill' | 'mezze' | 'bakery'>('all');
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});

  // Filter kitchen active orders: preparing or confirmed
  const kitchenOrders = orders.filter((o) => o.status === 'confirmed' || o.status === 'preparing');

  const toggleItemDone = (key: string) => {
    setCompletedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleBumpTicket = (orderId: string) => {
    updateOrderStatus(orderId, 'ready');
  };

  const stations = [
    { id: 'all', label: { ar: 'كافة المحطات (الكل)', en: 'All Kitchen Stations' } },
    { id: 'grill', label: { ar: 'محطة المشاوي وجمر السمر', en: 'Grill & Embers' } },
    { id: 'mezze', label: { ar: 'محطة المقبلات والمازات', en: 'Cold Mezze' } },
    { id: 'bakery', label: { ar: 'المخبز والحلويات الملكية', en: 'Artisan Bakery' } },
  ];

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-in fade-in duration-300">
      {/* Top Bar for Kitchen Expeditor */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--foreground)]/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-3 h-3 rounded-full bg-[var(--foreground)] animate-pulse" />
            <span className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">
              {isAr ? 'شاشة طهاة ومطبخ راوية (KDS)' : 'Kitchen Display System (KDS)'}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-[var(--foreground)]">
            {isAr ? 'خط الطهي والإعداد المباشر' : 'Live Culinary Line'}
          </h1>
          <p className="text-xs text-[var(--foreground)]/60">
            {isAr ? `المطبخ المركزي • ${activeBranch.name.ar}` : `Central Kitchen • ${activeBranch.name.en}`}
          </p>
        </div>

        {/* Station Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {stations.map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedStation(st.id as any)}
              className={`h-11 px-5 rounded-full text-xs font-black transition-all whitespace-nowrap ${
                selectedStation === st.id
                  ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-md scale-105'
                  : 'bg-[var(--secondary-color)] text-[var(--foreground)] hover:bg-[var(--secondary-color)]/80'
              }`}
            >
              {st.label[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Active Tickets Grid */}
      {kitchenOrders.length === 0 ? (
        <div className="p-16 rounded-[44px] bg-[var(--surface-color)] text-center space-y-4 shadow-xl">
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-500 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 stroke-[2]" />
          </div>
          <h2 className="text-xl font-bold text-[var(--foreground)]">
            {isAr ? 'كافة طلبات المطبخ منجزة حالياً!' : 'All kitchen tickets cleared!'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 max-w-sm mx-auto">
            {isAr ? 'المحطات جاهزة لاستقبال الطلبات الجديدة من العملاء.' : 'All stations prepped and ready for incoming orders.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kitchenOrders.map((ord, idx) => {
            // Simulated elapsed minutes
            const elapsed = 10 + idx * 4;
            const isLate = elapsed > 12;
            const isMedium = elapsed >= 5 && elapsed <= 12;

            return (
              <div
                key={ord.id}
                className={`p-6 rounded-[36px] bg-[var(--surface-color)] text-[var(--foreground)] shadow-plush-card flex flex-col justify-between border border-[var(--foreground)]/5 transition-all ${
                  isLate
                    ? 'ring-2 ring-red-500/50 shadow-red-500/10'
                    : isMedium
                    ? 'ring-2 ring-[var(--foreground)]/20'
                    : ''
                }`}
              >
                {/* Ticket Header */}
                <div className="pb-4 border-b border-[var(--foreground)]/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-black text-[var(--foreground)]">
                      {ord.orderNo}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-black flex items-center gap-1.5 ${
                      isLate
                        ? 'bg-red-500/20 text-red-500 animate-pulse'
                        : isMedium
                        ? 'bg-[var(--secondary-color)] text-[var(--foreground)]'
                        : 'bg-emerald-500/20 text-emerald-500'
                    }`}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{elapsed} {isAr ? 'دقيقة مضت' : 'mins ago'}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[var(--foreground)]/70">
                    <span className="font-semibold">{ord.customerName}</span>
                    <span className="font-mono bg-[var(--secondary-color)] px-2.5 py-0.5 rounded-full">
                      {ord.orderType === 'delivery' ? (isAr ? 'توصيل سريع' : 'Delivery') : (isAr ? 'استلام بالفرع' : 'Pickup')}
                    </span>
                  </div>
                </div>

                {/* Items Checklist for Cook */}
                <div className="py-5 space-y-3 flex-1">
                  {ord.items.map((item, itemIdx) => {
                    const itemKey = `${ord.id}-${itemIdx}`;
                    const isChecked = !!completedItems[itemKey];

                    return (
                      <div
                        key={itemIdx}
                        onClick={() => toggleItemDone(itemKey)}
                        className={`p-3.5 rounded-[22px] cursor-pointer select-none transition-all flex items-start gap-3 ${
                          isChecked
                            ? 'bg-emerald-500/10 text-[var(--foreground)]/40 line-through'
                            : 'bg-[var(--secondary-color)]/50 hover:bg-[var(--secondary-color)] text-[var(--foreground)]'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold transition-colors ${
                          isChecked ? 'bg-emerald-500 text-white' : 'border border-[var(--foreground)]/20'
                        }`}>
                          {isChecked ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : item.quantity}
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="font-bold text-sm block">
                            {item.quantity}× {item.menuItem.name[locale]}
                          </span>

                          {item.selectedModifiers.length > 0 && (
                            <div className="mt-1 space-y-0.5">
                              {item.selectedModifiers.map((m, mi) => (
                                <span key={mi} className="text-xs text-[var(--foreground)]/70 block">
                                  + {m.name[locale]}
                                </span>
                              ))}
                            </div>
                          )}

                          {item.specialInstructions && (
                            <p className="text-xs text-red-400 font-semibold mt-1">
                              ⚠️ {item.specialInstructions}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bump Ticket Action (Oversized touch target) */}
                <div className="pt-4 border-t border-[var(--foreground)]/10">
                  <Button
                    onClick={() => handleBumpTicket(ord.id)}
                    className="w-full h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-base shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 border-0"
                  >
                    <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                    <span>{isAr ? 'إنجاز التذكرة وتمريرها للتسليم' : 'Bump Ticket (Ready)'}</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
