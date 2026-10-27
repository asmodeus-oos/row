'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { Button } from '@/components/ui/button';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  ArrowLeft,
  Sparkles, 
  Receipt,
  ShieldCheck,
  Tag
} from 'lucide-react';

interface CartDrawerProps {
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onProceedCheckout }) => {
  const { 
    cart, 
    cartDrawerOpen, 
    setCartDrawerOpen, 
    removeFromCart, 
    updateQuantity, 
    cartSubtotal, 
    cartVat, 
    deliveryFee, 
    cartTotal,
    orderType,
    locale,
    clearCart
  } = useRawiya();

  const isAr = locale === 'ar';
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  if (!cartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
        onClick={() => setCartDrawerOpen(false)}
      />

      {/* Floating Drawer Card (5px margin all around, rounded-[36px], deep elevation) */}
      <div 
        className="relative z-10 w-full max-w-md m-[5px] sm:m-3 md:m-4 h-[calc(100vh-10px)] sm:h-[calc(100vh-1.5rem)] md:h-[calc(100vh-2rem)] flex flex-col bg-[var(--surface-color)] text-[var(--foreground)] rounded-[36px] sm:rounded-[40px] md:rounded-[44px] shadow-plush-modal overflow-hidden border border-[var(--foreground)]/10 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-[var(--foreground)]/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--secondary-color)] flex items-center justify-center text-[var(--foreground)]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg text-[var(--foreground)]">
                {isAr ? 'سلة أطباقك' : 'Your Culinary Bag'}
              </h2>
              <span className="text-xs text-[var(--foreground)]/60">
                {cart.length} {isAr ? 'أطباق مختارة' : 'selected dishes'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-red-400 hover:text-red-300 px-3 py-1.5 rounded-full hover:bg-red-500/10 transition-colors"
              >
                {isAr ? 'تفريغ السلة' : 'Clear'}
              </button>
            )}
            <button
              onClick={() => setCartDrawerOpen(false)}
              className="w-10 h-10 rounded-full bg-[var(--secondary-color)] flex items-center justify-center text-[var(--foreground)] hover:scale-105 active:scale-95 transition-transform"
              aria-label={isAr ? 'إغلاق سلة المشتريات' : 'Close cart drawer'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-20 h-20 rounded-full bg-[var(--secondary-color)] flex items-center justify-center text-[var(--foreground)]">
                <Sparkles className="w-10 h-10 stroke-[1.5]" />
              </div>
              <h3 className="font-bold text-lg text-[var(--foreground)]">
                {isAr ? 'سلتك فارغة حالياً' : 'Your bag is empty'}
              </h3>
              <p className="text-sm text-[var(--foreground)]/60 max-w-xs leading-relaxed">
                {isAr 
                  ? 'استكشف قائمة المنتجات واختر أطباقاً أصيلة تعكس عراقة المطبخ المصري الملكي'
                  : 'Explore our product categories and select authentic dishes reflecting Egyptian royal heritage.'}
              </p>
              <button
                onClick={() => setCartDrawerOpen(false)}
                className="rounded-full px-7 h-12 bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-xs shadow-plush-pill hover:scale-105 active:scale-95 transition-all border-0"
              >
                {isAr ? 'تصفح قائمة الطعام والمنتجات' : 'Browse Menu & Products'}
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-[28px] bg-[var(--secondary-color)]/50 flex gap-4 items-start relative group transition-all hover:bg-[var(--secondary-color)]"
              >
                <img
                  src={item.menuItem.image}
                  alt={item.menuItem.name[locale]}
                  className="w-20 h-20 rounded-[20px] object-cover shrink-0 shadow-sm"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-sm text-[var(--foreground)] truncate">
                      {item.menuItem.name[locale]}
                    </h4>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-[var(--foreground)]/40 hover:text-red-400 p-1 transition-colors"
                      title={isAr ? 'حذف' : 'Remove'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {item.selectedModifiers.length > 0 && (
                    <div className="mt-1 space-y-0.5">
                      {item.selectedModifiers.map((mod, idx) => (
                        <p key={idx} className="text-xs text-[var(--foreground)]/60 truncate">
                          + {mod.name[locale]}
                        </p>
                      ))}
                    </div>
                  )}

                  {item.specialInstructions && (
                    <p className="text-xs italic text-[var(--foreground)]/60 mt-1 truncate">
                      "{item.specialInstructions}"
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between">
                    {/* Stepper */}
                    <div className="flex items-center gap-2 bg-[var(--surface-color)] px-2.5 py-1 rounded-full shadow-sm">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[var(--secondary-color)] text-[var(--foreground)]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold text-[var(--foreground)]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[var(--secondary-color)] text-[var(--foreground)]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="font-extrabold text-sm text-[var(--foreground)]">
                      {item.itemTotal.toFixed(0)} {isAr ? 'ج.م' : 'EGP'}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[var(--foreground)]/10 bg-[var(--surface-color)]/80 backdrop-blur-md space-y-4">
            {/* Promo Code Input */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Tag className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-[var(--foreground)]/40" />
                <input
                  type="text"
                  placeholder={isAr ? 'كود الخصم (جرب RAWIYA2026)' : 'Promo Code (try RAWIYA2026)'}
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full h-11 ps-10 pe-4 rounded-full bg-[var(--secondary-color)]/60 text-xs text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-stone-950 dark:focus:ring-white border-0"
                />
              </div>
              <Button
                variant="secondary"
                onClick={() => {
                  if (promoCode.trim().toUpperCase() === 'RAWIYA2026') {
                    setPromoApplied(true);
                  }
                }}
                className="rounded-full h-11 px-4 text-xs font-bold bg-stone-950 dark:bg-white text-white dark:text-stone-950 hover:opacity-90"
              >
                {promoApplied ? (isAr ? 'مطبق ✓' : 'Applied ✓') : (isAr ? 'تطبيق' : 'Apply')}
              </Button>
            </div>

            {/* Price Calculations (ETA 14% breakdown) */}
            <div className="p-4 rounded-[24px] bg-[var(--secondary-color)]/40 space-y-2 text-xs">
              <div className="flex justify-between text-[var(--foreground)]/70">
                <span>{isAr ? 'المجموع الفرعي' : 'Subtotal'}</span>
                <span className="font-semibold">{cartSubtotal.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
              <div className="flex justify-between text-[var(--foreground)]/70">
                <span className="flex items-center gap-1">
                  <Receipt className="w-3.5 h-3.5 text-[var(--foreground)]" />
                  {isAr ? 'ضريبة القيمة المضافة (14٪ مصلحة الضرائب المصرية)' : 'VAT (14% ETA Compliant)'}
                </span>
                <span className="font-semibold">{cartVat.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
              </div>
              <div className="flex justify-between text-[var(--foreground)]/70">
                <span>{orderType === 'delivery' ? (isAr ? 'رسوم التوصيل السريع' : 'Express Delivery Fee') : (isAr ? 'رسوم الاستلام من الفرع' : 'Pickup Fee')}</span>
                <span className="font-semibold">{deliveryFee === 0 ? (isAr ? 'مجاني' : 'Free') : `${deliveryFee.toFixed(2)} ${isAr ? 'ج.م' : 'EGP'}`}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-stone-900 dark:text-stone-100 font-semibold">
                  <span>{isAr ? 'خصم الراوية الخاص (10٪)' : 'Rawiya Promo (10%)'}</span>
                  <span>-{(cartSubtotal * 0.1).toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[var(--foreground)]/10 flex justify-between text-base font-extrabold text-[var(--foreground)]">
                <span>{isAr ? 'الإجمالي الكلي' : 'Total Amount'}</span>
                <span className="text-[var(--foreground)] font-black">
                  {(promoApplied ? cartTotal - cartSubtotal * 0.1 : cartTotal).toFixed(2)} {isAr ? 'ج.م' : 'EGP'}
                </span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              onClick={() => {
                setCartDrawerOpen(false);
                onProceedCheckout();
              }}
              className="w-full h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-extrabold text-base px-6 shadow-xl transition-all duration-300 flex items-center justify-between border-0"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-current" />
                <span>{isAr ? 'إتمام الطلب والدفع' : 'Proceed to Checkout'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>{(promoApplied ? cartTotal - cartSubtotal * 0.1 : cartTotal).toFixed(0)} {isAr ? 'ج.م' : 'EGP'}</span>
                {isAr ? <ArrowLeft className="w-5 h-5 stroke-[2.5]" /> : <ArrowRight className="w-5 h-5 stroke-[2.5]" />}
              </div>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
