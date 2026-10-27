'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { Order } from '@/types/rawiya';
import { Package, Clock, Navigation, RefreshCw, FileText, Star, CheckCircle2, ChevronRight, ChevronLeft, MapPin } from 'lucide-react';

interface DeliveriesTabProps {
  onOpenLiveTracker?: (order: Order) => void;
  onCloseAccountModal?: () => void;
}

export const DeliveriesTab: React.FC<DeliveriesTabProps> = ({ onOpenLiveTracker, onCloseAccountModal }) => {
  const { orders, reorderPastOrder, setActiveOrder, locale } = useRawiya();
  const isAr = locale === 'ar';

  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);
  const [ratedOrders, setRatedOrders] = useState<Record<string, number>>({});
  const [reorderedMsg, setReorderedMsg] = useState('');

  const activeOrders = orders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled');
  const pastOrders = orders.filter((o) => o.status === 'delivered' || o.status === 'cancelled');

  const handleTrackClick = (order: Order) => {
    setActiveOrder(order);
    if (onOpenLiveTracker) {
      onOpenLiveTracker(order);
    }
    if (onCloseAccountModal) {
      onCloseAccountModal();
    }
  };

  const handleReorderClick = (orderId: string) => {
    reorderPastOrder(orderId);
    setReorderedMsg(isAr ? 'تمت إضافة جميع أصناف الطلب إلى سلة مشترياتك!' : 'All items added back to your culinary bag!');
    setTimeout(() => {
      setReorderedMsg('');
      if (onCloseAccountModal) onCloseAccountModal();
    }, 1500);
  };

  const handleRate = (orderId: string, rating: number) => {
    setRatedOrders((prev) => ({ ...prev, [orderId]: rating }));
  };

  return (
    <div className="space-y-8 animate-fade-in text-start">
      {/* Toast Notification */}
      {reorderedMsg && (
        <div className="p-4 rounded-2xl bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-bold flex items-center gap-2 shadow-lg animate-fade-in">
          <RefreshCw className="w-4 h-4 animate-spin" />
          <span>{reorderedMsg}</span>
        </div>
      )}

      {/* 1. Live Active Deliveries */}
      {activeOrders.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-stone-950 dark:bg-white animate-pulse" />
            <h4 className="text-sm font-black uppercase tracking-wider text-[var(--foreground)]">
              {isAr ? 'الطلبات الجارية والتوصيل الحي' : 'Active Live Deliveries'}
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {activeOrders.map((order) => (
              <div
                key={order.id}
                className="p-6 rounded-[28px] bg-[var(--card-white)] border-2 border-stone-950 dark:border-white shadow-plush-card space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-black text-[var(--foreground)]">
                        {order.orderNo}
                      </span>
                      <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 uppercase tracking-wider">
                        {order.status === 'preparing'
                          ? (isAr ? 'جارٍ التحضير بالمطبخ' : 'Preparing in Kitchen')
                          : order.status === 'dispatched'
                          ? (isAr ? 'في الطريق مع السائق' : 'On the Way')
                          : (isAr ? 'تم استلام الطلب' : 'Order Placed')}
                      </span>
                    </div>
                    <span className="text-xs text-[var(--foreground)]/60 block">
                      {order.branchName[locale]} · {order.orderType === 'delivery' ? (isAr ? 'توصيل للمنزل' : 'Home Delivery') : (isAr ? 'استلام من المطعم' : 'Branch Pickup')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTrackClick(order)}
                    className="h-11 px-6 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-plush-pill hover:opacity-90 active:scale-95 transition flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>{isAr ? 'متابعة مسار السائق والفاتورة' : 'Track Driver & Live GPS'}</span>
                  </button>
                </div>

                {/* Items Summary */}
                <div className="p-4 rounded-2xl bg-[var(--secondary-color)] space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold text-[var(--foreground)]/80">
                    <span>{isAr ? 'الأصناف المطلوبة:' : 'Items:'}</span>
                    <span className="font-mono">{order.items.reduce((acc, it) => acc + it.quantity, 0)} {isAr ? 'أصناف' : 'items'}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {order.items.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-[var(--card-white)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)]"
                      >
                        {item.quantity}x {item.menuItem.name[locale]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Past Orders History */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-black uppercase tracking-wider text-[var(--foreground)] flex items-center gap-2">
              <Package className="w-4 h-4 text-stone-900 dark:text-white" />
              <span>{isAr ? 'سجل الطلبات والتوصيلات السابقة' : 'Past Deliveries & Orders Log'}</span>
            </h4>
            <p className="text-xs text-[var(--foreground)]/60">
              {isAr
                ? 'إعادة طلب مأدبتك المفضلة بنقرة واحدة وتحميل الفواتير الإلكترونية المعتمدة.'
                : '1-click re-ordering and certified Egyptian Tax Authority (ETA) invoices.'}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {pastOrders.length === 0 ? (
            <div className="p-8 text-center bg-[var(--secondary-color)] rounded-[28px] space-y-2">
              <Package className="w-8 h-8 text-[var(--foreground)]/30 mx-auto" />
              <p className="text-xs font-bold text-[var(--foreground)]/60">
                {isAr ? 'لا توجد طلبات سابقة مكتملة حتى الآن.' : 'No completed past orders yet.'}
              </p>
            </div>
          ) : (
            pastOrders.map((order) => {
              const currentRating = ratedOrders[order.id] || 5;

              return (
                <div
                  key={order.id}
                  className="p-5 sm:p-6 rounded-[28px] bg-[var(--card-white)] border border-[var(--foreground)]/10 hover:border-[var(--foreground)]/25 transition-all shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--foreground)]/10 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-black text-[var(--foreground)]">
                          {order.orderNo}
                        </span>
                        <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          {order.status === 'delivered'
                            ? (isAr ? 'تم التوصيل بنجاح' : 'Delivered')
                            : (isAr ? 'ملغي' : 'Cancelled')}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--foreground)]/50 block font-mono">
                        {order.createdAt} · {order.branchName[locale]}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1 text-end">
                      <span className="text-base font-black font-mono text-[var(--foreground)]">
                        {order.total.toFixed(0)}
                      </span>
                      <span className="text-xs font-bold text-[var(--foreground)]/60">
                        {isAr ? 'ج.م' : 'EGP'}
                      </span>
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="space-y-2 text-xs">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-[var(--foreground)]/80">
                        <span className="font-bold">
                          {item.quantity}x {item.menuItem.name[locale]}
                        </span>
                        <span className="font-mono font-bold text-[var(--foreground)]">
                          {item.itemTotal.toFixed(0)} {isAr ? 'ج.م' : 'EGP'}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Location Note */}
                  {order.deliveryAddress && (
                    <div className="flex items-center gap-2 text-xs text-[var(--foreground)]/60 pt-2 border-t border-[var(--foreground)]/5">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-stone-900 dark:text-white" />
                      <span className="truncate">{order.deliveryAddress}</span>
                    </div>
                  )}

                  {/* Bottom Actions: Reorder + Tax Invoice + Rating */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-[var(--foreground)]/10">
                    {/* 5-Star Experience Rating */}
                    <div className="flex items-center gap-1.5 w-full sm:w-auto">
                      <span className="text-[11px] font-bold text-[var(--foreground)]/60">
                        {isAr ? 'تقييم التجربة:' : 'Experience:'}
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => handleRate(order.id, star)}
                            className="p-1 hover:scale-110 transition text-stone-900 dark:text-white"
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${
                                star <= currentRating
                                  ? 'fill-stone-900 dark:fill-white text-stone-900 dark:text-white'
                                  : 'text-stone-300 dark:text-stone-700'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      {/* View Invoice Button */}
                      <button
                        type="button"
                        onClick={() => setSelectedInvoiceOrder(order)}
                        className="h-10 px-4 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--foreground)]/10 text-[var(--foreground)] text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{isAr ? 'الفاتورة الضريبية ETA' : 'ETA Invoice'}</span>
                      </button>

                      {/* 1-Click Re-Order */}
                      <button
                        type="button"
                        onClick={() => handleReorderClick(order.id)}
                        className="h-10 px-5 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-sm hover:opacity-90 active:scale-95 transition flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{isAr ? 'إعادة الطلب' : 'Re-Order'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Egyptian Tax Authority (ETA) e-Invoice Preview Modal */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-lg bg-[var(--card-white)] rounded-[32px] p-6 sm:p-8 space-y-6 shadow-plush-modal border border-[var(--foreground)]/10 text-start">
            <div className="flex items-center justify-between border-b border-[var(--foreground)]/10 pb-4">
              <div>
                <h3 className="text-base font-black text-[var(--foreground)]">
                  {isAr ? 'فاتورة إلكترونية ضريبية معتمدة' : 'Official Egyptian Tax Authority e-Invoice'}
                </h3>
                <span className="text-xs text-[var(--foreground)]/50 font-mono">
                  ETA VAT ID: 492-819-301 · {selectedInvoiceOrder.zatcaInvoiceNo}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInvoiceOrder(null)}
                className="w-8 h-8 rounded-full bg-[var(--secondary-color)] flex items-center justify-center font-bold text-sm text-[var(--foreground)] hover:opacity-80"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between text-[var(--foreground)]/70">
                <span>{isAr ? 'المطعم:' : 'Establishment:'}</span>
                <span className="font-bold text-[var(--foreground)]">مطاعم الراوية التراثية (مصر)</span>
              </div>
              <div className="flex justify-between text-[var(--foreground)]/70">
                <span>{isAr ? 'الفرع:' : 'Branch:'}</span>
                <span className="font-bold text-[var(--foreground)]">{selectedInvoiceOrder.branchName[locale]}</span>
              </div>
              <div className="flex justify-between text-[var(--foreground)]/70">
                <span>{isAr ? 'العميل:' : 'Customer:'}</span>
                <span className="font-bold text-[var(--foreground)]">{selectedInvoiceOrder.customerName}</span>
              </div>
              <div className="flex justify-between text-[var(--foreground)]/70">
                <span>{isAr ? 'وسيلة الدفع:' : 'Payment:'}</span>
                <span className="font-bold text-[var(--foreground)] uppercase">{selectedInvoiceOrder.paymentMethod}</span>
              </div>

              <div className="pt-3 border-t border-[var(--foreground)]/10 space-y-1.5">
                <div className="flex justify-between">
                  <span>{isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
                  <span>{selectedInvoiceOrder.subtotal.toFixed(2)} EGP</span>
                </div>
                <div className="flex justify-between">
                  <span>{isAr ? 'رسوم التوصيل:' : 'Delivery:'}</span>
                  <span>{selectedInvoiceOrder.deliveryFee.toFixed(2)} EGP</span>
                </div>
                <div className="flex justify-between">
                  <span>{isAr ? 'ضريبة القيمة المضافة (14٪ ETA):' : '14% Egyptian ETA VAT:'}</span>
                  <span>{selectedInvoiceOrder.vatAmount.toFixed(2)} EGP</span>
                </div>
                <div className="flex justify-between font-black text-sm pt-2 border-t border-[var(--foreground)]/10 text-[var(--foreground)]">
                  <span>{isAr ? 'الإجمالي الصافي:' : 'Total Amount Paid:'}</span>
                  <span>{selectedInvoiceOrder.total.toFixed(2)} EGP</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--secondary-color)] flex items-center justify-between gap-4">
              <div className="space-y-1 text-xs">
                <span className="font-bold text-[var(--foreground)] block">
                  {isAr ? 'رمز الاستجابة السريع ETA' : 'ETA QR Verification'}
                </span>
                <span className="text-[10px] text-[var(--foreground)]/50 block">
                  {isAr ? 'مطابق لمتطلبات الفوترة الإلكترونية المصرية' : 'CBE / ETA Electronic Billing Standard'}
                </span>
              </div>
              <div className="w-14 h-14 bg-white p-1 rounded-xl shadow-xs flex items-center justify-center font-mono text-[9px] text-black font-black text-center border border-black/10">
                ETA-QR
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedInvoiceOrder(null)}
              className="w-full h-11 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-sm hover:opacity-90 transition"
            >
              {isAr ? 'إغلاق الفاتورة' : 'Close Invoice'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
