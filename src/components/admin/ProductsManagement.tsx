'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { MenuItem } from '@/types/rawiya';
import { RAWIYA_CATEGORIES } from '@/data/rawiyaMenu';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Sparkles, 
  Flame, 
  Clock, 
  Compass,
  AlertCircle,
  UtensilsCrossed
} from 'lucide-react';

export const ProductsManagement: React.FC = () => {
  const { 
    menuItems, 
    addMenuItem, 
    updateMenuItem, 
    deleteMenuItem, 
    toggle86Availability, 
    dishOfTheDayId,
    setDishOfTheDayId,
    locale 
  } = useRawiya();
  const isAr = locale === 'ar';

  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingDish, setEditingDish] = useState<MenuItem | null>(null);

  // New Dish Form State
  const [formData, setFormData] = useState({
    nameAr: '',
    nameEn: '',
    descAr: '',
    descEn: '',
    storyAr: '',
    storyEn: '',
    chefNotesAr: '',
    chefNotesEn: '',
    pairingAr: '',
    pairingEn: '',
    originAr: 'القاهرة الفاطمية',
    originEn: 'Historic Cairo',
    heritageEra: '1869 • عصر الخديوي إسماعيل',
    price: 95,
    category: 'mains',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=700',
    calories: 650,
    protein: 45,
    carbs: 55,
    fats: 22,
    prepTimeMinutes: 20,
    station: 'grill' as MenuItem['station'],
  });

  const filteredDishes = menuItems.filter((dish) => {
    if (filterCat !== 'all' && dish.category !== filterCat) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        dish.name.en.toLowerCase().includes(q) ||
        dish.name.ar.includes(q) ||
        dish.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMenuItem({
      slug: formData.nameEn.toLowerCase().replace(/\s+/g, '-'),
      name: { ar: formData.nameAr, en: formData.nameEn },
      description: { ar: formData.descAr, en: formData.descEn },
      story: { ar: formData.storyAr, en: formData.storyEn },
      chefNote: { ar: formData.chefNotesAr, en: formData.chefNotesEn },
      chefNotes: { ar: formData.chefNotesAr, en: formData.chefNotesEn },
      pairingRecommendation: { ar: formData.pairingAr, en: formData.pairingEn },
      origin: { ar: formData.originAr, en: formData.originEn },
      heritageEra: formData.heritageEra,
      price: Number(formData.price),
      category: formData.category,
      image: formData.image,
      calories: Number(formData.calories),
      nutrition: {
        calories: Number(formData.calories),
        protein: Number(formData.protein),
        carbs: Number(formData.carbs),
        fats: Number(formData.fats),
      },
      prepTimeMinutes: Number(formData.prepTimeMinutes),
      dietary: ['halal'],
      allergens: [],
      station: formData.station,
      isAvailable: true,
      isChefPick: true,
      rating: 5.0,
      reviewCount: 1,
    });

    setIsCreateOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDish) return;
    updateMenuItem(editingDish.id, {
      name: { ar: formData.nameAr, en: formData.nameEn },
      description: { ar: formData.descAr, en: formData.descEn },
      story: { ar: formData.storyAr, en: formData.storyEn },
      price: Number(formData.price),
      category: formData.category,
      image: formData.image,
      prepTimeMinutes: Number(formData.prepTimeMinutes),
      station: formData.station,
    });
    setEditingDish(null);
  };

  const openEditModal = (dish: MenuItem) => {
    setFormData({
      nameAr: dish.name.ar,
      nameEn: dish.name.en,
      descAr: dish.description.ar,
      descEn: dish.description.en,
      storyAr: dish.story.ar,
      storyEn: dish.story.en,
      chefNotesAr: dish.chefNotes.ar,
      chefNotesEn: dish.chefNotes.en,
      pairingAr: dish.pairingRecommendation.ar,
      pairingEn: dish.pairingRecommendation.en,
      originAr: dish.origin.ar,
      originEn: dish.origin.en,
      heritageEra: typeof dish.heritageEra === 'object' ? dish.heritageEra.ar : dish.heritageEra,
      price: dish.price,
      category: dish.category,
      image: dish.image,
      calories: dish.calories,
      protein: dish.nutrition.protein,
      carbs: dish.nutrition.carbs,
      fats: dish.nutrition.fats,
      prepTimeMinutes: dish.prepTimeMinutes,
      station: dish.station,
    });
    setEditingDish(dish);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Controls Bar */}
      <div className="p-6 sm:p-8 rounded-[38px] bg-[var(--card-white)] shadow-plush-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? 'إدارة المنتجات والأطباق التراثية' : 'Culinary Products Management'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)]">
            {isAr ? 'قائمة الوصفات والقصص التراثية' : 'Heirloom Dish Catalog'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 mt-0.5">
            {isAr 
              ? `إجمالي ${menuItems.length} أطباق معتمدة • متصلة تلقائياً بمصفوفة المطبخ ومبيعات الضرائب ETA`
              : `Total ${menuItems.length} active culinary recipes • Synced with KDS and ETA`}
          </p>
        </div>

        <button
          onClick={() => {
            setFormData({
              nameAr: '',
              nameEn: '',
              descAr: '',
              descEn: '',
              storyAr: '',
              storyEn: '',
              chefNotesAr: '',
              chefNotesEn: '',
              pairingAr: '',
              pairingEn: '',
              originAr: 'القاهرة الفاطمية',
              originEn: 'Historic Cairo',
              heritageEra: '1869 • عصر الخديوي إسماعيل',
              price: 110,
              category: 'mains',
              image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=700',
              calories: 720,
              protein: 48,
              carbs: 60,
              fats: 28,
              prepTimeMinutes: 25,
              station: 'grill',
            });
            setIsCreateOpen(true);
          }}
          className="h-14 px-8 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-sm shadow-plush-pill transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5 stroke-[3]" />
          <span>{isAr ? 'إضافة طبق تراثي جديد' : 'Create New Dish'}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 w-full h-14 bg-[var(--card-white)] rounded-full px-6 flex items-center gap-3 shadow-plush-pill">
          <Search className="w-4 h-4 text-[var(--foreground)] shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAr ? 'بحث بالاسم، التصنيف، أو المكونات...' : 'Search by title, category, ingredients...'}
            className="w-full bg-transparent text-xs font-semibold text-[var(--foreground)] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none w-full sm:w-auto">
          {RAWIYA_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCat(cat.id)}
              className={`h-11 px-5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                filterCat === cat.id
                  ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm'
                  : 'bg-[var(--card-white)] text-[var(--foreground)]/70 hover:text-[var(--foreground)] shadow-xs'
              }`}
            >
              {cat.name[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Table of Products (Double rounded rows from desifn.webp) */}
      <div className="space-y-3">
        {filteredDishes.map((dish) => (
          <div
            key={dish.id}
            className="p-5 sm:p-6 rounded-[32px] bg-[var(--card-white)] shadow-plush-card flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:scale-[1.004] border border-[var(--foreground)]/5"
          >
            {/* Dish Photo & Basic Details */}
            <div className="flex items-center gap-4 min-w-[280px]">
              <img
                src={dish.image}
                alt={dish.name[locale]}
                className="w-18 h-18 sm:w-20 sm:h-20 rounded-[24px] object-cover shadow-sm shrink-0"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]">
                    {dish.origin[locale]}
                  </span>
                  <span className="text-[10px] text-[var(--foreground)]/50 font-mono">
                    {typeof dish.heritageEra === 'object' ? dish.heritageEra[locale] : dish.heritageEra}
                  </span>
                </div>
                <h3 className="font-extrabold text-base text-[var(--foreground)]">
                  {dish.name[locale]}
                </h3>
                <p className="text-xs text-[var(--foreground)]/60 line-clamp-1 italic font-serif">
                  "{dish.story[locale]}"
                </p>
              </div>
            </div>

            {/* Nutrition & Station Info */}
            <div className="flex items-center gap-3 text-xs text-[var(--foreground)]/70">
              <span className="px-3 py-1.5 rounded-full bg-[var(--secondary-color)] font-semibold flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[var(--foreground)]" />
                <span>{dish.calories} kcal</span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[var(--secondary-color)] font-semibold uppercase flex items-center gap-1.5">
                <UtensilsCrossed className="w-3.5 h-3.5 text-[var(--foreground)]" />
                <span>{dish.station}</span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[var(--secondary-color)] font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[var(--foreground)]" />
                <span>{dish.prepTimeMinutes}m</span>
              </span>
            </div>

            {/* Price & 86 Toggle */}
            <div className="flex items-center justify-between md:justify-end gap-6">
              <div className="text-end">
                <span className="text-2xl font-black text-[var(--foreground)]">
                  {dish.price} <span className="text-xs font-normal text-[var(--foreground)]/60">{isAr ? 'ج.م' : 'EGP'}</span>
                </span>
                <span className="text-[10px] text-[var(--foreground)]/40 block">
                  {isAr ? 'شامل ضريبة 14٪' : 'VAT 14% Included'}
                </span>
              </div>

              {/* Set Dish of the Day */}
              <button
                type="button"
                onClick={() => setDishOfTheDayId(dish.id)}
                className={`h-11 px-4 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs ${
                  dishOfTheDayId === dish.id
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black shadow-sm'
                    : 'bg-[var(--secondary-color)] text-[var(--foreground)]/70 hover:text-[var(--foreground)] hover:bg-[var(--secondary-color)]/80'
                }`}
                title={isAr ? 'تعيين كطبق اليوم المميز للشيف' : "Set as Chef's Dish of the Day"}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {dishOfTheDayId === dish.id
                    ? (isAr ? 'طبق اليوم ★' : 'Dish of Day ★')
                    : (isAr ? 'جعله طبق اليوم' : 'Set Dish of Day')}
                </span>
              </button>

              {/* 86 Live Availability Switch */}
              <button
                type="button"
                onClick={() => toggle86Availability(dish.id)}
                className={`h-11 px-5 rounded-full text-xs font-black transition-all flex items-center gap-2 ${
                  dish.isAvailable
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-500 text-white shadow-md'
                }`}
                title="Toggle 86 (Sold Out)"
              >
                <span className={`w-2.5 h-2.5 rounded-full ${dish.isAvailable ? 'bg-emerald-500' : 'bg-white'}`} />
                <span>{dish.isAvailable ? (isAr ? 'متوفر بالمطبخ ✓' : 'Available ✓') : (isAr ? 'إيقاف مؤقت (86)' : '86 Sold Out')}</span>
              </button>

              {/* Edit and Delete Actions */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(dish)}
                  className="w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 transition"
                  title="Edit dish"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm(isAr ? 'هل أنت متأكد من رغبتك في حذف هذا الطبق؟' : 'Are you sure you want to delete this dish?')) {
                      deleteMenuItem(dish.id);
                    }
                  }}
                  className="w-11 h-11 rounded-full bg-[var(--secondary-color)] text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center hover:scale-105 transition"
                  title="Delete dish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal (Floating Card 44px) */}
      {(isCreateOpen || editingDish) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fade-in">
          <div 
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[var(--card-white)] text-[var(--foreground)] rounded-[44px] p-8 sm:p-10 shadow-plush-modal space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                setIsCreateOpen(false);
                setEditingDish(null);
              }}
              className="absolute top-6 end-6 w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-bold text-[var(--foreground)]/70 uppercase tracking-wider">
                {isCreateOpen ? (isAr ? 'طبق جديد' : 'New Creation') : (isAr ? 'تعديل الطبق' : 'Edit Recipe')}
              </span>
              <h3 className="text-2xl font-black text-[var(--foreground)]">
                {isCreateOpen 
                  ? (isAr ? 'إضافة طبق تراثي جديد لقائمة راوية' : 'Add Heirloom Recipe to Rawiya')
                  : (isAr ? 'تعديل مواصفات وبيانات الطبق' : 'Update Product Specs & Recipe Details')}
              </h3>
            </div>

            <form onSubmit={isCreateOpen ? handleCreateSubmit : handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'اسم الطبق (بالعربية)' : 'Dish Title (Arabic)'}
                  </label>
                  <input
                    required
                    value={formData.nameAr}
                    onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--foreground)] border-0"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'اسم الطبق (بالإنجليزية)' : 'Dish Title (English)'}
                  </label>
                  <input
                    required
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--foreground)] border-0"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'وصف وتفاصيل الطبق (العربية)' : 'Product Description & Heritage Details (Arabic)'}
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.storyAr}
                  onChange={(e) => setFormData({ ...formData, storyAr: e.target.value })}
                  className="w-full bg-[var(--secondary-color)] rounded-[24px] p-4 text-xs font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--foreground)] border-0"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'وصف وتفاصيل الطبق (بالإنجليزية)' : 'Product Description & Heritage Details (English)'}
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.storyEn}
                  onChange={(e) => setFormData({ ...formData, storyEn: e.target.value })}
                  className="w-full bg-[var(--secondary-color)] rounded-[24px] p-4 text-xs font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--foreground)] border-0"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'السعر (ج.م)' : 'Price (EGP)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'التصنيف' : 'Category'}
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-4 text-xs font-semibold text-[var(--foreground)] border-0"
                  >
                    <option value="mains">{isAr ? 'أطباق رئيسية' : 'Mains'}</option>
                    <option value="starters">{isAr ? 'مقبلات ومازات' : 'Starters'}</option>
                    <option value="sides">{isAr ? 'أرز وخبز' : 'Sides'}</option>
                    <option value="desserts">{isAr ? 'حلويات' : 'Desserts'}</option>
                    <option value="drinks">{isAr ? 'مشروبات' : 'Drinks'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'محطة الطهي' : 'Station'}
                  </label>
                  <select
                    value={formData.station}
                    onChange={(e) => setFormData({ ...formData, station: e.target.value as any })}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-4 text-xs font-semibold text-[var(--foreground)] border-0"
                  >
                    <option value="grill">{isAr ? 'مشاوي وجمر' : 'Grill'}</option>
                    <option value="mezze">{isAr ? 'مقبلات باردة' : 'Cold Mezze'}</option>
                    <option value="pastry">{isAr ? 'مخبز وحلويات' : 'Bakery/Pastry'}</option>
                    <option value="infusions">{isAr ? 'تقطير ومشروبات' : 'Infusions'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'وقت الإعداد (د)' : 'Prep Time (m)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.prepTimeMinutes}
                    onChange={(e) => setFormData({ ...formData, prepTimeMinutes: Number(e.target.value) })}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'رابط صورة الطبق' : 'Dish Photo URL'}
                </label>
                <input
                  required
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                />
              </div>

              <button
                type="submit"
                className="w-full h-14 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-sm shadow-plush-card hover:opacity-90 transition mt-2"
              >
                {isCreateOpen ? (isAr ? 'حفظ الطبق ونشره بالقائمة' : 'Publish Culinary Dish') : (isAr ? 'تحديث الطبق' : 'Save Updates')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
