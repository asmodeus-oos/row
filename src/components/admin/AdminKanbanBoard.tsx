'use client';

import React from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { Order, OrderStatus } from '@/types/rawiya';
import { 
  Kanban, 
  Clock, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShoppingBag, 
  Phone,
  Sparkles,
  MapPin,
  XCircle,
  User,
  Truck
} from 'lucide-react';

export const AdminKanbanBoard: React.FC = () => {
  const { orders, updateOrderStatus, locale, activeBranch } = useRawiya();
  const isAr = locale === 'ar';

  const columns: { status: OrderStatus; label: { ar: string; en: string }; color: string }[] = [
    { status: 'placed', label: { ar: 'طلبات جديدة', en: 'New Orders' }, color: 'bg-[var(--secondary-color)] text-[var(--foreground)]' },
    { status: 'confirmed', label: { ar: 'مؤكدة بالفرع', en: 'Confirmed' }, color: 'bg-[var(--secondary-color)] text-[var(--foreground)] font-bold' },
    { status: 'preparing', label: { ar: 'قيد الطهي', en: 'Cooking' }, color: 'bg-stone-950 dark:bg-white text-white dark:text-stone-950' },
    { status: 'ready', label: { ar: 'جاهزة ومغلفة', en: 'Ready / Packed' }, color: 'bg-[var(--secondary-color)] text-[var(--foreground)] ring-1 ring-[var(--foreground)]/20' },
    { status: 'dispatched', label: { ar: 'مع السائق', en: 'Out for Delivery' }, color: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' },
    { status: 'delivered', label: { ar: 'مكتملة', en: 'Delivered' }, color: 'bg-[var(--secondary-color)] text-[var(--foreground)]/50' },
  ];

  const getNextStatus = (curr: OrderStatus): OrderStatus | null => {
    switch (curr) {
      case 'placed': return 'confirmed';
      case 'confirmed': return 'preparing';
      case 'preparing': return 'ready';
      case 'ready': return 'dispatched';
      case 'dispatched': return 'delivered';
      default: return null;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Kanban Header Bar */}
      <div className="p-6 sm:p-8 rounded-[38px] bg-[var(--card-white)] shadow-plush-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">
            <Kanban className="w-4 h-4" />
            <span>{isAr ? 'لوحة إدارة ومتابعة الطلبات المباشرة' : 'Live Orders Operations Board'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)]">
            {isAr ? 'مراحل تدفق الطلبات الحية' : 'Real-Time Order Kanban'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 mt-0.5">
            {isAr 
              ? `فرع: ${activeBranch.name[locale]} • تحديث فوري لكافة شاشات المطبخ والسائقين`
              : `Branch: ${activeBranch.name[locale]} • Real-time synchronization across KDS and Couriers`}
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[var(--secondary-color)] px-4 py-2 rounded-full text-xs font-bold text-[var(--foreground)]">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{isAr ? 'الاتصال المركزي نشط' : 'Live Gateway Active'}</span>
        </div>
      </div>

      {/* 6-Column Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-4 overflow-x-auto pb-6">
        {columns.map((col) => {
          const colOrders = orders.filter((o) => o.status === col.status);

          return (
            <div
              key={col.status}
              className="p-4 rounded-[34px] bg-[var(--card-white)] shadow-plush-card flex flex-col min-h-[540px] border border-[var(--foreground)]/5"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--foreground)]/5 px-2">
                <span className="font-extrabold text-xs text-[var(--foreground)]">
                  {col.label[locale]}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${col.color}`}>
                  {colOrders.length}
                </span>
              </div>

              {/* Order Cards inside Column */}
              <div className="space-y-3 flex-1">
                {colOrders.length === 0 ? (
                  <div className="h-40 flex items-center justify-center text-xs text-[var(--foreground)]/30 border-2 border-dashed border-[var(--foreground)]/10 rounded-[28px] text-center p-4">
                    {isAr ? 'لا توجد طلبات في هذه المرحلة' : 'No orders in stage'}
                  </div>
                ) : (
                  colOrders.map((ord) => {
                    const nextSt = getNextStatus(ord.status);

                    return (
                      <div
                        key={ord.id}
                        className="p-4 rounded-[26px] bg-[var(--secondary-color)] text-[var(--foreground)] shadow-sm hover:shadow-md transition-all space-y-3"
                      >
                        {/* Order No & Created Time */}
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-black text-[var(--foreground)]">
                            {ord.orderNo}
                          </span>
                          <span className="text-[10px] text-[var(--foreground)]/50">
                            {ord.createdAt}
                          </span>
                        </div>

                        {/* Customer & Items */}
                        <div className="space-y-1">
                          <div className="font-bold text-xs truncate flex items-center gap-1.5 text-[var(--foreground)]">
                            <User className="w-3.5 h-3.5 text-[var(--foreground)] shrink-0" />
                            <span>{ord.customerName}</span>
                          </div>
                          <div className="text-[11px] text-[var(--foreground)]/70">
                            {ord.items.length} {isAr ? 'أطباق' : 'dishes'} • {ord.total.toFixed(0)} {isAr ? 'ج.م' : 'EGP'}
                          </div>
                          <div className="flex items-center gap-1.5 pt-0.5">
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--card-white)] text-[var(--foreground)] inline-flex items-center gap-1">
                              {ord.orderType === 'delivery' ? (
                                <>
                                  <Truck className="w-3 h-3 text-[var(--foreground)]" />
                                  <span>{isAr ? 'توصيل' : 'Delivery'}</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-3 h-3 text-[var(--foreground)]" />
                                  <span>{isAr ? 'استلام' : 'Pickup'}</span>
                                </>
                              )}
                            </span>
                            <span className="text-[10px] font-mono uppercase text-[var(--foreground)] font-bold">
                              {ord.paymentMethod}
                            </span>
                          </div>
                        </div>

                        {/* Items Preview */}
                        <div className="text-[10px] text-[var(--foreground)]/60 line-clamp-2 italic pt-1 border-t border-[var(--foreground)]/5">
                          {ord.items.map((i) => `${i.quantity}x ${i.menuItem.name[locale]}`).join(', ')}
                        </div>

                        {/* Advance Action */}
                        {nextSt && (
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(ord.id, nextSt)}
                            className="w-full h-9 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <span>{isAr ? 'ترقية المرحلة' : 'Advance'}</span>
                            {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
