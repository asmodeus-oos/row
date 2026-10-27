'use client';

import React, { useRef } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { MenuItem } from '@/types/rawiya';
import { 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Compass,
  Star,
  Coffee,
  GlassWater
} from 'lucide-react';

// Swiper React components and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface BeveragesSwiperCarouselProps {
  onOpenDishDetail: (dish: MenuItem) => void;
}

export const BeveragesSwiperCarousel: React.FC<BeveragesSwiperCarouselProps> = ({
  onOpenDishDetail,
}) => {
  const { menuItems, addToCart, isInWishlist, toggleWishlist, locale } = useRawiya();
  const isAr = locale === 'ar';
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Filter dedicated drinks and artisanal infusions
  const drinkItems = React.useMemo(() => {
    return menuItems.filter((item) => item.category === 'drinks');
  }, [menuItems]);

  if (!mounted) {
    return (
      <div className="w-full mt-4 sm:mt-6 space-y-6 animate-pulse select-none">
        <div className="h-8 w-64 bg-[var(--card-white)]/60 rounded-full" />
        <div className="h-80 rounded-[36px] bg-[var(--card-white)]/50" />
      </div>
    );
  }

  return (
    <div className="w-full mt-4 sm:mt-6 space-y-6 animate-fade-in select-none">
      {/* Section Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black tracking-widest text-[var(--foreground)] uppercase">
            <Coffee className="w-4 h-4 text-[var(--foreground)]" />
            <span>{isAr ? 'مجلس التقطير ومشروبات الضيافة الملكية (معرض Swiper)' : 'Artisan Sips & Royal Infusions (Interactive Swiper)'}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)] tracking-tight mt-1">
            {isAr ? 'مشروبات راوية والتقطير البارد الفاخر' : 'Royal Cold-Drip & Heritage Elixirs'}
          </h3>
        </div>

        {/* Custom Chevron Navigation Pill Controls */}
        <div className="flex items-center gap-2.5">
          <button
            ref={prevRef}
            type="button"
            className="w-12 h-12 rounded-full bg-[var(--card-white)] text-[var(--foreground)] shadow-plush-pill flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
            aria-label={isAr ? 'المشروب السابق' : 'Previous drink slide'}
            title={isAr ? 'المشروب السابق' : 'Previous drink slide'}
          >
            {isAr ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
          <button
            ref={nextRef}
            type="button"
            className="w-12 h-12 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-plush-pill flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
            aria-label={isAr ? 'المشروب التالي' : 'Next drink slide'}
            title={isAr ? 'المشروب التالي' : 'Next drink slide'}
          >
            {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Swiper Carousel Container */}
      <div className="w-full">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, A11y]}
          spaceBetween={20}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 2.15, spaceBetween: 24 },
            1024: { slidesPerView: 3.15, spaceBetween: 28 },
            1400: { slidesPerView: 4.1, spaceBetween: 32 },
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            if (typeof swiper.params.navigation !== 'boolean' && swiper.params.navigation) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          className="pb-10 !overflow-visible"
        >
          {drinkItems.map((drink) => {
            const favorited = isInWishlist(drink.id);

            return (
              <SwiperSlide key={drink.id} className="h-auto">
                <div 
                  onClick={() => onOpenDishDetail(drink)}
                  className="h-full bg-[var(--card-white)] rounded-[38px] p-7 shadow-plush-card flex flex-col justify-between cursor-pointer group hover:scale-[1.01] transition-all duration-300"
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-black px-3.5 py-1.5 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" />
                        <span>{drink.origin[locale]}</span>
                      </span>

                      <div className="flex items-center gap-1.5 text-xs font-black text-[var(--foreground)] bg-[var(--secondary-color)] px-3 py-1 rounded-full shadow-xs">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{drink.rating}</span>
                      </div>
                    </div>

                    {/* Artisan Drink Visual with Floating Depth */}
                    <div className="relative w-full h-48 rounded-[28px] overflow-hidden mb-5 shadow-inner">
                      <img
                        src={drink.image}
                        alt={drink.name[locale]}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      
                      {/* Heritage Tag Overlay */}
                      <div className="absolute bottom-3 start-3">
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-black/60 text-white backdrop-blur-md flex items-center gap-1.5">
                          <GlassWater className="w-3 h-3 text-stone-300" />
                          <span>
                            {typeof drink.heritageEra === 'object'
                              ? drink.heritageEra[locale]
                              : drink.heritageEra || (isAr ? 'تقطير يدوي' : 'Artisan Infusion')}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Drink Title & Description */}
                    <h4 className="font-black text-lg sm:text-xl text-[var(--foreground)] tracking-tight line-clamp-1 group-hover:opacity-80 transition-colors">
                      {drink.name[locale]}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--foreground)]/65 line-clamp-2 mt-1.5 leading-relaxed font-light">
                      {drink.description[locale]}
                    </p>
                  </div>

                  {/* Bottom Price & Quick Triggers */}
                  <div className="pt-6 mt-6 flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-black text-[var(--foreground)] leading-none">
                        {drink.price} <span className="text-xs font-bold text-[var(--foreground)]/70">{isAr ? 'ج.م' : 'EGP'}</span>
                      </div>
                      <span className="text-[11px] text-[var(--foreground)]/50 font-normal block mt-1">
                        {drink.calories} {isAr ? 'سعرة حرارية' : 'kcal'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5" onClick={(e) => e.stopPropagation()}>
                      {/* Wishlist Quick Toggle */}
                      <button
                        type="button"
                        onClick={() => toggleWishlist(drink)}
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-plush-pill hover:scale-105 active:scale-95 shrink-0 ${
                          favorited
                            ? 'bg-rose-500/15 text-rose-500 ring-2 ring-rose-500/30 scale-105'
                            : 'bg-[var(--secondary-color)]/80 hover:bg-[var(--secondary-color)] text-[var(--foreground)]/70 hover:text-rose-500'
                        }`}
                        title={isAr ? (favorited ? 'إزالة من المفضلة' : 'حفظ في المفضلة') : (favorited ? 'Remove from Wishlist' : 'Save to Wishlist')}
                        aria-label={isAr ? (favorited ? 'إزالة من المفضلة' : 'حفظ في المفضلة') : (favorited ? 'Remove from Wishlist' : 'Save to Wishlist')}
                      >
                        <Heart className={`w-5 h-5 transition-transform ${favorited ? 'fill-rose-500 text-rose-500 scale-110' : 'stroke-[2]'}`} />
                      </button>

                      {/* Add to Bag Quick Trigger */}
                      <button
                        type="button"
                        onClick={() => addToCart(drink, 1)}
                        className="h-12 px-6 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-plush-pill hover:scale-105 active:scale-95 transition-all shrink-0"
                        title={isAr ? 'إضافة للحقيبة' : 'Add to Bag'}
                        aria-label={isAr ? 'إضافة للحقيبة' : 'Add to Bag'}
                      >
                        <ShoppingBag className="w-4 h-4 stroke-[2.2]" />
                        <span>{isAr ? 'أضف للحقيبة' : 'Add to Bag'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};
