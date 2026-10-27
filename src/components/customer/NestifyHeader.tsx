'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { RAWIYA_BRANCHES, RAWIYA_CATEGORIES } from '@/data/rawiyaMenu';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  ChevronDown, 
  MapPin, 
  Sun, 
  Moon, 
  ShieldCheck, 
  LogOut, 
  Calendar, 
  User, 
  CreditCard, 
  Award, 
  Package, 
  LayoutGrid,
  Flame,
  Utensils,
  Wheat,
  Cake,
  Coffee,
  Sparkles,
  X,
  Check,
  Crown,
  Users
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  all: Sparkles,
  mains: Flame,
  starters: Utensils,
  sides: Wheat,
  desserts: Cake,
  drinks: Coffee,
};

const CATEGORY_DESCRIPTIONS: Record<string, { ar: string; en: string }> = {
  all: { ar: 'كامل قائمة أطباق ومشروبات المطبخ الملكي', en: 'Complete Egyptian gastronomy menu' },
  mains: { ar: 'طواجن الفخار، الكباب والمشاوي على الفحم', en: 'Wood-fired claypots & charcoal grills' },
  starters: { ar: 'المقبلات، المازات الساخنة والباردة', en: 'Heritage cold & hot baladi mezze' },
  sides: { ar: 'الأرز المعمر الفلاحي والفطير المشلتت', en: 'Clay-baked rice & layered baladi feteer' },
  desserts: { ar: 'أم علي، بسبوسة المحروسة والمهلبية', en: 'Historic Cairo sweets & royal desserts' },
  drinks: { ar: 'الكركديه الأسواني، التمر هندي وعصائر طبيعية', en: 'Aswan iced hibiscus & fresh fruit sips' },
};

interface NestifyHeaderProps {
  onOpenReserve?: () => void;
  onOpenAdminLogin?: () => void;
  onOpenCustomerAuth?: () => void;
  onOpenStaffModal?: () => void;
}

