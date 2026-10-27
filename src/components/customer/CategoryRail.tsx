'use client';

import React from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { RAWIYA_CATEGORIES } from '@/data/rawiyaMenu';
import { SlidersHorizontal } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

interface CategoryRailProps {
  onToggleFilterModal?: () => void;
}

export const CategoryRail: React.FC<CategoryRailProps> = ({ onToggleFilterModal }) => {
  const { activeCategory, setActiveCategory, locale } = useRawiya();
  const isAr = locale === 'ar';

  const [emblaRef] = useEmblaCarousel({
    dragFree: true,
    containScroll: 'trimSnaps',
    direction: isAr ? 'rtl' : 'ltr',
  });

  return (
    <div className="flex items-center gap-3 w-full animate-fade-in select-none">
      {/* Sleek Squircle Filter Button */}
      <button 
        type="button"
        onClick={onToggleFilterModal}
        className="w-12 h-12 rounded-[18px] bg-[var(--card-white)] shadow-plush-subtle flex items-center justify-center text-[var(--foreground)] shrink-0 hover:scale-105 active:scale-95 transition-all border border-[var(--foreground)]/5"
        title={isAr ? 'تصفية الفئات' : 'Filter categories'}
        aria-label={isAr ? 'تصفية الفئات' : 'Filter categories'}
      >
        <SlidersHorizontal className="w-4 h-4 text-[var(--foreground)]" />
      </button>

      {/* Swipeable Carousel Embla Rail for Category Capsules (with py-2 so shadows never crop) */}
      <div className="overflow-hidden flex-1 cursor-grab active:cursor-grabbing py-2 -my-2" ref={emblaRef}>
        <div className="flex items-center gap-2.5 px-1">
          {RAWIYA_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`h-11 px-6 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap flex items-center justify-center shrink-0 select-none border ${
                  isActive
                    ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-plush-card font-black border-transparent ring-2 ring-stone-900/20 dark:ring-white/30'
                    : 'bg-[var(--card-white)] text-[var(--foreground)]/70 hover:text-[var(--foreground)] shadow-plush-subtle border-[var(--foreground)]/5 hover:border-[var(--foreground)]/15'
                }`}
              >
                <span>{cat.name[locale]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
