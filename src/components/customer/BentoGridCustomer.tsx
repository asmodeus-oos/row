'use client';

import React, { useState, useEffect } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { MenuItem } from '@/types/rawiya';
import { HeritageSwiperCarousel } from '@/components/customer/HeritageSwiperCarousel';
import { BeveragesSwiperCarousel } from '@/components/customer/BeveragesSwiperCarousel';
import useEmblaCarousel from 'embla-carousel-react';
import { 
  Heart, 
  ShoppingBag, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpRight, 
  Sparkles, 
  Flame, 
  Compass,
  Star,
  Tag,
  Users,
  Calendar,
  Check,
  UtensilsCrossed,
  Coffee,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface FeastItem {
  id: 'mahrousa' | 'alexandrian' | 'abdeen';
  tabLabel: { ar: string; en: string };
  name: { ar: string; en: string };
  tagline: { ar: string; en: string };
  guests: { ar: string; en: string };
  guestsCount: number;
  price: number;
  perPerson: number;
  savings: { ar: string; en: string };
  image: string;
  perk: { ar: string; en: string };
  dishes: {
    name: { ar: string; en: string };
    course: { ar: string; en: string };
    dishId: string;
  }[];
}

const CURATED_FEASTS: FeastItem[] = [
  {
    id: 'mahrousa',
    tabLabel: { ar: 'مائدة المحروسة (4-6)', en: 'Mahrousa Nile (4-6)' },
    name: { ar: 'وليمة المحروسة ونيل القاهرة', en: 'Grand Mahrousa Nile Banquet' },
    tagline: { ar: 'أطايب المطبخ المصري الملكي مع فتة الموزات البلدي وطواجن العكاوي وبصارة الصعيد', en: 'Heirloom Egyptian feast with baladi lamb shank fatta, oxtail claypot, and artisanal mezze' },
    guests: { ar: '4 - 6 ضيوف', en: '4 - 6 Guests' },
    guestsCount: 5,
    price: 1450,
    perPerson: 290,
    savings: { ar: 'وفر 280 ج.م', en: 'Save 280 EGP' },
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
    perk: { ar: 'يشمل مجاناً: إبريق شاي زرادية بالنعناع السيوي مع مبخرة مسك ولبان دكر فاخر', en: 'Complimentary Siwa Mint Teapot & Alexandria Musk Service' },
    dishes: [
      { name: { ar: 'فتة الموزة الضاني بالخل والثوم', en: 'Lamb Shank Baladi Fatta' }, course: { ar: 'طبق رئيسي', en: 'Main' }, dishId: 'item-mandi-lamb' },
      { name: { ar: 'بصارة صعيدية أصيلة بالتقلية', en: 'Sa\'idi Artisan Bissara' }, course: { ar: 'مقبلات', en: 'Mezze' }, dishId: 'item-truffle-hummus' },
      { name: { ar: 'أم علي المحروسة بالقشطة البلدي', en: 'Royal Baladi Umm Ali' }, course: { ar: 'حلوى', en: 'Dessert' }, dishId: 'item-umm-ali' },
      { name: { ar: 'كركديه أسواني مثلج بالنعناع', en: 'Aswan Wild Hibiscus' }, course: { ar: 'مشروب', en: 'Beverage' }, dishId: 'item-karkadeh-wild-mint' },
    ]
  },
  {
    id: 'alexandrian',
    tabLabel: { ar: 'عروس البحر (2-4)', en: 'Alexandrian Sea (2-4)' },
    name: { ar: 'وليمة صيادية بحري الإسكندرية', en: 'Alexandrian Seafood Feast' },
    tagline: { ar: 'صيد اليوم من بحر الإسكندرية سنجاري على الجمر مع أرز الصيادية البني وسلطات بحري', en: 'Fresh Mediterranean catch baked Singari style with brown Sayadiya rice and coastal mezze' },
    guests: { ar: '2 - 4 ضيوف', en: '2 - 4 Guests' },
    guestsCount: 3,
    price: 1180,
    perPerson: 295,
    savings: { ar: 'وفر 220 ج.م', en: 'Save 220 EGP' },
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800',
    perk: { ar: 'يشمل مجاناً: سوبيا الرحماني الإسكندرانية المثلجة بجوز الهند البلدي', en: 'Complimentary Alexandrian Sobia El-Rahmani' },
    dishes: [
      { name: { ar: 'قاروص البحر المتوسط سنجاري إسكندراني', en: 'Mediterranean Singari Seabass' }, course: { ar: 'طبق رئيسي', en: 'Main' }, dishId: 'item-seabass' },
      { name: { ar: 'بابا غنوج بالرمان والكمون البلدي', en: 'Smoked Baladi Baba Ghanoush' }, course: { ar: 'مقبلات', en: 'Mezze' }, dishId: 'item-mutabbal' },
      { name: { ar: 'أرز معمر حلو بالقشطة الفلاحي', en: 'Sweet Me\'ammar Rice Pudding' }, course: { ar: 'حلوى', en: 'Dessert' }, dishId: 'item-camel-milk-golden-drip' },
      { name: { ar: 'خروب صعيدي مثلج ومصفى', en: 'Sa\'idi Iced Carob Nectar' }, course: { ar: 'مشروب', en: 'Beverage' }, dishId: 'item-medina-rose-drip' },
    ]
  },
  {
    id: 'abdeen',
    tabLabel: { ar: 'قصر عابدين (8-10)', en: 'Abdeen Palace (8-10)' },
    name: { ar: 'مأدبة قصر عابدين الخديوية الكبرى', en: 'Grand Khedivial Abdeen Palace Banquet' },
    tagline: { ar: 'أعلى مراتب الفخامة والضيافة المصرية الملكية للمناسبات الكبرى مع خدمة التشريفات الخاصة', en: 'The pinnacle of Royal Egyptian hospitality for prestigious gatherings, VIP guests, and grand galas' },
    guests: { ar: '8 - 10 ضيوف', en: '8 - 10 Guests' },
    guestsCount: 9,
    price: 3200,
    perPerson: 355,
    savings: { ar: 'وفر 650 ج.م', en: 'Save 650 EGP' },
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
    perk: { ar: 'يشمل مجاناً: تشريفات ضيافة خاصة مع كانون قهوة نحاس وسحلب ملكي بالمستكة', en: 'VIP Butler Service, Copper Hawag Coffee Station & Sahlab' },
    dishes: [
      { name: { ar: 'فتة الموزة الضاني بالخل والثوم', en: 'Lamb Shank Baladi Fatta' }, course: { ar: 'طبق رئيسي', en: 'Main' }, dishId: 'item-mandi-lamb' },
      { name: { ar: 'قاروص البحر المتوسط سنجاري إسكندراني', en: 'Mediterranean Singari Seabass' }, course: { ar: 'طبق رئيسي', en: 'Main' }, dishId: 'item-seabass' },
      { name: { ar: 'تشكيلة المازة والمتبلات المصرية', en: 'Grand Heritage Mezze Platter' }, course: { ar: 'مقبلات', en: 'Mezze' }, dishId: 'item-truffle-hummus' },
      { name: { ar: 'أم علي المحروسة بالقشطة البلدي', en: 'Royal Baladi Umm Ali' }, course: { ar: 'حلوى', en: 'Dessert' }, dishId: 'item-umm-ali' },
    ]
  }
];

interface BentoGridCustomerProps {
  onOpenDishDetail: (dish: MenuItem) => void;
  onOpenReserveModal: () => void;
  onOpenStaffModal: () => void;
}

export const BentoGridCustomer: React.FC<BentoGridCustomerProps> = ({
  onOpenDishDetail,
  onOpenReserveModal,
  onOpenStaffModal,
}) => {
  const { 
    menuItems, 
    addToCart, 
    locale, 
    searchQuery, 
    activeCategory,
    isInWishlist,
    toggleWishlist,
    dishOfTheDayId
  } = useRawiya();
  const isAr = locale === 'ar';

  const [activeDealIndex, setActiveDealIndex] = useState(0);
  const [activeFeastId, setActiveFeastId] = useState<'mahrousa' | 'alexandrian' | 'abdeen'>('mahrousa');
  const [feastAddedToast, setFeastAddedToast] = useState(false);
  const [emailSub, setEmailSub] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [swiperView, setSwiperView] = useState<'both' | 'food' | 'drinks'>('both');

  const currentFeast = CURATED_FEASTS.find((f) => f.id === activeFeastId) || CURATED_FEASTS[0];

  const handleAddFeastToCart = (feast: FeastItem) => {
    feast.dishes.forEach((d) => {
      const dishObj = menuItems.find((m) => m.id === d.dishId);
      if (dishObj) {
        addToCart(dishObj, 1, [], `From ${feast.name[locale]}`);
      }
    });

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
      });
    } catch {}

    setFeastAddedToast(true);
    setTimeout(() => setFeastAddedToast(false), 2500);
  };

  // Filter menu items by search and category
  const filteredDishes = menuItems.filter((dish) => {
    if (activeCategory !== 'all' && dish.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = dish.name.en.toLowerCase().includes(q) || dish.name.ar.includes(q);
      const matchStory = dish.story.en.toLowerCase().includes(q) || dish.story.ar.includes(q);
      return matchName || matchStory;
    }
    return true;
  });

  const dealSlides = filteredDishes.length > 0 ? filteredDishes : menuItems;
  const currentDealDish = dealSlides[activeDealIndex % dealSlides.length];
  
  // Dynamic Chef's Dish of the Day from context
  const chefDishOfDay = menuItems.find((d) => d.id === dishOfTheDayId) || menuItems[0];

  // Embla Carousel for Left Deals Card
  const [dealsEmblaRef, dealsEmblaApi] = useEmblaCarousel({
    loop: true,
    direction: isAr ? 'rtl' : 'ltr',
  });

  useEffect(() => {
    if (!dealsEmblaApi) return;
    const onSelect = () => {
      setActiveDealIndex(dealsEmblaApi.selectedScrollSnap());
    };
    dealsEmblaApi.on('select', onSelect);
    return () => {
      dealsEmblaApi.off('select', onSelect);
    };
  }, [dealsEmblaApi]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSub) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmailSub('');
      }, 3000);
    }
  };

  return (
    <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full animate-fade-in">
      
      {/* ========================================================================= */}
      {/* LEFT COLUMN: New Deals Carousel & Chef's Dish of the Day                  */}
      {/* 1 col on mobile, 1 col on tablet (order 2), 4/12 cols on desktop          */}
      {/* ========================================================================= */}
      <div className="md:order-2 lg:order-1 md:col-span-1 lg:col-span-4 flex flex-col gap-6">
        
        {/* Card 1: Redesigned New Deals Carousel */}
        <div className="bg-[var(--card-greige)] rounded-[38px] p-7 sm:p-8 flex flex-col relative overflow-hidden shadow-plush-card flex-1 min-h-0">
          {/* Header Bar with Count */}
          <div className="flex items-center justify-between mb-4 shrink-0">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-stone-900 dark:text-stone-100 block mb-1">
                {isAr ? 'روائع الطهي اليومية' : 'Daily Signatures'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--foreground)]">
                {isAr ? 'عروض اليوم' : 'New Deals'}
              </h2>
            </div>
            <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-[var(--card-white)] text-[var(--foreground)] shadow-plush-subtle border border-[var(--foreground)]/5 select-none inline-flex items-center">
              <span className="text-stone-950 dark:text-white font-black">{activeDealIndex + 1}</span>
              <span className="opacity-40 mx-1">/</span>
              <span className="font-semibold">{dealSlides.length}</span>
            </span>
          </div>

          {/* Layered Floating Stack Card with Touch Swiper */}
          <div className="relative flex-1 min-h-0 flex flex-col mb-5">
            {/* Ambient Peeking Under-Card */}
            <div className="absolute inset-x-3 -bottom-2 h-14 bg-[var(--card-white)]/40 rounded-[30px] shadow-xs transform translate-y-1 pointer-events-none" />

            {/* Embla Viewport */}
            <div className="overflow-hidden cursor-grab active:cursor-grabbing w-full h-full rounded-[30px] flex-1 flex flex-col" ref={dealsEmblaRef}>
              <div className="flex h-full">
                {dealSlides.map((dish) => {
                  const isFavorited = isInWishlist(dish.id);

                  return (
                    <div key={dish.id} className="flex-[0_0_100%] min-w-0 h-full flex flex-col">
                      <div className="relative bg-[var(--card-white)]/95 backdrop-blur-md rounded-[30px] p-6 shadow-plush-float transition-all flex flex-col justify-between h-full flex-1">
                        
                        {/* Top Floating Info Bar */}
                        <div className="flex items-center justify-between gap-3 mb-2 shrink-0">
                          <div className="flex items-center gap-1.5 bg-[var(--secondary-color)] px-3 py-1 rounded-full shadow-xs text-xs font-bold text-[var(--foreground)]">
                            <Star className="w-3.5 h-3.5 fill-stone-900 text-stone-900 dark:fill-stone-100 dark:text-stone-100" />
                            <span>{dish.rating}</span>
                          </div>

                          <span className="text-xs font-bold px-3 py-1 rounded-full bg-stone-200 dark:bg-stone-800 text-stone-900 dark:text-stone-100">
                            {typeof dish.heritageEra === 'object' ? dish.heritageEra[locale] : dish.heritageEra}
                          </span>
                        </div>

                        {/* Hero Dish Image Presentation (Nestify tactile card) */}
                        <div 
                          className="relative w-full h-48 sm:h-52 my-2 rounded-[24px] overflow-hidden cursor-pointer group shadow-inner shrink-0"
                          onClick={() => onOpenDishDetail(dish)}
                        >
                          <img
                            src={dish.image}
                            alt={dish.name[locale]}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                          />
                          {/* Ambient Vignette & Contact Shadow */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

                          {/* Floating Price Pill inside Image */}
                          <div className="absolute top-2.5 end-2.5">
                            <div className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white font-sans font-black text-xs shadow-sm">
                              {dish.price} <span className="text-[11px] font-normal text-stone-300">{isAr ? 'ج.م' : 'EGP'}</span>
                            </div>
                          </div>

                          {/* Dish Title Overlay */}
                          <div className="absolute bottom-3 inset-x-3.5">
                            <h3 className="text-lg sm:text-xl font-black text-white tracking-tight line-clamp-1 drop-shadow-sm">
                              {dish.name[locale]}
                            </h3>
                            <p className="text-xs text-white/80 line-clamp-1 mt-0.5">
                              {dish.origin[locale]} • {dish.calories} {isAr ? 'سعرة' : 'kcal'}
                            </p>
                          </div>
                        </div>

                        {/* Story Excerpt & Action Controls */}
                        <div className="flex items-center justify-between pt-2 gap-2 shrink-0">
                          <p className="text-xs text-[var(--foreground)]/70 line-clamp-1 italic font-serif flex-1">
                            "{dish.story[locale]}"
                          </p>

                          <div className="flex items-center gap-2.5 shrink-0">
                            {/* Linear Monochrome Wishlist Toggle */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleWishlist(dish);
                              }}
                              className={`w-12 h-12 rounded-full shadow-plush-pill flex items-center justify-center transition-all hover:scale-105 active:scale-95 shrink-0 ${
                                isFavorited
                                  ? 'bg-rose-500/15 text-rose-500 ring-2 ring-rose-500/30 scale-105'
                                  : 'bg-[var(--secondary-color)]/80 hover:bg-[var(--secondary-color)] text-[var(--foreground)]/70 hover:text-rose-500'
                              }`}
                              title={isAr ? (isFavorited ? 'إزالة من المفضلة' : 'حفظ في المفضلة') : (isFavorited ? 'Remove from Wishlist' : 'Save to Wishlist')}
                              aria-label={isAr ? (isFavorited ? 'إزالة من المفضلة' : 'حفظ في المفضلة') : (isFavorited ? 'Remove from Wishlist' : 'Save to Wishlist')}
                            >
                              <Heart className={`w-5 h-5 transition-transform ${isFavorited ? 'fill-rose-500 text-rose-500 scale-110' : 'stroke-[2]'}`} />
                            </button>

                            {/* Add to Bag Pill */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                addToCart(dish, 1);
                              }}
                              className="h-12 px-6 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-plush-pill flex items-center gap-2 hover:scale-105 active:scale-95 transition-all text-xs sm:text-sm font-black shrink-0"
                              title={isAr ? 'إضافة للحقيبة' : 'Add to Bag'}
                              aria-label={isAr ? 'إضافة للحقيبة' : 'Add to Bag'}
                            >
                              <ShoppingBag className="w-4 h-4 stroke-[2.2]" />
                              <span>{isAr ? 'أضف للحقيبة' : 'Add to Bag'}</span>
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Carousel Bottom Control Rail (h-14 plush pill) */}
          <div className="h-14 flex items-center justify-between bg-[var(--card-white)]/90 backdrop-blur-sm rounded-full px-3 shadow-plush-pill select-none shrink-0">
            <button
              type="button"
              onClick={() => dealsEmblaApi?.scrollPrev()}
              className="w-10 h-10 rounded-full bg-[var(--secondary-color)] hover:opacity-80 text-[var(--foreground)] flex items-center justify-center transition"
              title={isAr ? 'الطبق السابق' : 'Previous Dish'}
              aria-label={isAr ? 'الطبق السابق' : 'Previous Dish'}
            >
              {isAr ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            
            <span className="text-xs font-semibold text-[var(--foreground)]/80 px-2 select-none">
              {isAr ? 'اسحب للتنقل بين الأطباق' : 'Swipe to explore'}
            </span>

            <button
              type="button"
              onClick={() => dealsEmblaApi?.scrollNext()}
              className="w-10 h-10 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center transition shadow-sm hover:opacity-90"
              title={isAr ? 'الطبق التالي' : 'Next Dish'}
              aria-label={isAr ? 'الطبق التالي' : 'Next Dish'}
            >
              {isAr ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Card 2: CHEF'S DISH OF THE DAY (Plush Nestify card) */}
        <div id="dish-of-day" className="bg-[var(--card-white)] rounded-[36px] p-6 sm:p-7 shadow-plush-card flex items-center justify-between gap-5 transition-all hover:scale-[1.01] shrink-0">
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-stone-900 dark:text-stone-100 bg-stone-200 dark:bg-stone-800 px-3 py-0.5 rounded-full inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[var(--foreground)]" />
                <span>{isAr ? 'طبق اليوم الخاص بالشيف' : "CHEF'S DISH OF THE DAY"}</span>
              </span>
            </div>
            
            <h4 className="text-lg sm:text-xl font-extrabold text-[var(--foreground)] tracking-tight truncate">
              {chefDishOfDay.name[locale]}
            </h4>
            
            <p className="text-xs sm:text-sm text-[var(--foreground)]/70 leading-snug line-clamp-2">
              {chefDishOfDay.description[locale]}
            </p>

            <div className="flex items-center gap-3 pt-0.5">
              <span className="text-base sm:text-lg font-black text-[var(--foreground)]">
                {chefDishOfDay.price} {isAr ? 'ج.م' : 'EGP'}
              </span>
              <span className="text-xs text-[var(--foreground)]/50">
                ★ {chefDishOfDay.rating}
              </span>
            </div>
          </div>

          {/* Dish Image + Triggers */}
          <div className="relative rounded-[28px] bg-[var(--secondary-color)] p-3 shrink-0 flex flex-col items-center">
            <button 
              type="button"
              onClick={() => toggleWishlist(chefDishOfDay)}
              className={`absolute top-2.5 end-2.5 w-8 h-8 rounded-full bg-[var(--card-white)]/90 backdrop-blur-sm shadow-plush-subtle flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-10 ${
                isInWishlist(chefDishOfDay.id) ? 'text-rose-500 ring-1 ring-rose-500/30' : 'text-[var(--foreground)]/70 hover:text-rose-500'
              }`}
              title={isAr ? (isInWishlist(chefDishOfDay.id) ? 'إزالة من المفضلة' : 'حفظ في المفضلة') : (isInWishlist(chefDishOfDay.id) ? 'Remove from Wishlist' : 'Save to Wishlist')}
              aria-label={isAr ? (isInWishlist(chefDishOfDay.id) ? 'إزالة من المفضلة' : 'حفظ في المفضلة') : (isInWishlist(chefDishOfDay.id) ? 'Remove from Wishlist' : 'Save to Wishlist')}
            >
              <Heart className={`w-4 h-4 ${isInWishlist(chefDishOfDay.id) ? 'fill-rose-500 text-rose-500' : 'stroke-[2]'}`} />
            </button>
            
            <img
              src={chefDishOfDay.image}
              alt={chefDishOfDay.name[locale]}
              className="w-22 sm:w-26 h-18 sm:h-22 object-cover rounded-[20px] my-1 shadow-sm cursor-pointer hover:scale-105 transition-transform"
              onClick={() => onOpenDishDetail(chefDishOfDay)}
            />
            
            <button
              type="button"
              onClick={() => onOpenDishDetail(chefDishOfDay)}
              className="inline-flex items-center gap-1.5 bg-[var(--card-white)] hover:bg-stone-950 dark:hover:bg-white hover:text-white dark:hover:text-stone-950 px-4 py-1.5 rounded-full text-xs font-black text-[var(--foreground)] shadow-plush-subtle transition-all mt-1"
            >
              <span>{isAr ? 'عرض' : 'Open'}</span>
              <span className="w-4 h-4 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-[10px] font-bold flex items-center justify-center">
                ↗
              </span>
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* CENTER COLUMN: Curated Royal Banquets & Feasts Atelier                    */}
      {/* 1 col on mobile, 2 cols on tablet (order 1), 5/12 cols on desktop         */}
      {/* ========================================================================= */}
      <div className="md:order-1 lg:order-2 md:col-span-2 lg:col-span-5 bg-[var(--card-stone)] rounded-[38px] p-6 sm:p-7 xl:p-8 flex flex-col h-full shadow-plush-card relative overflow-hidden animate-fade-in gap-5 justify-between">
        
        {/* 1. Header Bar: Eyebrow + Title + Guest Tag */}
        <div className="flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-stone-900 dark:bg-stone-100 animate-pulse" />
              <span className="text-[11px] font-black uppercase tracking-widest text-stone-900 dark:text-stone-100">
                {isAr ? 'باقات الضيافة الملكية' : 'Royal Feasts Atelier'}
              </span>
            </div>
            <h2 className="text-3xl xl:text-4xl font-light tracking-tight text-[var(--foreground)]">
              {isAr ? 'موائد راوية المتكاملة' : 'Curated Banquets'}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--card-white)] shadow-plush-subtle border border-[var(--foreground)]/5 text-xs font-bold text-[var(--foreground)] shrink-0 select-none">
            <Users className="w-4 h-4 text-[var(--foreground)]" />
            <span>{currentFeast.guests[locale]}</span>
          </div>
        </div>

        {/* 2. Sleek Segmented Feast Switcher Rail */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none select-none shrink-0">
          {CURATED_FEASTS.map((f) => {
            const isActive = activeFeastId === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFeastId(f.id)}
                className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-full text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 ${
                  isActive
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-plush-pill'
                    : 'bg-[var(--card-white)] text-[var(--foreground)]/70 hover:text-[var(--foreground)] shadow-xs'
                }`}
              >
                <span>{f.tabLabel[locale]}</span>
              </button>
            );
          })}
        </div>

        {/* 3. Hero Visual Canvas (Plush Nestify proportions) */}
        <div className="relative w-full h-52 sm:h-56 xl:h-60 rounded-[30px] overflow-hidden shadow-inner group shrink-0">
          <img
            src={currentFeast.image}
            alt={currentFeast.name[locale]}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Ambient Lighting Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35" />

          {/* Floating Pill Badges */}
          <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between">
            <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold shadow-xs flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-white" />
              <span>{currentFeast.guests[locale]}</span>
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white text-stone-950 text-xs font-black shadow-xs">
              {currentFeast.savings[locale]}
            </span>
          </div>

          {/* Feast Title, Tagline & Courses Preview inside Hero Overlay */}
          <div className="absolute bottom-3.5 inset-x-5">
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-sm">
              {currentFeast.name[locale]}
            </h3>
            <p className="text-xs sm:text-sm text-white/90 line-clamp-1 mt-1 font-light">
              {currentFeast.tagline[locale]}
            </p>
          </div>
        </div>

        {/* 4. Full-Width 4-Course Bento Cards */}
        <div className="space-y-2 shrink-0">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--foreground)]/80">
            <span className="flex items-center gap-1.5">
              <UtensilsCrossed className="w-3.5 h-3.5 text-[var(--foreground)]" />
              <span>{isAr ? 'الأطباق المتضمنة في المائدة (4 أصناف):' : 'Included in banquet (4 courses):'}</span>
            </span>
            <span className="text-[11px] text-[var(--foreground)]/70 font-mono">
              {isAr ? 'ضيافة متكاملة' : 'Full Course'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {currentFeast.dishes.map((d, idx) => (
              <div
                key={idx}
                className="p-3 rounded-[22px] bg-[var(--card-white)] shadow-plush-subtle border border-[var(--foreground)]/5 flex items-center justify-between gap-2 transition-transform hover:scale-[1.01]"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[var(--foreground)]/70 block mb-0.5">
                    {d.course[locale]}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-[var(--foreground)] truncate">
                    {d.name[locale]}
                  </h4>
                </div>
                <span className="w-6 h-6 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center text-xs font-bold shrink-0">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>

          {/* Hospitality Perk Ribbon */}
          <div className="px-4 py-2.5 rounded-[20px] bg-[var(--card-white)]/80 shadow-xs border border-[var(--foreground)]/5 flex items-center justify-between text-xs text-[var(--foreground)]/80">
            <span className="flex items-center gap-2 truncate">
              <Sparkles className="w-4 h-4 text-[var(--foreground)] shrink-0" />
              <span className="truncate italic font-medium">{currentFeast.perk[locale]}</span>
            </span>
            <span className="text-[10px] font-bold text-stone-900 dark:text-stone-100 bg-stone-200 dark:bg-stone-800 px-2 py-0.5 rounded-full shrink-0 ps-2">
              {isAr ? 'مجاناً' : 'FREE'}
            </span>
          </div>
        </div>

        {/* 5. Bottom Control Rail (h-16 plush pill) */}
        <div className="h-16 flex items-center justify-between bg-[var(--card-white)] rounded-full px-5 sm:px-6 shadow-plush-pill select-none shrink-0">
          {/* Price & Per-Guest breakdown */}
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-[var(--foreground)] leading-none">
                {currentFeast.price}
              </span>
              <span className="text-xs font-bold text-[var(--foreground)]/70">
                {isAr ? 'ج.م' : 'EGP'}
              </span>
            </div>
            <span className="text-[10px] text-[var(--foreground)]/60 block font-normal mt-0.5">
              ~{currentFeast.perPerson} {isAr ? 'ج.م / ضيف • شامل الضريبة' : 'EGP/guest • VAT incl.'}
            </span>
          </div>

          {/* Connected Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Table Reservation CTA */}
            <button
              type="button"
              onClick={onOpenReserveModal}
              className="h-12 w-12 rounded-full bg-[var(--secondary-color)] hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 text-[var(--foreground)] flex items-center justify-center transition shadow-sm hover:scale-105 active:scale-95"
              title={isAr ? 'حجز طاولة ملكية لهذه المائدة' : 'Reserve table for this feast'}
            >
              <Calendar className="w-4 h-4 text-[var(--foreground)] hover:text-inherit" />
            </button>

            {/* Add Feast to Bag CTA */}
            <button
              type="button"
              onClick={() => handleAddFeastToCart(currentFeast)}
              className="h-12 px-6 sm:px-7 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold text-xs sm:text-sm shadow-plush-pill hover:opacity-90 active:scale-95 transition flex items-center gap-2"
            >
              {feastAddedToast ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 dark:text-stone-950 stroke-[3]" />
                  <span>{isAr ? 'تمت الإضافة! ✓' : 'Added! ✓'}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAr ? 'طلب المائدة كاملة' : 'Order Full Banquet'}</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* RIGHT COLUMN: 3 Vertically Stacked Cards                                  */}
      {/* 1 col on mobile, 1 col on tablet (order 3), 3/12 cols on desktop          */}
      {/* ========================================================================= */}
      <div className="md:order-3 lg:order-3 md:col-span-1 lg:col-span-3 flex flex-col gap-6">
        
        {/* Card 1: OUR STAFF (Arrow opens full hierarchical staff modal) */}
        <div className="bg-[var(--card-white)] rounded-[36px] p-6 sm:p-7 shadow-plush-card flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]/70 bg-[var(--secondary-color)] px-4 py-1.5 rounded-full">
                {isAr ? 'فريق الطهاة والخدمة' : 'OUR STAFF'}
              </span>
              <button 
                type="button"
                onClick={onOpenStaffModal}
                className="w-9 h-9 rounded-full bg-[var(--secondary-color)] hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 text-[var(--foreground)] flex items-center justify-center transition"
                title={isAr ? 'عرض الهيكل الإداري وفريق العمل' : 'View Staff Hierarchy & Roster'}
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm sm:text-base text-[var(--foreground)]/80 leading-relaxed">
              <strong className="font-extrabold text-[var(--foreground)]">
                {isAr ? 'فريقنا العريق' : 'Our Staff'}
              </strong>{' '}
              {isAr ? 'نخبة من كبار الطهاة والقباطنة يقدمون الضيافة المصرية الملكية من ' : 'brings royal Egyptian hospitality from '}{' '}
              <strong className="font-extrabold text-[var(--foreground)]">
                {isAr ? 'الشيف التنفيذي وحتى قباطنة الصالة.' : 'executive chefs to floor servers.'}
              </strong>
            </p>
          </div>

          <div className="pt-4 cursor-pointer" onClick={onOpenStaffModal}>
            <div className="flex items-center justify-between">
              <div className="flex items-center -space-x-3 rtl:space-x-reverse">
                {[
                  'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=100',
                  'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
                  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={isAr ? 'فريق العمل والضيافة' : 'Staff'}
                    className="w-10 h-10 rounded-full border-2 border-[var(--card-white)] object-cover shadow-sm hover:scale-110 transition-transform"
                  />
                ))}
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]/70">
                +18 {isAr ? 'عضو' : 'staff'}
              </span>
            </div>

            {/* Pagination indicator */}
            <div className="flex items-center gap-2 pt-3">
              <span className="w-10 h-2.5 rounded-full bg-stone-950 dark:bg-white shadow-sm" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--foreground)]/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--foreground)]/20" />
            </div>
          </div>
        </div>

        {/* Card 2: FOLLOW OUR LATEST OFFERS (NO arrow out in right corner) */}
        <div className="bg-[var(--card-white)] rounded-[36px] p-6 sm:p-7 shadow-plush-card flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]/70 bg-[var(--secondary-color)] px-4 py-1.5 rounded-full">
                {isAr ? 'تابع أحدث عروضنا' : 'FOLLOW OUR LATEST OFFERS'}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[var(--foreground)]/80 leading-relaxed mb-3">
              <strong className="font-extrabold text-[var(--foreground)]">
                {isAr ? 'كن أول من يعلم' : 'Stay Tuned'}
              </strong>{' '}
              {isAr ? 'عن الأطباق الملكية الموسمية وحجوزات طاولات التذوق.' : 'with our exclusive seasonal drops and tasting invites.'}
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="space-y-2.5">
            <input
              type="email"
              required
              placeholder={isAr ? 'بريدك الإلكتروني...' : 'Email address'}
              value={emailSub}
              onChange={(e) => setEmailSub(e.target.value)}
              className="w-full h-12 sm:h-13 bg-[var(--secondary-color)] rounded-full px-5 text-sm font-semibold text-[var(--foreground)] placeholder:text-[var(--foreground)]/40 shadow-inner focus:outline-none focus:ring-2 focus:ring-stone-950 dark:focus:ring-white transition border-0"
            />
            <button
              type="submit"
              className="w-full h-12 sm:h-13 bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 text-sm font-bold rounded-full shadow-plush-card transition"
            >
              {subscribed ? (isAr ? 'تم الانضمام ✓' : 'Subscribed ✓') : (isAr ? 'متابعة العروض' : 'Follow Offers')}
            </button>
          </form>
        </div>

        {/* Card 3: BOOK A TABLE */}
        <div className="bg-[var(--card-white)] rounded-[36px] p-6 sm:p-7 shadow-plush-card flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]/70 bg-[var(--secondary-color)] px-4 py-1.5 rounded-full">
                {isAr ? 'حجز طاولة' : 'BOOK A TABLE'}
              </span>
              <button 
                type="button"
                onClick={onOpenReserveModal}
                className="w-9 h-9 rounded-full bg-[var(--secondary-color)] hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 text-[var(--foreground)] flex items-center justify-center transition"
                title={isAr ? 'احجز الآن' : 'Reserve now'}
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm sm:text-base text-[var(--foreground)]/80 leading-relaxed">
              <strong className="font-extrabold text-[var(--foreground)]">
                {isAr ? 'عش التجربة' : 'Join us'}
              </strong>
              {isAr ? ' في مجالسنا التراثية الفاخرة أو تراس الحديقة المطل.' : ', experience our private majlis or open garden terrace.'}
            </p>
          </div>

          <div 
            onClick={onOpenReserveModal}
            className="mt-3.5 rounded-[22px] overflow-hidden h-28 sm:h-32 bg-stone-900 relative cursor-pointer group shrink-0"
          >
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?w=500"
              alt={isAr ? 'حجز طاولة' : 'Table reservation'}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-3.5">
              <span className="text-xs font-bold text-white">
                {isAr ? 'احجز طاولتك الآن ↗' : 'Book Your Table ↗'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 4. DUAL HERITAGE SWIPERS (FOOD CUISINE & ARTISANAL BEVERAGES)             */}
      {/* ========================================================================= */}
      <div className="order-4 md:order-4 lg:order-4 col-span-1 md:col-span-2 lg:col-span-12 mt-6 space-y-8">
        {/* Luxury Segmented View Switcher Dock */}
        <div className="flex items-center justify-between flex-wrap gap-4 p-3 sm:p-4 rounded-[32px] bg-[var(--card-white)] shadow-plush">
          <div className="flex items-center gap-3 px-2">
            <div className="w-11 h-11 rounded-2xl bg-stone-200 dark:bg-stone-800 flex items-center justify-center text-[var(--foreground)]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-[var(--foreground)]/70 uppercase tracking-widest block">
                {isAr ? 'معارض Swiper التفاعلية' : 'Interactive Swiper Showcases'}
              </span>
              <h4 className="text-sm sm:text-base font-extrabold text-[var(--foreground)]">
                {isAr ? 'استعراض الأطباق والمشروبات الملكية' : 'Royal Heirloom Food & Beverages'}
              </h4>
            </div>
          </div>

          <div className="flex items-center p-1.5 rounded-[26px] bg-[var(--background)] shadow-inner gap-1.5 w-full sm:w-auto justify-center">
            <button
              type="button"
              onClick={() => setSwiperView('both')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-[22px] text-xs sm:text-sm font-black transition-all ${
                swiperView === 'both'
                  ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-plush-pill scale-[1.02]'
                  : 'text-[var(--text-muted)] hover:text-[var(--foreground)]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{isAr ? 'عرض الاثنين معاً' : 'Show Both'}</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-white/20 dark:bg-black/20 font-bold">19</span>
            </button>

            <button
              type="button"
              onClick={() => setSwiperView('food')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-[22px] text-xs sm:text-sm font-black transition-all ${
                swiperView === 'food'
                  ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-plush-pill scale-[1.02]'
                  : 'text-[var(--text-muted)] hover:text-[var(--foreground)]'
              }`}
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>{isAr ? 'المأكولات فقط' : 'Food Only'}</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-black/10 dark:bg-white/10 font-bold">11</span>
            </button>

            <button
              type="button"
              onClick={() => setSwiperView('drinks')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-[22px] text-xs sm:text-sm font-black transition-all ${
                swiperView === 'drinks'
                  ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-plush-pill scale-[1.02]'
                  : 'text-[var(--text-muted)] hover:text-[var(--foreground)]'
              }`}
            >
              <Coffee className="w-4 h-4" />
              <span>{isAr ? 'المشروبات والتقطير' : 'Drinks Only'}</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-black/10 dark:bg-white/10 font-bold">8</span>
            </button>
          </div>
        </div>

        {/* Carousel 1: Food Cuisine */}
        {(swiperView === 'both' || swiperView === 'food') && (
          <div className="transition-all duration-500 animate-fade-in">
            <HeritageSwiperCarousel onOpenDishDetail={onOpenDishDetail} />
          </div>
        )}

        {/* Carousel 2: Artisanal Drinks & Beverages */}
        {(swiperView === 'both' || swiperView === 'drinks') && (
          <div className="transition-all duration-500 animate-fade-in">
            <BeveragesSwiperCarousel onOpenDishDetail={onOpenDishDetail} />
          </div>
        )}
      </div>
    </main>
  );
};
