'use client';

import React, { useState, useEffect } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { PaymentMethod, Order } from '@/types/rawiya';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  X, 
  MapPin, 
  Phone, 
  User, 
  CreditCard, 
  CheckCircle2, 
  Receipt, 
  Sparkles,
  Lock,
  Smartphone,
  Truck,
  ShoppingBag
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, onOrderSuccess }) => {
  const { 
    locale, 
    cart, 
    cartSubtotal, 
    cartVat, 
    deliveryFee, 
    cartTotal, 
    orderType, 
    setOrderType,
    activeBranch,
    placeOrder,
    currentCustomer 
  } = useRawiya();

  const isAr = locale === 'ar';

  const [customerName, setCustomerName] = useState(currentCustomer?.name || (isAr ? 'طارق الشناوي' : 'Tarek El-Shennawy'));
  const [customerPhone, setCustomerPhone] = useState(currentCustomer?.phone || '+20 10 847 2910');
  const [deliveryAddress, setDeliveryAddress] = useState(
    currentCustomer?.addresses?.[0]?.address || 
    (isAr ? 'حي الزمالك - شارع حسن صبري - عمارة 14' : 'Zamalek District - Hassan Sabry St - Bldg 14')
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('meeza');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (currentCustomer) {
      setCustomerName(currentCustomer.name);
      setCustomerPhone(currentCustomer.phone);
      if (currentCustomer.addresses?.[0]) {
        setDeliveryAddress(currentCustomer.addresses[0].address);
      }
    }
  }, [currentCustomer, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      // Create order via context
      const newOrder = placeOrder(paymentMethod, {
        name: customerName,
        phone: customerPhone,
        address: orderType === 'delivery' ? deliveryAddress : undefined,
      });

      // Fire festive celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
        });
      } catch (err) {
        console.error('Confetti error', err);
      }

      setIsSubmitting(false);
      onClose();
      onOrderSuccess(newOrder);
    }, 900);
  };

  const paymentOptions: { id: PaymentMethod; label: { ar: string; en: string }; iconText: string; desc: { ar: string; en: string } }[] = [
    {
      id: 'meeza',
      label: { ar: 'ميزة (بطاقة الدفع الوطنية)', en: 'Meeza National Debit' },
      iconText: 'ميزة Meeza',
      desc: { ar: 'دفع فوري آمن ومباشر عبر بطاقة ميزة الوطنية', en: 'Instant secure payment via Egyptian national Meeza card' }
    },
    {
      id: 'instapay',
      label: { ar: 'إنستاباي (InstaPay)', en: 'InstaPay (IPN Egypt)' },
      iconText: 'InstaPay',
      desc: { ar: 'تحويل لحظي مباشر عبر شبكة المدفوعات اللحظية', en: 'Instant bank transfer via Egyptian IPN network' }
    },
    {
      id: 'apple_pay',
      label: { ar: 'أبل باي (Apple Pay)', en: 'Apple Pay' },
      iconText: ' Pay',
      desc: { ar: 'ضغطة واحدة مع Face ID أو Touch ID', en: 'One-touch checkout with Biometrics' }
    },
    {
      id: 'fawry',
      label: { ar: 'فوري (Fawry Pay)', en: 'Fawry Pay' },
      iconText: 'فوري Fawry',
      desc: { ar: 'سداد فوري بكود مرجعي أو محفظة فوري', en: 'Instant pay with reference code or Fawry wallet' }
    },
    {
      id: 'cash_on_delivery',
      label: { ar: 'الدفع نقداً أو بالفيزا عند الاستلام', en: 'Cash / POS on Delivery' },
      iconText: 'POS / Cash',
      desc: { ar: 'سدد للكابتن عند وصول طلبك أو بالفرع', en: 'Pay directly to courier upon arrival' }
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-[5px] sm:p-4 md:p-8 animate-in fade-in duration-300">
      {/* 5% Floating Card Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Floating Card Modal (Double rounded 44px, borderless, tactile elevation) */}
      <div 
        className="relative z-10 w-full max-w-2xl max-h-[94vh] overflow-y-auto bg-[var(--surface-color)] text-[var(--foreground)] rounded-[32px] sm:rounded-[40px] md:rounded-[44px] shadow-plush-modal p-5 sm:p-8 md:p-10 border border-[var(--foreground)]/5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 end-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] hover:scale-105 active:scale-95 transition-transform"
          aria-label={isAr ? 'إغلاق النافذة' : 'Close modal'}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center shadow-inner">
            <Lock className="w-6 h-6 stroke-[2]" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-[var(--foreground)]">
              {isAr ? 'الدفع الآمن وإتمام الطلب' : 'Secure Checkout & Payment'}
            </h2>
            <p className="text-xs text-[var(--foreground)]/60 flex items-center gap-1.5 mt-0.5">
              <span>{isAr ? 'مشفر ومطابق لمنظومة الفاتورة والإيصال الإلكتروني (مصلحة الضرائب المصرية)' : 'ETA E-Receipt & Invoicing Compliant'}</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Order Service Fulfillment Option (Delivery vs Pickup) */}
          <div className="p-1.5 rounded-full bg-[var(--secondary-color)] flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOrderType('delivery')}
              className={`flex-1 h-12 rounded-full text-xs font-black transition-all flex items-center justify-center gap-2 shadow-sm ${
                orderType === 'delivery'
                  ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 ring-2 ring-stone-900/20 dark:ring-white/30'
                  : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>{isAr ? 'توصيل للمنزل' : 'Doorstep Delivery'}</span>
            </button>
            <button
              type="button"
              onClick={() => setOrderType('pickup')}
              className={`flex-1 h-12 rounded-full text-xs font-black transition-all flex items-center justify-center gap-2 shadow-sm ${
                orderType === 'pickup'
                  ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 ring-2 ring-stone-900/20 dark:ring-white/30'
                  : 'text-[var(--foreground)]/70 hover:text-[var(--foreground)]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{isAr ? 'استلام من الفرع' : 'Takeaway Pickup'}</span>
            </button>
          </div>

          {/* Customer Information */}
          <div className="p-5 rounded-[30px] bg-[var(--secondary-color)]/30 space-y-4">
            <h3 className="font-bold text-sm text-[var(--foreground)] flex items-center gap-2">
              <User className="w-4 h-4 text-[var(--foreground)]" />
              <span>{isAr ? 'بيانات العميل' : 'Customer Details'}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'الاسم الكريم' : 'Full Name'}
                </label>
                <Input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={isAr ? 'الاسم الثلاثي' : 'Your name'}
                  className="rounded-full bg-[var(--surface-color)] border-0 h-12 px-5 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'رقم المحمول المصري' : 'Egyptian Mobile Number'}
                </label>
                <div className="relative">
                  <Input
                    required
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+20 1X XXXX XXXX"
                    className="rounded-full bg-[var(--surface-color)] border-0 h-12 px-5 text-sm font-mono"
                  />
                  <Smartphone className="w-4 h-4 absolute end-4 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Delivery or Pickup Details */}
          <div className="p-5 rounded-[30px] bg-[var(--secondary-color)]/30 space-y-4">
            <h3 className="font-bold text-sm text-[var(--foreground)] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[var(--foreground)]" />
              <span>{orderType === 'delivery' ? (isAr ? 'عنوان التوصيل السريع' : 'Delivery Address') : (isAr ? 'فرع الاستلام' : 'Pickup Branch')}</span>
            </h3>

            {orderType === 'delivery' ? (
              <div className="space-y-2">
                {currentCustomer?.addresses && currentCustomer.addresses.length > 1 && (
                  <div className="flex flex-wrap gap-2 pb-1">
                    {currentCustomer.addresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => setDeliveryAddress(addr.address)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
                          deliveryAddress === addr.address
                            ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-xs'
                            : 'bg-[var(--surface-color)] text-[var(--foreground)]/70 hover:text-[var(--foreground)] border border-[var(--foreground)]/10'
                        }`}
                      >
                        <span>{addr.label}</span>
                        {addr.isDefault && <span className="text-[10px] opacity-80">★</span>}
                      </button>
                    ))}
                  </div>
                )}
                <Input
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder={isAr ? 'الحي، اسم الشارع، رقم الفيلا أو العمارة...' : 'District, Street name, Villa or Apartment #'}
                  className="rounded-full bg-[var(--surface-color)] border-0 h-12 px-5 text-sm"
                />
                <p className="text-[11px] text-[var(--foreground)]/60 mt-2 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[var(--foreground)] shrink-0" />
                  <span>{isAr ? 'التوصيل يتم بعناية فائقة بسيارات مجهزة مع حافظات حرارية' : 'Delivered in climate-controlled luxury thermal cases'}</span>
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-[22px] bg-[var(--surface-color)] text-xs flex justify-between items-center">
                <div>
                  <span className="font-bold text-[var(--foreground)] block text-sm">
                    {activeBranch.name[locale]}
                  </span>
                  <span className="text-[var(--foreground)]/70">{activeBranch.address[locale]}</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 font-semibold text-[11px]">
                  {isAr ? 'جاهز للاستلام خلال 20 دقيقة' : 'Ready in 20 mins'}
                </span>
              </div>
            )}
          </div>

          {/* Payment Method Selector */}
          <div className="p-5 rounded-[30px] bg-[var(--secondary-color)]/30 space-y-3">
            <h3 className="font-bold text-sm text-[var(--foreground)] flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[var(--foreground)]" />
              <span>{isAr ? 'طريقة الدفع في مصر' : 'Payment Method'}</span>
            </h3>

            <div className="space-y-2">
              {paymentOptions.map((opt) => {
                const selected = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`w-full p-3.5 rounded-[24px] flex items-center justify-between transition-all duration-200 text-start ${
                      selected
                        ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold shadow-md'
                        : 'bg-[var(--surface-color)] text-[var(--foreground)] hover:bg-[var(--secondary-color)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                        selected ? 'bg-white dark:bg-stone-950 text-stone-950 dark:text-white' : 'border border-[var(--foreground)]/20'
                      }`}>
                        {selected && <CheckCircle2 className="w-4 h-4 fill-current text-current" />}
                      </div>
                      <div>
                        <div className="font-bold text-sm">{opt.label[locale]}</div>
                        <div className={`text-xs ${selected ? 'text-white/80 dark:text-stone-900/80 font-medium' : 'text-[var(--foreground)]/60'}`}>
                          {opt.desc[locale]}
                        </div>
                      </div>
                    </div>

                    <span className={`text-xs px-2.5 py-1 rounded-full font-mono font-bold ${
                      selected ? 'bg-white/20 dark:bg-black/20 text-white dark:text-stone-950' : 'bg-[var(--secondary-color)] text-[var(--foreground)]/80'
                    }`}>
                      {opt.iconText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ETA Certified E-Receipt Summary Preview */}
          <div className="p-5 rounded-[30px] bg-[var(--secondary-color)]/50 border border-[var(--foreground)]/10 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[var(--foreground)] font-bold">
              <span className="flex items-center gap-1.5">
                <Receipt className="w-4 h-4" />
                {isAr ? 'إيصال إلكتروني معتمد (مصلحة الضرائب المصرية)' : 'ETA Certified E-Receipt (Egyptian Tax Authority)'}
              </span>
              <span className="font-mono text-[10px] bg-[var(--secondary-color)] px-2 py-0.5 rounded-full">
                VAT # 498-120-736
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-[var(--foreground)]/80 pt-1 border-t border-[var(--foreground)]/10">
              <div className="flex justify-between">
                <span>{isAr ? 'المجموع الخاضع للضريبة' : 'Taxable Subtotal'}</span>
                <span>{cartSubtotal.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
              <div className="flex justify-between">
                <span>{isAr ? 'ضريبة القيمة المضافة (14٪)' : 'VAT Amount (14%)'}</span>
                <span>{cartVat.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
              {orderType === 'delivery' && (
                <div className="flex justify-between">
                  <span>{isAr ? 'رسوم التوصيل' : 'Delivery Fee'}</span>
                  <span>{deliveryFee.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-[var(--foreground)] pt-2 border-t border-[var(--foreground)]/10">
                <span>{isAr ? 'المبلغ الإجمالي المستحق' : 'Total Due'}</span>
                <span className="text-[var(--foreground)] font-black">{cartTotal.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting || cart.length === 0}
            className="w-full h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-extrabold text-base shadow-xl transition-all duration-300 flex items-center justify-center gap-2 border-0"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin" />
                <span>{isAr ? 'جاري إصدار الإيصال الإلكتروني وتأكيد الطلب...' : 'Issuing ETA E-Receipt & Confirming...'}</span>
              </div>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>{isAr ? 'تأكيد ودفع' : 'Confirm & Pay'} — {cartTotal.toFixed(0)} {isAr ? 'ج.م' : 'EGP'}</span>
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};
