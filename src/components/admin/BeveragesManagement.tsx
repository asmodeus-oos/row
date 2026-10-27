'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { MenuItem } from '@/types/rawiya';
import { 
  Coffee, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Sparkles, 
  Clock, 
  Droplets, 
  Flame, 
  Snowflake, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export const BeveragesManagement: React.FC = () => {
  const { 
    menuItems, 
    addMenuItem, 
    updateMenuItem, 
    deleteMenuItem, 
    toggle86Availability, 
    locale 
  } = useRawiya();
  const isAr = locale === 'ar';

  const [search, setSearch] = useState('');
  const [beverageFilter, setBeverageFilter] = useState<'all' | 'iced' | 'hot' | 'tea'>('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBeverage, setEditingBeverage] = useState<MenuItem | null>(null);

  // Drinks form state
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
    originAr: 'أسوان والنوبة',
    originEn: 'Aswan & Nubia',
    heritageEra: '1902 • العصر الملكي المصري',
    price: 45,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700',
    calories: 85,
    volumeMl: 350,
  });

  // Filter only items with category === 'drinks'
  const allBeverages = menuItems.filter((item) => item.category === 'drinks');

  const filteredBeverages = allBeverages.filter((item) => {
    const query = search.toLowerCase();
    const matchQuery = 
      item.name.ar.toLowerCase().includes(query) ||
      item.name.en.toLowerCase().includes(query) ||
      item.origin.ar.toLowerCase().includes(query) ||
      item.origin.en.toLowerCase().includes(query);

    if (beverageFilter === 'iced') {
      return matchQuery && (item.name.en.toLowerCase().includes('iced') || item.name.en.toLowerCase().includes('cold') || item.name.ar.includes('مثلج') || item.name.ar.includes('بارد'));
    }
    if (beverageFilter === 'hot') {
      return matchQuery && (item.name.en.toLowerCase().includes('coffee') || item.name.en.toLowerCase().includes('sahlab') || item.name.ar.includes('قهوة') || item.name.ar.includes('سحلب'));
    }
    if (beverageFilter === 'tea') {
      return matchQuery && (item.name.en.toLowerCase().includes('tea') || item.name.ar.includes('شاي'));
    }
    return matchQuery;
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingBeverage) {
      updateMenuItem(editingBeverage.id, {
        name: { ar: formData.nameAr, en: formData.nameEn },
        description: { ar: formData.descAr, en: formData.descEn },
        story: { ar: formData.storyAr, en: formData.storyEn },
        chefNote: { ar: formData.chefNotesAr, en: formData.chefNotesEn },
        chefNotes: { ar: formData.chefNotesAr, en: formData.chefNotesEn },
        pairingRecommendation: { ar: formData.pairingAr, en: formData.pairingEn },
        origin: { ar: formData.originAr, en: formData.originEn },
        heritageEra: { ar: formData.heritageEra, en: formData.heritageEra },
        price: Number(formData.price),
        image: formData.image,
        calories: Number(formData.calories),
      });
      setEditingBeverage(null);
    } else {
      addMenuItem({
        slug: formData.nameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: { ar: formData.nameAr, en: formData.nameEn },
        description: { ar: formData.descAr, en: formData.descEn },
        story: { ar: formData.storyAr, en: formData.storyEn },
        chefNote: { ar: formData.chefNotesAr, en: formData.chefNotesEn },
        chefNotes: { ar: formData.chefNotesAr, en: formData.chefNotesEn },
        pairingRecommendation: { ar: formData.pairingAr, en: formData.pairingEn },
        origin: { ar: formData.originAr, en: formData.originEn },
        heritageEra: { ar: formData.heritageEra, en: formData.heritageEra },
        price: Number(formData.price),
        category: 'drinks',
        image: formData.image,
        calories: Number(formData.calories),
        nutrition: {
          calories: Number(formData.calories),
          protein: 2,
          carbs: 18,
          fats: 0,
        },
        prepTimeMinutes: 10,
        isAvailable: true,
        rating: 4.9,
        reviewCount: 38,
        dietary: ['halal', 'vegan'],
        allergens: [],
        station: 'infusions',
      });
      setIsCreateOpen(false);
    }
  };

  const startEdit = (item: MenuItem) => {
    setEditingBeverage(item);
    setFormData({
      nameAr: item.name.ar,
      nameEn: item.name.en,
      descAr: item.description.ar,
      descEn: item.description.en,
      storyAr: item.story.ar,
      storyEn: item.story.en,
      chefNotesAr: item.chefNotes ? item.chefNotes.ar : item.chefNote.ar,
      chefNotesEn: item.chefNotes ? item.chefNotes.en : item.chefNote.en,
      pairingAr: item.pairingRecommendation.ar,
      pairingEn: item.pairingRecommendation.en,
      originAr: item.origin.ar,
      originEn: item.origin.en,
      heritageEra: typeof item.heritageEra === 'object' ? item.heritageEra.ar : item.heritageEra,
      price: item.price,
      category: 'drinks',
      image: item.image,
      calories: item.calories,
      volumeMl: 350,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Bar */}
      <div className="p-6 sm:p-8 rounded-[38px] bg-[var(--card-white)] shadow-plush-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">
            <Coffee className="w-4 h-4" />
            <span>{isAr ? 'قسم المشروبات والعصائر والتقطير البارد' : 'Beverages, Sips & Natural Juices Management'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)]">
            {isAr ? 'إدارة المشروبات وعصائر المحروسة' : 'Beverages & Juices Control Hub'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 mt-0.5">
            {isAr 
              ? `إجمالي ${allBeverages.length} مشروبات وعصائر معتمدة • تحكم كامل في الوصفات، التوافر 86، والأسعار`
              : `Total ${allBeverages.length} active artisan sips • Full control over recipes, 86 availability, and pricing`}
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
              originAr: 'أسوان والنوبة',
              originEn: 'Aswan & Nubia',
              heritageEra: '1902 • العصر الملكي المصري',
              price: 45,
              category: 'drinks',
              image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700',
              calories: 85,
              volumeMl: 350,
            });
            setIsCreateOpen(true);
          }}
          className="h-14 px-8 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-xs shadow-plush-pill transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>{isAr ? 'إضافة مشروب أو عصير جديد' : 'Add New Beverage / Juice'}</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="w-full sm:w-80 h-12 flex items-center bg-[var(--card-white)] rounded-full px-5 shadow-plush-pill">
          <Search className="w-4 h-4 text-[var(--foreground)]/40 me-2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAr ? 'بحث في المشروبات والعصائر...' : 'Search beverages & juices...'}
            className="w-full bg-transparent text-xs font-semibold text-[var(--foreground)] placeholder:text-[var(--foreground)]/40 focus:outline-none"
          />
        </div>

        {/* Sub-Filters */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: { ar: 'كافة المشروبات', en: 'All Sips' }, icon: Droplets },
            { id: 'iced', label: { ar: 'المثلجات والعصائر', en: 'Iced & Juices' }, icon: Snowflake },
            { id: 'hot', label: { ar: 'القهوة والسحلب الساخن', en: 'Hot & Sahlab' }, icon: Flame },
            { id: 'tea', label: { ar: 'شاي الأعشاب والزرادية', en: 'Teas & Herbal' }, icon: Coffee },
          ].map((f) => {
            const Icon = f.icon;
            const active = beverageFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setBeverageFilter(f.id as any)}
                className={`h-10 px-4 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                  active
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm'
                    : 'bg-[var(--card-white)] text-[var(--foreground)]/70 hover:text-[var(--foreground)] shadow-plush-pill'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{f.label[locale]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Beverages */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBeverages.map((drink) => (
          <div 
            key={drink.id}
            className={`p-6 rounded-[36px] bg-[var(--card-white)] shadow-plush-card flex flex-col justify-between space-y-4 border transition-all ${
              !drink.isAvailable ? 'opacity-65 border-rose-500/30' : 'border-[var(--foreground)]/5'
            }`}
          >
            <div>
              {/* Image & Quick Badges */}
              <div className="relative h-44 rounded-[26px] overflow-hidden mb-4">
                <img 
                  src={drink.image} 
                  alt={drink.name[locale]} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 end-3 flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase shadow-sm ${
                    drink.isAvailable 
                      ? 'bg-emerald-500 text-stone-950' 
                      : 'bg-rose-500 text-white'
                  }`}>
                    {drink.isAvailable ? (isAr ? 'متاح للطلب ✓' : 'In Stock') : (isAr ? 'منتهي 86' : 'Sold Out 86')}
                  </span>
                </div>
                <div className="absolute bottom-3 start-3">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-black">
                    {drink.price} {isAr ? 'ج.م' : 'EGP'}
                  </span>
                </div>
              </div>

              {/* Title & Origin */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[var(--foreground)]/70">
                  {drink.origin[locale]}
                </span>
                <h3 className="text-lg font-black text-[var(--foreground)] line-clamp-1">
                  {drink.name[locale]}
                </h3>
                <p className="text-xs text-[var(--foreground)]/65 line-clamp-2 leading-relaxed">
                  {drink.description[locale]}
                </p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-[var(--foreground)]/10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => toggle86Availability(drink.id)}
                className={`flex-1 h-10 px-3 rounded-full text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                  drink.isAvailable
                    ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 hover:bg-rose-500/25'
                    : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25'
                }`}
              >
                <span>{drink.isAvailable ? (isAr ? 'تعطيل (86)' : 'Mark 86') : (isAr ? 'إعادة الإتاحة ✓' : 'Make Active')}</span>
              </button>

              <button
                type="button"
                onClick={() => startEdit(drink)}
                className="w-10 h-10 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 active:scale-95 transition"
                title={isAr ? 'تعديل الوصفة' : 'Edit Recipe'}
              >
                <Edit3 className="w-4 h-4 text-[var(--foreground)]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (confirm(isAr ? 'هل أنت متأكد من حذف هذا المشروب؟' : 'Delete this beverage?')) {
                    deleteMenuItem(drink.id);
                  }
                }}
                className="w-10 h-10 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center hover:bg-rose-500/20 transition"
                title={isAr ? 'حذف' : 'Delete'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Create or Edit Beverage */}
      {(isCreateOpen || editingBeverage) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fade-in">
          <div 
            className="relative w-full max-w-2xl bg-[var(--card-white)] text-[var(--foreground)] rounded-[44px] p-6 sm:p-10 shadow-plush-modal space-y-6 border border-[var(--foreground)]/5 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => { setIsCreateOpen(false); setEditingBeverage(null); }}
              className="absolute top-6 end-6 w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 active:scale-95 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center shadow-inner">
                <Coffee className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[var(--foreground)]">
                  {editingBeverage 
                    ? (isAr ? 'تعديل وصفة المشروب / العصير' : 'Edit Beverage Recipe') 
                    : (isAr ? 'إضافة عصير أو مشروب مصري جديد' : 'New Egyptian Beverage / Juice')}
                </h3>
                <p className="text-xs text-[var(--foreground)]/60">
                  {isAr ? 'أدخل تفاصيل التقطير، الوصف التراثي، والسعر بالجنيه' : 'Set extraction notes, product description, and EGP price'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'اسم المشروب (بالعربية)' : 'Beverage Name (Arabic)'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nameAr}
                    onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                    placeholder="مثال: عصير قصب بالزنجبيل والليمون البلدي"
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'اسم المشروب (بالإنجليزية)' : 'Beverage Name (English)'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    placeholder="e.g. Baladi Sugarcane with Ginger & Lime"
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'الوصف ومكونات التحضير (بالعربية)' : 'Description & Ingredients (Arabic)'}
                </label>
                <textarea
                  rows={2}
                  required
                  value={formData.descAr}
                  onChange={(e) => setFormData({ ...formData, descAr: e.target.value })}
                  className="w-full bg-[var(--secondary-color)] rounded-[24px] p-4 text-xs font-semibold text-[var(--foreground)] border-0"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'الوصف التراثي للمشروب' : 'Heritage & Product Description'}
                </label>
                <textarea
                  rows={2}
                  required
                  value={formData.storyAr}
                  onChange={(e) => setFormData({ ...formData, storyAr: e.target.value })}
                  className="w-full bg-[var(--secondary-color)] rounded-[24px] p-4 text-xs font-semibold text-[var(--foreground)] border-0"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                    {isAr ? 'السعرات الحرارية' : 'Calories (kcal)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.calories}
                    onChange={(e) => setFormData({ ...formData, calories: Number(e.target.value) })}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'الحجم التقديري (مل)' : 'Volume (ml)'}
                  </label>
                  <input
                    type="number"
                    value={formData.volumeMl}
                    onChange={(e) => setFormData({ ...formData, volumeMl: Number(e.target.value) })}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'رابط صورة العصير أو المشروب' : 'Image URL'}
                </label>
                <input
                  type="url"
                  required
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-xs shadow-xl transition flex items-center justify-center gap-2 border-0"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>{editingBeverage ? (isAr ? 'حفظ التعديلات' : 'Save Changes') : (isAr ? 'اعتماد المشروب بالقائمة' : 'Add to Menu')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setIsCreateOpen(false); setEditingBeverage(null); }}
                  className="h-14 px-8 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] font-bold text-xs hover:bg-[var(--secondary-color)]/80 transition"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
