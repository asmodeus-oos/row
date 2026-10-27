'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { Order } from '@/types/rawiya';
import { Button } from '@/components/ui/button';
import { 
  Navigation, 
  Phone, 
  MapPin, 
  DollarSign, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  Car,
  Compass,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Banknote
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DriverPortalView: React.FC = () => {
  const { orders, updateOrderStatus, locale } = useRawiya();
  const isAr = locale === 'ar';

  const [isOnline, setIsOnline] = useState(true);
  const [cashCollectedTotal, setCashCollectedTotal] = useState(380);

  // Filter orders assigned or ready for dispatch
  const activeDeliveries = orders.filter(
    (o) => o.orderType === 'delivery' && (o.status === 'ready' || o.status === 'dispatched')
  );

  const handleStartDelivery = (orderId: string) => {
    updateOrderStatus(orderId, 'dispatched');
  };

  const handleCompleteDelivery = (order: Order) => {
    updateOrderStatus(order.id, 'delivered');
    if (order.paymentMethod === 'cash_on_delivery') {
      setCashCollectedTotal((prev) => prev + order.total);
    }
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
      });
    } catch {}
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-in fade-in duration-300">
      {/* Top Driver Shift Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--foreground)]/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-3 h-3 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-stone-500'}`} />
            <span className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">
              {isAr ? 'بوابة كابتن التوصيل الفاخر' : 'Luxury Courier Portal'}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-[var(--foreground)]">
            {isAr ? 'كابتن محمد الصاوي' : 'Captain Mohamed El-Sawi'}
          </h1>
          <p className="text-xs text-[var(--foreground)]/60">
            Nissan Sunny • ق هـ ر 8492 • ⭐ 4.96
          </p>
        </div>

        {/* Shift Toggle */}
        <button
          onClick={() => setIsOnline(!isOnline)}
          className={`h-12 px-6 rounded-full text-xs font-extrabold transition-all flex items-center gap-2 ${
            isOnline
              ? 'bg-emerald-500 text-stone-950 shadow-lg'
              : 'bg-stone-800 text-stone-400'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-white" />
          <span>{isOnline ? (isAr ? 'متصل وجاهز للطلبات' : 'Online & Ready') : (isAr ? 'في استراحة' : 'On Break')}</span>
        </button>
      </div>

      {/* Driver Shift Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-[28px] bg-[var(--surface-color)] shadow-md space-y-1">
          <span className="text-xs font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'الطلبات المنجزة اليوم' : 'Delivered Today'}
          </span>
          <div className="text-2xl font-black text-[var(--foreground)]">8</div>
          <span className="text-[10px] text-emerald-500 font-semibold">{isAr ? '100٪ في الوقت المحدد' : '100% on-time'}</span>
        </div>

        <div className="p-5 rounded-[28px] bg-[var(--surface-color)] shadow-md space-y-1">
          <span className="text-xs font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'عهدة النقد المحصّل (COD)' : 'Cash Collected'}
          </span>
          <div className="text-2xl font-black text-[var(--foreground)]">
            {cashCollectedTotal} <span className="text-xs font-normal">{isAr ? 'ج.م' : 'EGP'}</span>
          </div>
          <span className="text-[10px] text-[var(--foreground)]/50">{isAr ? 'جاهزة للتسوية المالية' : 'Ready for settlement'}</span>
        </div>

        <div className="p-5 rounded-[28px] bg-[var(--surface-color)] shadow-md space-y-1">
          <span className="text-xs font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'إكراميات الضيوف (Tips)' : 'Tips Earned'}
          </span>
          <div className="text-2xl font-black text-emerald-500">
            120 <span className="text-xs font-normal">{isAr ? 'ج.م' : 'EGP'}</span>
          </div>
          <span className="text-[10px] text-emerald-500 font-semibold">{isAr ? 'مباشرة في محفظتك' : 'Directly to wallet'}</span>
        </div>

        <div className="p-5 rounded-[28px] bg-[var(--surface-color)] shadow-md space-y-1">
          <span className="text-xs font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'المسافة المقطوعة' : 'Distance Driven'}
          </span>
          <div className="text-2xl font-black text-[var(--foreground)]">
            48 <span className="text-xs font-normal">{isAr ? 'كم' : 'km'}</span>
          </div>
          <span className="text-[10px] text-[var(--foreground)]/50">{isAr ? 'قطاع الزمالك والدقي' : 'Zamalek & Dokki zone'}</span>
        </div>
      </div>

      {/* Active Delivery Orders */}
      <div className="space-y-6">
        <h2 className="text-xl font-extrabold text-[var(--foreground)]">
          {isAr ? 'الطلبات المسندة للتوصيل الفوري' : 'Assigned Deliveries for Dispatch'}
        </h2>

        {activeDeliveries.length === 0 ? (
          <div className="p-16 rounded-[44px] bg-[var(--surface-color)] text-center space-y-4 shadow-xl">
            <div className="w-20 h-20 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] mx-auto flex items-center justify-center">
              <Car className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-bold text-[var(--foreground)]">
              {isAr ? 'لا توجد طلبات معلقة للتوصيل حالياً' : 'No pending deliveries at this moment'}
            </h3>
            <p className="text-xs text-[var(--foreground)]/60 max-w-sm mx-auto">
              {isAr ? 'ستتلقى إشعاراً فور خروج طبق جديد من مطبخ راوية.' : 'You will be notified once kitchen readies the next order.'}
            </p>
          </div>
        ) : (
          activeDeliveries.map((ord) => (
            <div
              key={ord.id}
              className="p-6 md:p-8 rounded-[40px] bg-[var(--surface-color)] text-[var(--foreground)] shadow-plush-card space-y-6 border border-[var(--foreground)]/5"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--foreground)]/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center">
                    <Navigation className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-black text-[var(--foreground)]">
                      {ord.orderNo}
                    </span>
                    <h3 className="font-black text-lg text-[var(--foreground)]">
                      {ord.customerName}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    ord.status === 'dispatched'
                      ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950'
                      : 'bg-[var(--secondary-color)] text-[var(--foreground)]'
                  }`}>
                    {ord.status === 'dispatched'
                      ? (isAr ? 'في الطريق الآن' : 'En Route')
                      : (isAr ? 'جاهز بالفرع للاستلام' : 'Ready at Branch')}
                  </span>
                </div>
              </div>

              {/* Destination & Actionable Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-[26px] bg-[var(--secondary-color)]/40 space-y-2">
                  <span className="text-xs font-bold text-[var(--foreground)]/70 uppercase flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {isAr ? 'عنوان التسليم' : 'Delivery Address'}
                  </span>
                  <p className="font-semibold text-sm text-[var(--foreground)]">
                    {ord.deliveryAddress || 'حي الملقا - الرياض'}
                  </p>
                  <p className="text-xs text-[var(--foreground)]/60">
                    {isAr ? 'المسافة: 4.8 كم • الوقت المتوقع: 14 دقيقة' : 'Distance: 4.8 km • ETA: 14 mins'}
                  </p>
                </div>

                <div className="p-4 rounded-[26px] bg-[var(--secondary-color)]/40 space-y-2">
                  <span className="text-xs font-bold text-[var(--foreground)]/70 uppercase flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5" />
                    {isAr ? 'طريقة التحصيل والدفع' : 'Payment Collection'}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm flex items-center gap-1.5">
                      {ord.paymentMethod === 'cash_on_delivery' ? (
                        <>
                          <Banknote className="w-4 h-4 text-[var(--foreground)]" />
                          <span>{isAr ? 'تحصيل نقدي (COD)' : 'Cash Collection'}</span>
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-4 h-4 text-emerald-500" />
                          <span>{isAr ? 'مدفوع إلكترونياً (ميزة / إنستاباي)' : 'Pre-paid Online (Meeza / InstaPay)'}</span>
                        </>
                      )}
                    </span>
                    <span className="font-extrabold text-base text-[var(--foreground)]">
                      {ord.total.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Driver Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <a
                  href={`tel:${ord.customerPhone}`}
                  className="w-full sm:w-auto flex-1 h-12 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--secondary-color)]/80 text-[var(--foreground)] font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-emerald-500" />
                  <span>{isAr ? 'الاتصال بالعميل' : 'Call Customer'} ({ord.customerPhone})</span>
                </a>

                {ord.status === 'ready' ? (
                  <Button
                    onClick={() => handleStartDelivery(ord.id)}
                    className="w-full sm:w-auto flex-1 h-12 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-xs shadow-md border-0"
                  >
                    <Navigation className="w-4 h-4 me-1.5" />
                    <span>{isAr ? 'استلام الطلب وبدء مسار الرحلة' : 'Accept & Start Route'}</span>
                  </Button>
                ) : (
                  <Button
                    onClick={() => handleCompleteDelivery(ord)}
                    className="w-full sm:w-auto flex-1 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-xs shadow-md border-0"
                  >
                    <CheckCircle2 className="w-4 h-4 me-1.5" />
                    <span>{isAr ? 'تأكيد التسليم بنجاح للعميل' : 'Confirm Delivered to Guest'}</span>
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
