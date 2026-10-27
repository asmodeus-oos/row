'use client';

import React from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  Heart, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft,
  Compass,
  Check
} from 'lucide-react';
import { MenuItem } from '@/types/rawiya';

export const WishlistSidebar: React.FC = () => {
  const {
    wishlist,
    wishlistDrawerOpen,
    setWishlistDrawerOpen,
    removeFromWishlist,
    clearWishlist,
    moveAllWishlistToCart,
    addToCart,
    setSelectedDish,
    locale,
  } = useRawiya();

  const isAr = locale === 'ar';

  if (!wishlistDrawerOpen) return null;

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    addToCart(item, 1, [], isAr ? 'أضيف من قائمة الرغبات' : 'Added from Wishlist');
  };

  const handleRemove = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    removeFromWishlist(id);
  };

  const handleSelectDish = (item: MenuItem) => {
    setSelectedDish(item);
    setWishlistDrawerOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-300">
      {/* Dimmed Ambient Backdrop with Deep Blur */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
        onClick={() => setWishlistDrawerOpen(false)}
      />

      {/* Floating Card Sidebar (5px margin on mobile, rounded-[36px], sliding big card) */}
      <div 
        className="relative z-10 w-full max-w-lg m-[5px] sm:m-4 lg:m-8 h-[calc(100vh-10px)] sm:h-[calc(100vh-2rem)] lg:h-[calc(100vh-4rem)] flex flex-col bg-[var(--card-white)] text-[var(--foreground)] rounded-[36px] sm:rounded-[44px] shadow-plush-modal overflow-hidden border border-[var(--foreground)]/10 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-6 sm:p-7 border-b border-[var(--foreground)]/10 flex items-center justify-between bg-[var(--card-white)] shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center text-red-500 shadow-inner">
              <Heart className="w-6 h-6 fill-red-500" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-xl text-[var(--foreground)] tracking-tight">
                  {isAr ? 'قائمة الرغبات التراثية' : 'Heirloom Wishlist'}
                </h2>
                <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]">
                  {wishlist.length} {isAr ? 'أطباق' : 'dishes'}
                </span>
              </div>
              <p className="text-xs text-[var(--foreground)]/60 font-medium mt-0.5">
                {isAr ? 'مجموعتك الشخصية من الأطباق والمنتجات المفضلة' : 'Curated collection of saved dishes & products'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setWishlistDrawerOpen(false)}
            className="w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]/70 hover:text-[var(--foreground)] flex items-center justify-center hover:scale-105 active:scale-95 transition shadow-sm"
            aria-label={isAr ? 'إغلاق قائمة الرغبات' : 'Close Wishlist'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-4">
          {wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-6">
              <div className="w-24 h-24 rounded-full bg-[var(--secondary-color)] flex items-center justify-center text-[var(--foreground)]/30 shadow-inner">
                <Heart className="w-12 h-12 stroke-[1.5]" />
              </div>
              <div className="space-y-2 max-w-sm">
                <h3 className="text-xl font-bold text-[var(--foreground)]">
                  {isAr ? 'قائمة أمنياتك خالية حالياً' : 'Your Wishlist is Empty'}
                </h3>
                <p className="text-xs text-[var(--foreground)]/60 leading-relaxed">
                  {isAr
                    ? 'احفظ أطباقك النجدية والبحرية المفضلة هنا للرجوع إليها والطلب السريع في أي وقت.'
                    : 'Save your favorite heirloom dishes and recipes here for effortless ordering anytime.'}
                </p>
              </div>
              <button
                onClick={() => setWishlistDrawerOpen(false)}
                className="h-12 px-7 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-plush-pill hover:scale-105 active:scale-95 transition-all"
              >
                {isAr ? 'تصفح قائمة الطعام' : 'Explore Heritage Dishes'}
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {wishlist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleSelectDish(item)}
                  className="group relative flex items-center justify-between p-4 sm:p-5 rounded-[28px] bg-[var(--secondary-color)]/50 hover:bg-[var(--secondary-color)] transition-all cursor-pointer shadow-plush-subtle border border-[var(--foreground)]/5 hover:scale-[1.01]"
                >
                  {/* Left: Artisan Circular Thumbnail + Details */}
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden shrink-0 ring-2 ring-[var(--foreground)]/10 shadow-md">
                      <img
                        src={item.image}
                        alt={item.name[locale]}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]/80">
                          {item.origin[locale]}
                        </span>
                        <span className="text-[10px] text-[var(--foreground)]/50">
                          {item.calories} {isAr ? 'سعرة' : 'kcal'}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm sm:text-base text-[var(--foreground)] truncate mt-1">
                        {item.name[locale]}
                      </h4>
                      <div className="text-[var(--foreground)] font-black text-sm mt-0.5">
                        {item.price} <span className="text-xs font-normal">{isAr ? 'ج.م' : 'EGP'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Quick Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0 ms-2">
                    {/* Add to Bag Button */}
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, item)}
                      className="h-11 px-4 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-xs flex items-center gap-1.5 shadow-sm hover:scale-105 active:scale-95 transition"
                      title={isAr ? 'أضف للسلة' : 'Add to Bag'}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{isAr ? 'أضف' : 'Add'}</span>
                    </button>

                    {/* Remove from Wishlist Button */}
                    <button
                      type="button"
                      onClick={(e) => handleRemove(e, item.id)}
                      className="w-10 h-10 rounded-full bg-[var(--card-white)] text-red-500 hover:bg-red-500/10 flex items-center justify-center transition shadow-sm hover:scale-105 active:scale-95"
                      title={isAr ? 'إزالة' : 'Remove'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {wishlist.length > 0 && (
          <div className="p-6 border-t border-[var(--foreground)]/10 bg-[var(--card-white)] space-y-3 shrink-0">
            {/* Move All to Cart CTA */}
            <button
              onClick={moveAllWishlistToCart}
              className="w-full h-14 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-sm shadow-plush-card hover:opacity-90 active:scale-[0.99] transition flex items-center justify-center gap-2.5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{isAr ? 'نقل جميع الأطباق إلى السلة' : 'Move All Dishes to Bag'}</span>
            </button>

            {/* Clear All Wishlist */}
            <button
              onClick={clearWishlist}
              className="w-full h-10 rounded-full text-xs font-semibold text-[var(--foreground)]/60 hover:text-red-500 hover:bg-red-500/10 transition flex items-center justify-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isAr ? 'تفريغ قائمة الرغبات' : 'Clear Wishlist'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