export const NestifyHeader: React.FC<NestifyHeaderProps> = ({ 
  onOpenReserve,
  onOpenAdminLogin,
  onOpenCustomerAuth,
  onOpenStaffModal
}) => {
  const { 
    locale, 
    setLocale, 
    theme, 
    toggleTheme, 
    activeBranch, 
    setActiveBranch, 
    cart, 
    setCartDrawerOpen, 
    currentSurface, 
    setCurrentSurface,
    currentUser,
    currentCustomer,
    customerLogout,
    openCustomerAccountTab,
    logout,
    searchQuery,
    setSearchQuery,
    wishlist,
    setWishlistDrawerOpen,
    activeCategory,
    setActiveCategory,
    menuItems,
  } = useRawiya();

  const isAr = locale === 'ar';
  const [profileOpen, setProfileOpen] = useState(false);
  const [branchMenuOpen, setBranchMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [drawerBranchOpen, setDrawerBranchOpen] = useState(false);

  const currentCategoryObj = RAWIYA_CATEGORIES.find((c) => c.id === activeCategory);
  const totalCartCount = cart.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <header className="flex flex-col gap-3.5 sm:gap-4 lg:gap-6 w-full animate-fade-in relative z-50">
      {/* Upper Navigation Bar — Left: Brand + Location | Center: Search | Right: Controls */}
      <div className="flex items-center justify-between gap-4 w-full">
        
        {/* 1. LEFT CLUSTER: Brand Pill (Clicking it on tablets/mobile opens Brand Drawer) */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Brand Logo Pill (h-12 on mobile, h-14 on tablet/desktop) */}
          <div 
            onClick={() => {
              if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                setNavDrawerOpen(true);
              } else {
                setCurrentSurface('customer');
              }
            }}
            className="h-12 sm:h-14 flex items-center gap-2.5 sm:gap-3 bg-[var(--card-white)] rounded-full px-4 sm:px-6 shadow-plush-pill shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-all select-none"
            title={isAr ? 'القائمة الرئيسية للراوية' : 'Rawiya Navigation & Brand'}
          >
            {/* Egyptian Royal Heirloom Plate Emblem - Monochrome */}
            <div className="w-8 h-8 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center font-serif text-sm font-black shadow-inner shrink-0">
              {isAr ? 'ر' : 'R'}
            </div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-[var(--foreground)]">
              {isAr ? 'الراوية' : 'Rawiya'}
            </span>
          </div>

          {/* Branch Selector Pill (Desktop only - in drawer on tablet/mobile) */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => {
                setBranchMenuOpen(!branchMenuOpen);
                setCategoryMenuOpen(false);
                setProfileOpen(false);
              }}
              className="h-14 flex items-center gap-2 bg-[var(--card-white)] rounded-full px-5 text-xs font-bold shadow-plush-pill text-[var(--foreground)] hover:scale-105 transition-all"
            >
              <MapPin className="w-3.5 h-3.5 text-[var(--foreground)] shrink-0" />
              <span>{(activeBranch.shortName && activeBranch.shortName[locale]) || activeBranch.name[locale]}</span>
              <ChevronDown className={`w-3 h-3 opacity-50 transition-transform ${branchMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {branchMenuOpen && (
              <div className="absolute top-full mt-3 start-0 w-[320px] max-w-[90vw] bg-[var(--card-white)] text-[var(--foreground)] rounded-[30px] shadow-plush-modal p-4 z-[100] space-y-2 border border-[var(--foreground)]/10 animate-fade-in text-start">
                <div className="px-1 pb-2 text-[10px] font-black uppercase tracking-wider text-[var(--foreground)]/50 border-b border-[var(--foreground)]/10 flex items-center justify-between">
                  <span>{isAr ? 'فروع راوية في مصر' : 'Rawiya Egyptian Branches'}</span>
                  <span className="font-mono">{RAWIYA_BRANCHES.length} {isAr ? 'فروع' : 'locations'}</span>
                </div>
                <div className="space-y-1.5 pt-1">
                  {RAWIYA_BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => {
                        setActiveBranch(b);
                        setBranchMenuOpen(false);
                      }}
                      className={`w-full p-3 rounded-[20px] text-start transition-all text-xs flex flex-col space-y-0.5 group ${
                        activeBranch.id === b.id 
                          ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black shadow-xs' 
                          : 'bg-[var(--secondary-color)]/60 hover:bg-[var(--secondary-color)] text-[var(--foreground)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-sm">{(b.shortName && b.shortName[locale]) || b.name[locale]}</span>
                        {activeBranch.id === b.id && (
                          <span className="w-2 h-2 rounded-full bg-white dark:bg-stone-950 animate-pulse" />
                        )}
                      </div>
                      <span className={`text-[11px] font-medium leading-tight ${activeBranch.id === b.id ? 'opacity-80' : 'text-[var(--foreground)]/60'}`}>
                        {b.address[locale]}
                      </span>
                      <span className={`text-[10px] font-mono ${activeBranch.id === b.id ? 'opacity-70' : 'text-[var(--foreground)]/50'}`}>
                        {b.openingHours}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Categories Selector Pill (Desktop only - in drawer on tablet/mobile) */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => {
                setCategoryMenuOpen(!categoryMenuOpen);
                setBranchMenuOpen(false);
                setProfileOpen(false);
              }}
              className="h-14 flex items-center gap-2 bg-[var(--card-white)] rounded-full px-4 sm:px-5 text-xs font-bold shadow-plush-pill text-[var(--foreground)] hover:scale-105 transition-all select-none"
              title={isAr ? 'أقسام القائمة التراثية' : 'Menu Categories'}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[var(--foreground)] shrink-0" />
              <span className="hidden sm:inline max-w-[125px] truncate">
                {currentCategoryObj ? currentCategoryObj.name[locale] : (isAr ? 'الأقسام' : 'Categories')}
              </span>
              <ChevronDown className={`w-3 h-3 opacity-50 transition-transform ${categoryMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {categoryMenuOpen && (
              <div className="absolute top-full mt-3 start-0 w-[350px] max-w-[90vw] bg-[var(--card-white)] text-[var(--foreground)] rounded-[30px] shadow-plush-modal p-4 z-[100] space-y-2 border border-[var(--foreground)]/10 animate-fade-in text-start">
                {/* Header bar */}
                <div className="flex items-center justify-between pb-2.5 border-b border-[var(--foreground)]/10 px-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-stone-950 dark:bg-white" />
                    <span className="text-[11px] font-black uppercase tracking-wider text-[var(--foreground)]">
                      {isAr ? 'أقسام المنتجات' : 'Menu Categories'}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]/60">
                    6 {isAr ? 'أقسام' : 'Categories'}
                  </span>
                </div>

                {/* Categories List */}
                <div className="space-y-1.5 p-0.5 max-h-[58vh] overflow-y-auto no-scrollbar">
                  {RAWIYA_CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    const count = cat.id === 'all' 
                      ? menuItems.length 
                      : menuItems.filter(m => m.category === cat.id).length;
                    const desc = CATEGORY_DESCRIPTIONS[cat.id] || { ar: '', en: '' };
                    const IconComp = CATEGORY_ICONS[cat.id] || Sparkles;

                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setCategoryMenuOpen(false);
                        }}
                        className={`w-full p-2.5 sm:p-3 rounded-[20px] text-start transition-all flex items-center justify-between gap-3 group select-none ${
                          isActive 
                            ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black shadow-xs' 
                            : 'bg-[var(--secondary-color)]/50 hover:bg-[var(--secondary-color)] text-[var(--foreground)]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                            isActive
                              ? 'bg-white/15 dark:bg-stone-950/15 text-white dark:text-stone-950 ring-1 ring-white/20 dark:ring-stone-950/20'
                              : 'bg-[var(--card-white)] text-[var(--foreground)] shadow-2xs ring-1 ring-black/5 dark:ring-white/10'
                          }`}>
                            <IconComp className="w-4 h-4 stroke-[2]" />
                          </div>
                          <div className="min-w-0">
                            <span className="font-extrabold text-xs sm:text-sm block truncate">
                              {cat.name[locale]}
                            </span>
                            <span className={`text-[10px] block truncate ${
                              isActive ? 'opacity-80' : 'text-[var(--foreground)]/50'
                            }`}>
                              {desc[locale]}
                            </span>
                          </div>
                        </div>

                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          isActive 
                            ? 'bg-white/20 dark:bg-stone-950/20 text-inherit' 
                            : 'bg-[var(--card-white)] text-[var(--foreground)] ring-1 ring-black/5 dark:ring-white/10'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Footer bar */}
                <div className="pt-2 border-t border-[var(--foreground)]/10 flex items-center justify-between text-[10px] text-[var(--foreground)]/50 font-medium px-1">
                  <span>{isAr ? 'المطبخ المصري الفاخر' : 'Egyptian Gastronomy'}</span>
                  <span className="font-mono font-bold text-[var(--foreground)]/70">{menuItems.length} {isAr ? 'صنفاً' : 'items'}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 2. CENTER CLUSTER: Search centered on Desktop (hidden on tablet and mobile) */}
        <div className="hidden lg:flex flex-1 min-w-0 max-w-xl mx-6 h-14 items-center bg-[var(--card-white)] rounded-full ps-7 pe-2 shadow-plush-pill">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'ابحث عن الأطباق، المشروبات، أو المنتجات...' : 'Search dishes, beverages, or menu products...'}
            className="w-full bg-transparent text-sm font-semibold text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none min-w-0 truncate"
          />
          <button 
            type="button"
            className="w-10 h-10 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center shrink-0 hover:opacity-90 transition shadow-sm"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* 3. RIGHT CLUSTER: Utility Controls (Fully rounded circles on tablet and mobile) */}
        <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 shrink-0">
          {/* Bilingual Short Abbreviation (Circle on tablet and mobile, pill on desktop) */}
          <button
            onClick={() => setLocale(locale === 'ar' ? 'en' : 'ar')}
            className="w-12 h-12 sm:w-14 sm:h-14 lg:w-auto lg:h-14 lg:px-5 rounded-full aspect-square lg:aspect-auto bg-[var(--card-white)] text-xs font-black text-[var(--foreground)] shadow-plush-pill hover:scale-105 transition-all flex items-center justify-center tracking-wider select-none shrink-0"
            title="Toggle Arabic / English"
          >
            <span>{locale === 'ar' ? 'EN' : 'AR'}</span>
          </button>

          {/* Dark / Light Mode Pill (Fully rounded circle) */}
          <button
            onClick={toggleTheme}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full aspect-square bg-[var(--card-white)] shadow-plush-pill flex items-center justify-center text-[var(--foreground)] hover:scale-105 transition-all shrink-0"
            title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 sm:w-5 h-4 sm:h-5 text-[var(--foreground)]" />
            ) : (
              <Moon className="w-4 sm:w-5 h-4 sm:h-5 text-[var(--foreground)]" />
            )}
          </button>

          {/* Wishlist Linear Monochromic Pill (Desktop only - in drawer on tablet/mobile) */}
          <button
            onClick={() => setWishlistDrawerOpen(true)}
            className="hidden lg:flex w-14 h-14 rounded-full aspect-square bg-[var(--card-white)] shadow-plush-pill items-center justify-center transition-all hover:scale-105 relative group text-[var(--foreground)] shrink-0"
            title={isAr ? 'قائمة الرغبات التراثية' : 'Heirloom Wishlist'}
          >
            <Heart className="w-5 h-5 transition-transform group-hover:scale-110 text-[var(--foreground)] stroke-[1.8]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -end-1 w-5 h-5 rounded-full bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-950 text-[10px] font-black flex items-center justify-center shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Bag Button (Icon Only - Fully rounded circle on all viewports) */}
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full aspect-square bg-[var(--card-white)] text-[var(--foreground)] shadow-plush-pill flex items-center justify-center transition-all hover:scale-105 active:scale-95 relative group select-none shrink-0"
            title={isAr ? 'عرض سلة الطلبات' : 'View Culinary Bag'}
          >
            <ShoppingBag className="w-4 sm:w-5 h-4 sm:h-5 stroke-[1.8] transition-transform group-hover:scale-110" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -end-1 w-5 h-5 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-[10px] font-black flex items-center justify-center shadow-sm ring-2 ring-[var(--card-white)]">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* User Profile Chip (Desktop only - in drawer on tablet/mobile) */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => {
                setProfileOpen(!profileOpen);
                setCategoryMenuOpen(false);
                setBranchMenuOpen(false);
              }}
              className="h-14 flex items-center gap-3 bg-[var(--card-white)] rounded-full p-2 ps-4 shadow-plush-pill text-xs font-bold text-[var(--foreground)] hover:scale-105 transition-all"
            >
              <span className="hidden sm:inline font-bold" suppressHydrationWarning>
                {currentCustomer ? currentCustomer.name.split(' ')[0] : (isAr ? 'حساب الضيف' : 'Guest Sign In')}
              </span>
              <div className="relative">
                <img
                  suppressHydrationWarning
                  src={currentCustomer?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                  alt={isAr ? 'صورة الحساب' : 'Account Avatar'}
                  className="w-9 h-9 rounded-full object-cover shadow-sm ring-1 ring-black/5"
                />
                <span className={`absolute bottom-0 end-0 w-2.5 h-2.5 rounded-full ring-2 ring-[var(--card-white)] ${currentCustomer ? 'bg-emerald-500' : 'bg-stone-400'}`} />
              </div>
            </button>

            {/* Profile Dropdown Menu */}
            {profileOpen && (
              <div className="absolute end-0 top-full mt-3 w-80 bg-[var(--card-white)] rounded-[32px] shadow-plush-modal p-4 z-[100] space-y-3 animate-fade-in border border-[var(--foreground)]/10 text-start">
                {/* 1. CUSTOMER IDENTITY CARD */}
                <div className="p-4 bg-[var(--secondary-color)] rounded-[24px] space-y-1.5">
                  <span className="text-[10px] font-bold text-[var(--foreground)]/50 uppercase tracking-wider block">
                    {isAr ? 'حساب ضيف الراوية الملكي' : 'Royal Guest Account'}
                  </span>
                  
                  {currentCustomer ? (
                    <div>
                      <span className="text-sm font-black text-[var(--foreground)] block truncate">
                        {currentCustomer.name}
                      </span>
                      <span className="text-xs text-[var(--foreground)]/60 font-mono block">
                        {currentCustomer.phone}
                      </span>
                      <div className="flex items-center gap-2 pt-1.5">
                        <span className="text-[10px] font-extrabold text-stone-900 dark:text-stone-100 bg-stone-200 dark:bg-stone-800 px-3 py-0.5 rounded-full inline-block">
                          ★ {currentCustomer.savedLoyaltyPoints} {isAr ? 'نقطة ولاء' : 'Pts'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            customerLogout();
                            setProfileOpen(false);
                          }}
                          className="text-[10px] text-stone-500 hover:text-stone-950 dark:hover:text-white hover:underline font-bold ms-auto transition"
                        >
                          {isAr ? 'خروج' : 'Sign Out'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <span className="text-xs text-[var(--foreground)]/70 block">
                        {isAr ? 'أهلاً بك ضيفنا الكريم! سجل دخولك للتمتع بكامل المزايا' : 'Welcome! Sign in to access all royal perks.'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (onOpenCustomerAuth) onOpenCustomerAuth();
                          setProfileOpen(false);
                        }}
                        className="w-full h-10 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-xs shadow-sm hover:opacity-90 transition"
                      >
                        {isAr ? 'تسجيل الدخول / إنشاء حساب' : 'Guest Sign In / Register'}
                      </button>
                    </div>
                  )}
                </div>

                {/* 2. CUSTOMER ACCOUNT NAVIGATION LINKS (5 Direct Modules) */}
                <div className="py-1 space-y-1 border-t border-[var(--foreground)]/10">
                  <button
                    type="button"
                    onClick={() => {
                      openCustomerAccountTab('profile');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[var(--foreground)] hover:bg-[var(--secondary-color)] transition group text-start"
                  >
                    <div className="w-7 h-7 rounded-full bg-[var(--foreground)]/5 group-hover:bg-stone-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-stone-950 flex items-center justify-center transition shrink-0">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <span className="block font-black text-xs truncate">{isAr ? 'الملف الشخصي والحساسيات' : 'Profile & Dietary'}</span>
                      <span className="block text-[10px] text-[var(--foreground)]/50 font-normal truncate">{isAr ? 'البيانات الشخصية وضوابط الحساسية' : 'Personal info & allergies'}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openCustomerAccountTab('addresses');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[var(--foreground)] hover:bg-[var(--secondary-color)] transition group text-start"
                  >
                    <div className="w-7 h-7 rounded-full bg-[var(--foreground)]/5 group-hover:bg-stone-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-stone-950 flex items-center justify-center transition shrink-0">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <span className="block font-black text-xs truncate">{isAr ? 'عناوين التوصيل (مصر)' : 'Delivery Addresses'}</span>
                      <span className="block text-[10px] text-[var(--foreground)]/50 font-normal truncate">{isAr ? 'القاهرة، الجيزة والساحل' : 'Cairo, Giza & Coast'}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openCustomerAccountTab('payments');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[var(--foreground)] hover:bg-[var(--secondary-color)] transition group text-start"
                  >
                    <div className="w-7 h-7 rounded-full bg-[var(--foreground)]/5 group-hover:bg-stone-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-stone-950 flex items-center justify-center transition shrink-0">
                      <CreditCard className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <span className="block font-black text-xs truncate">{isAr ? 'طرق الدفع وميزة' : 'Payment Methods & Meeza'}</span>
                      <span className="block text-[10px] text-[var(--foreground)]/50 font-normal truncate">{isAr ? 'بطاقات، إنستاباي والمحافظ' : 'Cards, InstaPay & Wallets'}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openCustomerAccountTab('rewards');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[var(--foreground)] hover:bg-[var(--secondary-color)] transition group text-start"
                  >
                    <div className="w-7 h-7 rounded-full bg-[var(--foreground)]/5 group-hover:bg-stone-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-stone-950 flex items-center justify-center transition shrink-0">
                      <Award className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center justify-between gap-1">
                        <span className="block font-black text-xs truncate">{isAr ? 'مكافآت سلطان الراوية' : 'Royal Rewards'}</span>
                        <span className="text-[9px] font-black bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-2 py-0.5 rounded-full shrink-0">
                          ★ {currentCustomer ? currentCustomer.savedLoyaltyPoints : 1250} Pts
                        </span>
                      </div>
                      <span className="block text-[10px] text-[var(--foreground)]/50 font-normal truncate">{isAr ? 'استبدال النقاط وحلوى مجانية' : 'Redeem points for perks'}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      openCustomerAccountTab('deliveries');
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[var(--foreground)] hover:bg-[var(--secondary-color)] transition group text-start"
                  >
                    <div className="w-7 h-7 rounded-full bg-[var(--foreground)]/5 group-hover:bg-stone-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-stone-950 flex items-center justify-center transition shrink-0">
                      <Package className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <span className="block font-black text-xs truncate">{isAr ? 'طلباتي والتوصيل الحي' : 'Orders & Deliveries'}</span>
                      <span className="block text-[10px] text-[var(--foreground)]/50 font-normal truncate">{isAr ? 'متابعة مسار الطلب وإعادة الطلب' : 'Live tracking & re-orders'}</span>
                    </div>
                  </button>
                </div>

                {/* 3. Table Reservation Action */}
                {onOpenReserve && (
                  <div className="pt-1 border-t border-[var(--foreground)]/10">
                    <button
                      onClick={() => {
                        onOpenReserve();
                        setProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-2xl text-xs font-bold text-[var(--foreground)] hover:bg-[var(--secondary-color)] transition text-start"
                    >
                      <Calendar className="w-4 h-4 text-[var(--foreground)]" />
                      <span>{isAr ? 'حجز طاولة ملكية' : 'Reserve Royal Table'}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search on tablet & mobile (< 1024px): Separate full-width fluid row directly under navbar */}
      <div className="lg:hidden w-full h-14 flex items-center bg-[var(--card-white)] rounded-full ps-5 sm:ps-6 pe-2 shadow-plush-pill animate-fade-in">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isAr ? 'ابحث عن الأطباق، المشروبات، أو المنتجات...' : 'Search dishes, beverages, or menu products...'}
          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:outline-none min-w-0"
        />
        <button 
          type="button"
          className="w-10 h-10 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center shrink-0 hover:opacity-90 transition shadow-sm"
        >
          <Search className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 4. LUXURY FLOATING NAVIGATION DRAWER (< 1024px Tablets & Mobile)         */}
      {/* 5px margin all around, rounded-[36px], detached floating card elevation  */}
      {/* ========================================================================= */}
      {navDrawerOpen && (
        <div className="fixed inset-0 z-[120] flex animate-in fade-in duration-300">
          {/* Dimmed Ambient Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setNavDrawerOpen(false)}
          />

          {/* Floating Drawer Card (5px margin all around, rounded-[36px]) */}
          <div 
            className="relative z-10 w-full max-w-md m-[5px] h-[calc(100vh-10px)] flex flex-col bg-[var(--card-white)] text-[var(--foreground)] rounded-[36px] shadow-plush-modal overflow-hidden border border-[var(--foreground)]/10 animate-in slide-in-from-start duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 1. Header Bar: Brand + Close */}
            <div className="p-5 border-b border-[var(--foreground)]/10 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center font-serif text-sm font-black shadow-inner">
                  {isAr ? 'ر' : 'R'}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-base tracking-tight text-[var(--foreground)]">
                      {isAr ? 'الراوية' : 'Rawiya'}
                    </h3>
                    <span className="text-[9px] font-black uppercase tracking-wider bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                      <Crown className="w-2.5 h-2.5" />
                      <span>{isAr ? 'ملكي' : 'Royal'}</span>
                    </span>
                  </div>
                  <span className="text-[10px] text-[var(--foreground)]/50 font-medium block">
                    {isAr ? 'المطبخ المصري الفاخر والتراث الأصيل' : 'Heirloom Egyptian Gastronomy'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setNavDrawerOpen(false)}
                className="w-10 h-10 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--foreground)]/10 text-[var(--foreground)] flex items-center justify-center transition active:scale-95 shrink-0"
                aria-label={isAr ? 'إغلاق القائمة' : 'Close navigation drawer'}
              >
                <X className="w-5 h-5 stroke-[2]" />
              </button>
            </div>

            {/* Scrollable Drawer Body */}
            <div className="p-5 overflow-y-auto space-y-5 flex-1 no-scrollbar text-start">
              
              {/* 2. Branch Selector Pill & Collapsible */}
              <div className="p-4 bg-[var(--secondary-color)]/70 rounded-[28px] border border-[var(--foreground)]/5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[var(--foreground)]" />
                    <span className="text-xs font-black uppercase tracking-wider text-[var(--foreground)]/70">
                      {isAr ? 'الفرع النشط' : 'Current Branch'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerBranchOpen(!drawerBranchOpen)}
                    className="text-[11px] font-bold text-stone-950 dark:text-white underline hover:opacity-80"
                  >
                    {drawerBranchOpen ? (isAr ? 'إخفاء الفروع' : 'Hide') : (isAr ? 'تغيير الفرع' : 'Change')}
                  </button>
                </div>

                <div className="flex items-center justify-between bg-[var(--card-white)] p-3 rounded-[20px] shadow-2xs">
                  <div>
                    <span className="font-extrabold text-sm block text-[var(--foreground)]">
                      {(activeBranch.shortName && activeBranch.shortName[locale]) || activeBranch.name[locale]}
                    </span>
                    <span className="text-[10px] text-[var(--foreground)]/60 font-medium block">
                      {activeBranch.address[locale]}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-stone-200 dark:bg-stone-800 text-[var(--foreground)] shrink-0">
                    {activeBranch.openingHours}
                  </span>
                </div>

                {drawerBranchOpen && (
                  <div className="space-y-1.5 pt-1 animate-fade-in">
                    {RAWIYA_BRANCHES.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          setActiveBranch(b);
                          setDrawerBranchOpen(false);
                        }}
                        className={`w-full p-2.5 rounded-[18px] text-start transition flex items-center justify-between text-xs ${
                          activeBranch.id === b.id
                            ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black'
                            : 'bg-[var(--card-white)] hover:bg-stone-200 dark:hover:bg-stone-800 text-[var(--foreground)]'
                        }`}
                      >
                        <div>
                          <span className="font-bold block">{(b.shortName && b.shortName[locale]) || b.name[locale]}</span>
                          <span className={`text-[10px] block ${activeBranch.id === b.id ? 'opacity-80' : 'text-[var(--foreground)]/60'}`}>
                            {b.address[locale]}
                          </span>
                        </div>
                        {activeBranch.id === b.id && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. Menu Categories & Products (Deeply Padded Nestify Sizing) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[var(--foreground)]/60 flex items-center gap-1.5">
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>{isAr ? 'أقسام المنتجات وقائمة الطعام' : 'Menu Categories & Products'}</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]/70">
                    6 {isAr ? 'أقسام' : 'Categories'}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {RAWIYA_CATEGORIES.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    const count = cat.id === 'all' 
                      ? menuItems.length 
                      : menuItems.filter(m => m.category === cat.id).length;
                    const desc = CATEGORY_DESCRIPTIONS[cat.id] || { ar: '', en: '' };
                    const IconComp = CATEGORY_ICONS[cat.id] || Sparkles;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setNavDrawerOpen(false);
                        }}
                        className={`w-full p-3 rounded-[22px] text-start transition-all flex items-center justify-between gap-3 group select-none ${
                          isActive 
                            ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black shadow-plush-pill' 
                            : 'bg-[var(--secondary-color)]/60 hover:bg-[var(--secondary-color)] text-[var(--foreground)]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                            isActive
                              ? 'bg-white/15 dark:bg-stone-950/15 text-white dark:text-stone-950 ring-1 ring-white/20 dark:ring-stone-950/20'
                              : 'bg-[var(--card-white)] text-[var(--foreground)] shadow-2xs ring-1 ring-black/5 dark:ring-white/10'
                          }`}>
                            <IconComp className="w-4 h-4 stroke-[2]" />
                          </div>
                          <div className="min-w-0">
                            <span className="font-extrabold text-sm block truncate">
                              {cat.name[locale]}
                            </span>
                            <span className={`text-[10px] block truncate ${
                              isActive ? 'opacity-80' : 'text-[var(--foreground)]/50'
                            }`}>
                              {desc[locale]}
                            </span>
                          </div>
                        </div>

                        <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                          isActive 
                            ? 'bg-white/20 dark:bg-stone-950/20 text-inherit' 
                            : 'bg-[var(--card-white)] text-[var(--foreground)] ring-1 ring-black/5 dark:ring-white/10'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Royal Customer Account Hub (5 Direct Shortcuts) */}
              <div className="p-4 bg-[var(--secondary-color)]/60 rounded-[28px] border border-[var(--foreground)]/5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-[var(--foreground)]/60 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    <span>{isAr ? 'حساب ضيف الراوية الملكي' : 'Royal Customer Account'}</span>
                  </span>
                  {currentCustomer && (
                    <span className="text-[10px] font-extrabold text-stone-900 dark:text-stone-100 bg-stone-200 dark:bg-stone-800 px-2.5 py-0.5 rounded-full">
                      ★ {currentCustomer.savedLoyaltyPoints} Pts
                    </span>
                  )}
                </div>

                {currentCustomer ? (
                  <div className="flex items-center justify-between bg-[var(--card-white)] p-3 rounded-[20px] shadow-2xs">
                    <div className="flex items-center gap-3">
                      <img
                        src={currentCustomer.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                        alt={currentCustomer.name}
                        className="w-10 h-10 rounded-full object-cover ring-1 ring-black/10"
                      />
                      <div>
                        <span className="font-extrabold text-sm block text-[var(--foreground)]">
                          {currentCustomer.name}
                        </span>
                        <span className="text-[10px] font-mono text-[var(--foreground)]/60 block">
                          {currentCustomer.phone}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        customerLogout();
                        setNavDrawerOpen(false);
                      }}
                      className="text-[11px] font-bold text-stone-500 hover:text-stone-950 dark:hover:text-white"
                    >
                      {isAr ? 'خروج' : 'Sign Out'}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenCustomerAuth) onOpenCustomerAuth();
                      setNavDrawerOpen(false);
                    }}
                    className="w-full h-11 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-xs shadow-sm hover:opacity-90 transition flex items-center justify-center gap-2"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تسجيل الدخول / إنشاء حساب ضيف' : 'Guest Sign In / Register'}</span>
                  </button>
                )}

                {/* 5 Module Action Buttons */}
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  {[
                    { id: 'profile' as const, labelAr: 'الملف والحساسيات', labelEn: 'Profile & Dietary', icon: User },
                    { id: 'addresses' as const, labelAr: 'عناوين التوصيل', labelEn: 'Delivery Addresses', icon: MapPin },
                    { id: 'payments' as const, labelAr: 'طرق الدفع وميزة', labelEn: 'Payment & Meeza', icon: CreditCard },
                    { id: 'rewards' as const, labelAr: 'مكافآت الولاء', labelEn: 'Royal Rewards', icon: Award },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          openCustomerAccountTab(item.id);
                          setNavDrawerOpen(false);
                        }}
                        className="p-2.5 rounded-[18px] bg-[var(--card-white)] hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 text-[var(--foreground)] text-start transition flex items-center gap-2 border border-[var(--foreground)]/5 shadow-2xs group"
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[11px] font-bold truncate">
                          {isAr ? item.labelAr : item.labelEn}
                        </span>
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      openCustomerAccountTab('deliveries');
                      setNavDrawerOpen(false);
                    }}
                    className="col-span-2 p-2.5 rounded-[18px] bg-[var(--card-white)] hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 text-[var(--foreground)] text-start transition flex items-center justify-between border border-[var(--foreground)]/5 shadow-2xs group"
                  >
                    <div className="flex items-center gap-2">
                      <Package className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-[11px] font-bold">
                        {isAr ? 'سجل الطلبات والتوصيل الحي' : 'Orders & Live Tracking'}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold opacity-60">↗</span>
                  </button>
                </div>
              </div>

              {/* 5. Wishlist Quick Access */}
              <button
                type="button"
                onClick={() => {
                  setWishlistDrawerOpen(true);
                  setNavDrawerOpen(false);
                }}
                className="w-full p-3.5 rounded-[24px] bg-[var(--card-white)] border border-[var(--foreground)]/10 hover:border-[var(--foreground)]/30 text-[var(--foreground)] flex items-center justify-between shadow-2xs transition"
              >
                <div className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 stroke-[2]" />
                  <span className="text-xs font-black">
                    {isAr ? 'قائمة الرغبات التراثية' : 'Heirloom Wishlist'}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-stone-200 dark:bg-stone-800 text-[var(--foreground)]">
                  {wishlist.length}
                </span>
              </button>

              {/* 6. Dining & Staff Actions */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                {onOpenReserve && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenReserve();
                      setNavDrawerOpen(false);
                    }}
                    className="p-3 rounded-[20px] bg-[var(--secondary-color)] hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 text-[var(--foreground)] transition flex items-center justify-center gap-2 text-xs font-black"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{isAr ? 'حجز طاولة' : 'Reserve Table'}</span>
                  </button>
                )}

                {onOpenStaffModal && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenStaffModal();
                      setNavDrawerOpen(false);
                    }}
                    className="p-3 rounded-[20px] bg-[var(--secondary-color)] hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 text-[var(--foreground)] transition flex items-center justify-center gap-2 text-xs font-black"
                  >
                    <Users className="w-4 h-4" />
                    <span>{isAr ? 'فريق الطهاة' : 'Our Staff'}</span>
                  </button>
                )}
              </div>

              {/* 7. Secret Admin / Staff Switcher */}
              <div className="pt-2 border-t border-[var(--foreground)]/10 flex items-center justify-between text-[11px] text-[var(--foreground)]/60 px-1">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentSurface('kitchen');
                    setNavDrawerOpen(false);
                  }}
                  className="hover:underline font-bold"
                >
                  {isAr ? 'شاشة المطبخ (KDS)' : 'Kitchen KDS'}
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentSurface('driver');
                    setNavDrawerOpen(false);
                  }}
                  className="hover:underline font-bold"
                >
                  {isAr ? 'بوابة الكابتن' : 'Driver Portal'}
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenAdminLogin) onOpenAdminLogin();
                    setNavDrawerOpen(false);
                  }}
                  className="hover:underline font-bold"
                >
                  {isAr ? 'الإدارة' : 'Admin'}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </header>
  );
};
