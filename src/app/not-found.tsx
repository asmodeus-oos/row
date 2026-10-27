'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-[var(--frame-bg)] text-[var(--foreground)] flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="w-16 h-16 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 flex items-center justify-center font-serif text-2xl font-black shadow-plush-card mb-6">
        ر
      </div>
      
      <span className="text-xs font-mono font-bold uppercase tracking-widest text-stone-500 mb-2">
        404 · الصفحة غير موجودة
      </span>
      
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
        المسار المطلوب غير متاح
      </h1>
      
      <p className="text-sm text-[var(--foreground)]/60 max-w-md mb-8">
        نأسف، لم نتمكن من العثور على الصفحة أو الطبق المطلوب. يمكنك العودة إلى قائمة أطباق ومنتجات الراوية الملكية.
      </p>

      <Link
        href="/"
        className="h-12 px-7 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-plush-pill hover:opacity-90 active:scale-95 transition-all inline-flex items-center gap-2"
      >
        <Compass className="w-4 h-4" />
        <span>العودة للقائمة الرئيسية (Menu)</span>
      </Link>
    </div>
  );
}
