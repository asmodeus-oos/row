'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { Order, OrderStatus } from '@/types/rawiya';
import { Button } from '@/components/ui/button';
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  QrCode, 
  ChevronRight, 
  ChevronLeft,
  Navigation,
  UtensilsCrossed,
  Receipt,
  X,
  FileText
} from 'lucide-react';

interface OrderTrackerProps {
  order?: Order | null;
  onBackToMenu: () => void;
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({ order: propOrder, onBackToMenu }) => {
  const { activeOrder, orders, locale, setActiveOrder } = useRawiya();
  const [showZatcaModal, setShowZatcaModal] = useState(false);

  const order = propOrder || activeOrder || orders[0];
  const isAr = locale === 'ar';

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 text-center">
        <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">
          {isAr ? 'لا توجد طلبات جارية حالياً' : 'No active orders found'}
        </h3>
        <p className="text-sm text-[var(--foreground)]/60 mb-6">
          {isAr ? 'ابدأ باختيار أطباقك من قائمة المنتجات والأقسام' : 'Start by exploring dishes from our product categories'}
        </p>
        <Button onClick={onBackToMenu} className="rounded-full px-6 bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold hover:opacity-90">
          {isAr ? 'العودة للقائمة' : 'Browse Menu'}
        </Button>
      </div>
    );
  }

  const steps: { key: OrderStatus; label: { ar: string; en: string }; desc: { ar: string; en: string } }[] = [
    {
      key: 'placed',
      label: { ar: 'تم استلام الطلب', en: 'Order Placed' },
      desc: { ar: 'وصل طلبك إلى نظام راوية المركزي', en: 'Received by central system' }
    },
    {
      key: 'confirmed',
      label: { ar: 'تأكيد الفرع', en: 'Branch Confirmed' },
      desc: { ar: 'تم التحقق وتجهيز المكونات الطازجة', en: 'Ingredients prepped at branch' }
    },
    {
      key: 'preparing',
      label: { ar: 'جاري الطهي الفاخر', en: 'Culinary Crafting' },
      desc: { ar: 'الشيف يطهو أطباقك على الأصول', en: 'Chef crafting on slow embers' }
    },
    {
      key: 'ready',
      label: { ar: 'جاهز وتغليف حراري', en: 'Ready & Packed' },
      desc: { ar: 'تم فحص الجودة والتغليف الفاخر', en: 'Quality inspected in thermal box' }
    },
    {
      key: 'dispatched',
      label: { ar: 'في الطريق إليك', en: 'Out for Delivery' },
      desc: { ar: 'الكابتن انطلق باتجاه موقعك', en: 'Driver en route to your pin' }
    },
    {
      key: 'delivered',
      label: { ar: 'تم التسليم بالهناء', en: 'Delivered' },
      desc: { ar: 'نتمنى لك تجربة راوية استثنائية', en: 'Bon appétit & welcome to Rawiya' }
    }
  ];

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'placed': return 0;
      case 'confirmed': return 1;
      case 'preparing': return 2;
      case 'ready': return 3;
      case 'dispatched': return 4;
      case 'delivered': return 5;
      default: return 1;
    }
  };

  const currentStepIdx = getStepIndex(order.status);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-8 animate-in fade-in duration-300">
      {/* Top Bar with Back and Invoice Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={onBackToMenu}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]/70 hover:text-[var(--foreground)] transition-colors"
        >
          {isAr ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          <span>{isAr ? 'العودة إلى قائمة الأطباق والمنتجات' : 'Back to Menu & Products'}</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowZatcaModal(true)}
            className="rounded-full px-6 h-12 bg-[var(--card-white)] text-[var(--foreground)] hover:opacity-80 shadow-plush-pill flex items-center gap-2 text-xs font-bold border-0 transition-all"
          >
            <QrCode className="w-4 h-4 text-[var(--foreground)]" />
            <span>{isAr ? 'الإيصال الضريبي الإلكتروني (مصلحة الضرائب)' : 'ETA Tax E-Receipt'}</span>
          </button>
        </div>
      </div>

      {/* Main Order Status Card */}
      <div className="p-6 md:p-10 rounded-[44px] bg-[var(--surface-color)] text-[var(--foreground)] shadow-plush-card relative overflow-hidden border border-[var(--foreground)]/5">
        {/* Order Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[var(--foreground)]/10">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <span className="font-mono text-xs font-extrabold px-3 py-1 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] tracking-wider">
                {order.orderNo}
              </span>
              <span className="text-xs text-[var(--foreground)]/50">
                {order.createdAt}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[var(--foreground)]">
              {order.orderType === 'delivery' 
                ? (isAr ? 'تتبع طلب التوصيل السريع' : 'Live Delivery Tracking')
                : (isAr ? 'طلب استلام من الفرع' : 'Branch Pickup Order')}
            </h1>
            <p className="text-xs md:text-sm text-[var(--foreground)]/70 mt-1">
              {order.branchName[locale]} — {order.deliveryAddress || order.branchName[locale]}
            </p>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-[28px] bg-[var(--secondary-color)]/60">
            <Clock className="w-8 h-8 text-[var(--foreground)] animate-pulse" />
            <div>
              <div className="text-xs text-[var(--foreground)]/60">
                {isAr ? 'الوقت التقديري للوصول' : 'Estimated Arrival'}
              </div>
              <div className="text-xl md:text-2xl font-black text-[var(--foreground)]">
                {order.estimatedMinutes} {isAr ? 'دقيقة' : 'mins'}
              </div>
            </div>
          </div>
        </div>

        {/* Status Stepper (Nestify Plush Pill Progress) */}
        <div className="py-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {steps.map((st, idx) => {
              const isDone = idx < currentStepIdx;
              const isCurrent = idx === currentStepIdx;

              return (
                <div
                  key={st.key}
                  className={`p-3.5 rounded-[24px] flex flex-col justify-between transition-all duration-300 ${
                    isCurrent
                      ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold shadow-plush-pill'
                      : isDone
                      ? 'bg-[var(--secondary-color)]/80 text-[var(--foreground)] font-medium shadow-xs'
                      : 'bg-[var(--secondary-color)]/30 text-[var(--foreground)]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold">0{idx + 1}</span>
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : isCurrent ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-white dark:bg-stone-950" />
                    ) : null}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-tight">{st.label[locale]}</h4>
                    <p className={`text-[10px] mt-1 line-clamp-2 ${isCurrent ? 'text-white/80 dark:text-stone-950/80 font-normal' : 'opacity-70'}`}>
                      {st.desc[locale]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Map Simulation & Driver Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
          {/* Simulated Dark Luxury GPS Map */}
          <div className="lg:col-span-2 relative h-64 md:h-80 rounded-[32px] overflow-hidden bg-stone-950 shadow-inner flex flex-col justify-between p-6">
            {/* Visual stylization of Cairo Nile & Zamalek roads */}
            <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Nile Corniche and 26th of July arterial roads */}
              <line x1="20%" x1-override="none" x2="80%" y2="100%" stroke="#71717a" strokeWidth="4" strokeDasharray="6 6" />
              <line x1="0" y1="40%" x2="100%" y2="60%" stroke="#4b5563" strokeWidth="3" />
              <line x1="10%" y1="90%" x2="90%" y2="20%" stroke="#374151" strokeWidth="2" />
            </svg>

            {/* Restaurant Pin */}
            <div className="relative z-10 flex items-center gap-2 bg-stone-900/90 text-stone-200 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md self-start border border-stone-700 shadow-sm">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>{order.branchName[locale]}</span>
            </div>

            {/* Moving Driver Marker */}
            <div className="relative z-10 self-center flex flex-col items-center">
              <div className="bg-white text-stone-950 px-3.5 py-1.5 rounded-full text-[11px] font-black shadow-plush-pill flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 fill-current" />
                <span>{order.driver?.name || (isAr ? 'كابتن راوية' : 'Rawiya Courier')}</span>
              </div>
              <div className="w-2.5 h-2.5 bg-white rotate-45 -mt-1 shadow-xs" />
            </div>

            {/* Customer Destination Pin */}
            <div className="relative z-10 flex items-center gap-2 bg-stone-900/90 text-emerald-400 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md self-end border border-emerald-500/20">
              <MapPin className="w-3.5 h-3.5" />
              <span className="truncate max-w-[200px]">{order.deliveryAddress || (isAr ? 'موقع العميل' : 'Customer Location')}</span>
            </div>
          </div>

          {/* Driver & Support Info */}
          <div className="flex flex-col justify-between p-6 rounded-[32px] bg-[var(--secondary-color)]/40 space-y-4">
            <div>
              <div className="text-xs font-bold text-[var(--foreground)]/70 uppercase tracking-wider mb-2">
                {isAr ? 'الكابتن المعتمد للتوصيل' : 'Designated Courier'}
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] font-extrabold flex items-center justify-center text-lg shadow-sm">
                  {order.driver?.name ? order.driver.name.charAt(0) : (isAr ? 'س' : 'D')}
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-[var(--foreground)]">
                    {order.driver?.name || (isAr ? 'سلطان الغامدي' : 'Sultan Al-Ghamdi')}
                  </h4>
                  <p className="text-xs text-[var(--foreground)]/60">
                    ⭐ {order.driver?.rating || '4.95'} • {order.driver?.vehicle || 'Toyota Land Cruiser'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href={`tel:${order.driver?.phone || '+966559876543'}`}
                className="w-full h-11 rounded-full bg-[var(--surface-color)] hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 text-[var(--foreground)] font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{isAr ? 'الاتصال بالكابتن' : 'Call Courier'}</span>
              </a>

              <a
                href="tel:920000000"
                className="w-full h-11 rounded-full bg-[var(--surface-color)]/50 hover:bg-[var(--surface-color)] text-[var(--foreground)]/80 font-medium text-xs flex items-center justify-center gap-2 transition-all"
              >
                <span>{isAr ? 'خدمة ضيوف راوية (9200)' : 'Rawiya Guest Concierge'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Order Items Summary */}
        <div className="mt-8 pt-8 border-t border-[var(--foreground)]/10">
          <h3 className="font-bold text-sm text-[var(--foreground)] mb-4">
            {isAr ? 'تفاصيل أطباق الطلب' : 'Ordered Culinary Items'}
          </h3>
          <div className="divide-y divide-[var(--foreground)]/5">
            {order.items.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name[locale]}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div>
                    <span className="font-bold text-[var(--foreground)] block">
                      {item.quantity}× {item.menuItem.name[locale]}
                    </span>
                    {item.selectedModifiers.map((m, i) => (
                      <span key={i} className="text-[11px] text-[var(--foreground)]/60 block">
                        + {m.name[locale]}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="font-extrabold text-[var(--foreground)]">
                  {item.itemTotal.toFixed(0)} {isAr ? 'ج.م' : 'EGP'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ETA Certified E-Receipt Modal */}
      {showZatcaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setShowZatcaModal(false)}
          />

          <div 
            className="relative z-10 w-full max-w-md bg-[var(--card-white)] text-[var(--foreground)] rounded-[44px] p-8 shadow-plush-modal space-y-6 border border-[var(--foreground)]/5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowZatcaModal(false)}
              className="absolute top-6 end-6 w-10 h-10 rounded-full bg-[var(--secondary-color)] flex items-center justify-center text-[var(--foreground)]/70 hover:text-[var(--foreground)] shadow-plush-pill transition-all"
            >
              <X className="w-4 h-4" />
            </button>

            {/* ETA E-Receipt Tax Header */}
            <div className="text-center space-y-1">
              <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-bold">
                ✓ ETA E-RECEIPT COMPLIANT
              </span>
              <h3 className="font-black text-xl text-[var(--foreground)]">
                {isAr ? 'شركة راوية للضيافة والمطاعم المصرية ش.م.م' : 'Rawiya Hospitality Egypt S.A.E.'}
              </h3>
              <p className="text-xs text-[var(--foreground)]/60 font-mono">
                {isAr ? 'رقم التسجيل الضريبي: 498-120-736' : 'Tax ID: 498-120-736'}
              </p>
              <p className="text-[11px] text-[var(--foreground)]/40 font-mono">
                {order.zatcaInvoiceNo}
              </p>
            </div>

            {/* Generated QR Code Simulation */}
            <div className="flex flex-col items-center justify-center p-6 bg-white dark:bg-stone-900 rounded-[28px] shadow-inner">
              <div className="w-44 h-44 bg-white p-2 flex items-center justify-center rounded-[20px]">
                {/* Visual SVG QR Code Matrix */}
                <svg viewBox="0 0 100 100" className="w-full h-full fill-stone-950">
                  {/* Outer corner finders */}
                  <rect x="5" y="5" width="25" height="25" rx="3" fill="none" stroke="black" strokeWidth="6"/>
                  <rect x="11" y="11" width="13" height="13" fill="black"/>
                  <rect x="70" y="5" width="25" height="25" rx="3" fill="none" stroke="black" strokeWidth="6"/>
                  <rect x="76" y="11" width="13" height="13" fill="black"/>
                  <rect x="5" y="70" width="25" height="25" rx="3" fill="none" stroke="black" strokeWidth="6"/>
                  <rect x="11" y="76" width="13" height="13" fill="black"/>
                  {/* Dense simulated payload cells */}
                  <circle cx="50" cy="20" r="3"/>
                  <circle cx="60" cy="30" r="3"/>
                  <circle cx="40" cy="50" r="4"/>
                  <circle cx="60" cy="60" r="3"/>
                  <circle cx="80" cy="80" r="4"/>
                  <rect x="36" y="15" width="6" height="6"/>
                  <rect x="45" y="35" width="8" height="8"/>
                  <rect x="65" y="45" width="6" height="6"/>
                  <rect x="50" y="65" width="7" height="7"/>
                  <rect x="75" y="65" width="5" height="5"/>
                  <rect x="20" y="45" width="6" height="6"/>
                  <rect x="45" y="78" width="6" height="6"/>
                </svg>
              </div>
              <span className="text-[10px] text-stone-500 dark:text-stone-400 mt-2 font-mono">
                {isAr ? 'امسح الرمز عبر منظومة الإيصال الإلكتروني - مصلحة الضرائب المصرية' : 'Scan via Egyptian Tax Authority (ETA) E-Receipt App'}
              </span>
            </div>

            {/* Breakdown */}
            <div className="space-y-1.5 text-xs text-[var(--foreground)]/80 font-mono border-t border-[var(--foreground)]/10 pt-4">
              <div className="flex justify-between">
                <span>{isAr ? 'المبلغ الخاضع للضريبة:' : 'Taxable Subtotal:'}</span>
                <span>{order.subtotal.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
              <div className="flex justify-between text-[var(--foreground)] font-semibold">
                <span>{isAr ? 'ضريبة القيمة المضافة (14٪):' : 'VAT (14% ETA):'}</span>
                <span>{order.vatAmount.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
              <div className="flex justify-between">
                <span>{isAr ? 'رسوم التوصيل:' : 'Delivery Fee:'}</span>
                <span>{order.deliveryFee.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[var(--foreground)] pt-2 border-t border-[var(--foreground)]/10">
                <span>{isAr ? 'المجموع شامل الضريبة:' : 'Total (Incl. VAT):'}</span>
                <span className="text-[var(--foreground)]">{order.total.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="w-full rounded-full h-12 bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 text-xs font-bold shadow-plush-pill flex items-center justify-center transition-all"
            >
              <FileText className="w-4 h-4 me-2" />
              <span>{isAr ? 'طباعة الفاتورة الضريبية' : 'Print Tax Invoice'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
