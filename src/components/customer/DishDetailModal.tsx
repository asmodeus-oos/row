'use client';

import React, { useState } from 'react';
import { MenuItem, SelectedModifier } from '@/types/rawiya';
import { useRawiya } from '@/context/RawiyaContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  X, 
  Flame, 
  Clock, 
  Sparkles, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Check, 
  Compass,
  HeartHandshake,
  UtensilsCrossed,
  Leaf,
  Heart
} from 'lucide-react';

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({ dish, onClose }) => {
  const { locale, addToCart } = useRawiya();
  const isAr = locale === 'ar';

  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<SelectedModifier[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [addedToast, setAddedToast] = useState(false);

  if (!dish) return null;

  // Toggle or select modifier
  const handleModifierSelect = (
    groupId: string,
    groupName: { en: string; ar: string },
    optionId: string,
    optionName: { en: string; ar: string },
    priceDelta: number,
    isMulti: boolean
  ) => {
    setSelectedModifiers((prev) => {
      if (isMulti) {
        const exists = prev.some((m) => m.groupId === groupId && m.optionId === optionId);
        if (exists) {
          return prev.filter((m) => !(m.groupId === groupId && m.optionId === optionId));
        } else {
          return [...prev, { groupId, groupName, optionId, name: optionName, priceDelta }];
        }
      } else {
        // Single selection: replace any existing from this group
        const filtered = prev.filter((m) => m.groupId !== groupId);
        return [...filtered, { groupId, groupName, optionId, name: optionName, priceDelta }];
      }
    });
  };

  const isOptionSelected = (groupId: string, optionId: string) => {
    return selectedModifiers.some((m) => m.groupId === groupId && m.optionId === optionId);
  };

  const modDeltaTotal = selectedModifiers.reduce((acc, m) => acc + m.priceDelta, 0);
  const finalUnitPrice = dish.price + modDeltaTotal;
  const totalPrice = finalUnitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(dish, quantity, selectedModifiers, specialInstructions);
    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-[5px] sm:p-4 md:p-8 animate-in fade-in duration-300">
      {/* 5% Floating Card Backdrop with Deep Ambient Blur */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Floating Card Modal (Double rounded 44px, borderless, deep tactile elevation) */}
      <div 
        className="relative z-10 w-full max-w-3xl max-h-[94vh] overflow-y-auto bg-[var(--surface-color)] text-[var(--foreground)] rounded-[32px] sm:rounded-[44px] shadow-plush-modal p-5 sm:p-8 md:p-10 transition-all duration-300 border border-[var(--foreground)]/5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 end-6 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--secondary-color)]/80 text-[var(--foreground)] backdrop-blur-md transition-transform hover:scale-110 active:scale-95 shadow-md"
          aria-label={isAr ? 'إغلاق النافذة' : 'Close modal'}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Top Header Row with Price */}
        <div className="flex items-center justify-between mb-5 pe-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--secondary-color)] text-xs font-bold text-[var(--foreground)]">
            <Sparkles className="w-3.5 h-3.5 text-[var(--foreground)]" />
            <span>{isAr ? 'تفاصيل الوصفة التراثية' : 'Heirloom Recipe Details'}</span>
          </div>

          <div className="text-end">
            <div className="text-2xl font-black text-[var(--foreground)]">
              {finalUnitPrice.toFixed(0)} <span className="text-sm font-normal text-[var(--foreground)]/60">{isAr ? 'ج.م' : 'EGP'}</span>
            </div>
          </div>
        </div>

        {/* Hero Culinary Image */}
        <div className="relative w-full h-72 md:h-96 rounded-[36px] overflow-hidden mb-8 shadow-inner group">
          <img
            src={dish.image}
            alt={dish.name[locale]}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Origin Badge & Preparation Time */}
          <div className="absolute top-5 start-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-stone-900/90 text-white font-bold text-xs tracking-wider uppercase backdrop-blur-md shadow-lg">
              <Compass className="w-3.5 h-3.5" />
              {dish.origin[locale]}
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black/50 text-white font-medium text-xs backdrop-blur-md">
              <Clock className="w-3.5 h-3.5" />
              {dish.prepTimeMinutes} {isAr ? 'دقيقة' : 'mins'}
            </span>
          </div>

          {/* Dish Title on Image Overlay */}
          <div className="absolute bottom-6 start-6 end-6 flex items-end justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                {dish.name[locale]}
              </h2>
              <p className="text-stone-300 text-sm md:text-base font-medium mt-1">
                {typeof dish.heritageEra === 'object' ? dish.heritageEra[locale] : dish.heritageEra}
              </p>
            </div>
          </div>
        </div>

        {/* The Cultural Story / حكاية الطبق */}
        <div className="mb-8 p-6 md:p-8 rounded-[32px] bg-[var(--secondary-color)]/50 backdrop-blur-sm relative overflow-hidden">
          <div className="flex items-center gap-2 mb-3 text-[var(--foreground)] font-bold text-sm tracking-widest uppercase">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>{isAr ? 'وصف وتراث الطبق' : 'Product Heritage & Recipe Details'}</span>
          </div>
          <p className="text-base md:text-lg leading-relaxed text-[var(--foreground)]/90 italic font-serif">
            "{dish.story[locale]}"
          </p>

          {/* Chef Notes & Provenance */}
          <div className="mt-5 pt-5 border-t border-[var(--foreground)]/10 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
            <div className="flex items-start gap-2">
              <HeartHandshake className="w-4 h-4 text-[var(--foreground)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block text-[var(--foreground)]">
                  {isAr ? 'لمسة الشيف ومصدر المكونات:' : 'Chef Provenance:'}
                </span>
                <span className="text-[var(--foreground)]/70">
                  {dish.chefNotes[locale]}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <UtensilsCrossed className="w-4 h-4 text-[var(--foreground)] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block text-[var(--foreground)]">
                  {isAr ? 'اقتراح الشيف للتقديم:' : 'Recommended Pairing:'}
                </span>
                <span className="text-[var(--foreground)]/70">
                  {dish.pairingRecommendation[locale]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Dietary & Macro Pills */}
        <div className="mb-8">
          <h4 className="text-xs font-bold text-[var(--foreground)]/60 uppercase tracking-wider mb-3">
            {isAr ? 'القيمة الغذائية والمكونات' : 'Nutritional Profile'}
          </h4>
          <div className="flex flex-wrap gap-2.5">
            <Badge variant="secondary" className="px-3.5 py-1.5 rounded-full font-medium text-xs flex items-center gap-1.5 shadow-xs">
              <Flame className="w-3.5 h-3.5 text-[var(--foreground)]" />
              <span>{dish.nutrition.calories} {isAr ? 'سعرة' : 'kcal'}</span>
            </Badge>
            <Badge variant="secondary" className="px-3.5 py-1.5 rounded-full font-medium text-xs flex items-center gap-1.5 shadow-xs">
              <UtensilsCrossed className="w-3.5 h-3.5 text-[var(--foreground)]" />
              <span>{dish.nutrition.protein}g {isAr ? 'بروتين' : 'Protein'}</span>
            </Badge>
            <Badge variant="secondary" className="px-3.5 py-1.5 rounded-full font-medium text-xs flex items-center gap-1.5 shadow-xs">
              <Leaf className="w-3.5 h-3.5 text-stone-600 dark:text-stone-300" />
              <span>{dish.nutrition.carbs}g {isAr ? 'كربوهيدرات' : 'Carbs'}</span>
            </Badge>
            <Badge variant="secondary" className="px-3.5 py-1.5 rounded-full font-medium text-xs flex items-center gap-1.5 shadow-xs">
              <Heart className="w-3.5 h-3.5 text-stone-600 dark:text-stone-300" />
              <span>{dish.nutrition.fats}g {isAr ? 'دهون صحية' : 'Healthy Fats'}</span>
            </Badge>
            {dish.isGlutenFree && (
              <Badge variant="outline" className="px-3.5 py-1.5 rounded-full text-emerald-600 dark:text-emerald-400 border-emerald-500/30 text-xs flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                <span>{isAr ? 'خالٍ من الغلوتين' : 'Gluten Free'}</span>
              </Badge>
            )}
            {dish.isSpicy && (
              <Badge variant="outline" className="px-3.5 py-1.5 rounded-full text-red-600 dark:text-red-400 border-red-500/30 text-xs flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>{isAr ? 'حار وناري' : 'Spicy'}</span>
              </Badge>
            )}
          </div>
        </div>

        {/* Modifier Customization Groups */}
        {dish.modifierGroups && dish.modifierGroups.length > 0 && (
          <div className="mb-8 space-y-6">
            <h3 className="text-lg font-bold text-[var(--foreground)]">
              {isAr ? 'خيارات التخصيص والإضافات' : 'Customization & Add-ons'}
            </h3>
            {dish.modifierGroups.map((group) => (
              <div key={group.id} className="p-5 rounded-[28px] bg-[var(--secondary-color)]/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-[var(--foreground)]">
                    {group.name[locale]}
                  </span>
                  <span className="text-xs text-[var(--foreground)]/60">
                    {group.required 
                      ? (isAr ? 'إلزامي *' : 'Required *') 
                      : (isAr ? 'اختياري' : 'Optional')}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {group.options.map((option) => {
                    const selected = isOptionSelected(group.id, option.id);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          handleModifierSelect(
                            group.id,
                            group.name,
                            option.id,
                            option.name,
                            option.priceDelta,
                            group.maxSelect ? group.maxSelect > 1 : false
                          )
                        }
                        className={`flex items-center justify-between p-3.5 rounded-[22px] transition-all duration-200 text-start ${
                          selected
                            ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold shadow-md scale-[1.01]'
                            : 'bg-[var(--surface-color)] text-[var(--foreground)] hover:bg-[var(--secondary-color)]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs transition-colors ${
                            selected ? 'bg-white dark:bg-stone-950 text-stone-950 dark:text-white' : 'border border-[var(--foreground)]/20'
                          }`}>
                            {selected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="text-sm font-medium">{option.name[locale]}</span>
                        </div>
                        {option.priceDelta > 0 && (
                          <span className={`text-xs font-semibold ${selected ? 'text-white dark:text-stone-950 font-bold' : 'text-[var(--foreground)]/70'}`}>
                            +{option.priceDelta} {isAr ? 'ج.م' : 'EGP'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Special Cooking Instructions */}
        <div className="mb-8">
          <label className="block text-xs font-bold text-[var(--foreground)]/70 uppercase tracking-wider mb-2">
            {isAr ? 'ملاحظات خاصة للشيف' : 'Special Instructions for the Chef'}
          </label>
          <Textarea
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder={
              isAr
                ? 'أي حساسية، تفضيلات تقديم، أو ملاحظات خاصة على التتبيل...'
                : 'Any allergies, preparation preferences, or seasoning requests...'
            }
            className="rounded-[24px] p-4 bg-[var(--secondary-color)]/40 border-0 focus-visible:ring-2 focus-visible:ring-stone-950 dark:focus-visible:ring-white text-sm resize-none"
            rows={2}
          />
        </div>

        {/* Bottom Sticky Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[var(--foreground)]/10">
          {/* Quantity Stepper (Double rounded pill) */}
          <div className="flex items-center gap-3 bg-[var(--secondary-color)] px-4 py-2 rounded-full shadow-inner">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--surface-color)] text-[var(--foreground)] hover:scale-105 active:scale-95 disabled:opacity-40 transition-all shadow-sm"
              aria-label={isAr ? 'تقليل الكمية' : 'Decrease quantity'}
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-bold text-lg text-[var(--foreground)]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--surface-color)] text-[var(--foreground)] hover:scale-105 active:scale-95 transition-all shadow-sm"
              aria-label={isAr ? 'زيادة الكمية' : 'Increase quantity'}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Bag Button (Deep tactile luxury glow) */}
          <Button
            onClick={handleAddToCart}
            className="w-full sm:w-auto flex-1 h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-extrabold text-base px-8 shadow-xl transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-3 border-0"
          >
            {addedToast ? (
              <>
                <Check className="w-5 h-5 stroke-[3] text-current" />
                <span>{isAr ? 'تمت الإضافة إلى سلتك!' : 'Added to Bag!'}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>
                  {isAr ? 'إضافة إلى السلة' : 'Add to Bag'} — {totalPrice.toFixed(0)} {isAr ? 'ج.م' : 'EGP'}
                </span>
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
