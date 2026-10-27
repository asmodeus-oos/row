'use client';

import React from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Sparkles 
} from 'lucide-react';

export const RawiyaFooter: React.FC = () => {
  const { locale, setAdminAuthModalOpen } = useRawiya();
  const isAr = locale === 'ar';

  const socialLinks = [
    { 
      name: 'X', 
      label: 'X (Twitter)', 
      href: 'https://x.com',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      )
    },
    { 
      name: 'Instagram', 
      label: 'Instagram', 
      href: 'https://instagram.com',
      svg: (
        <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      )
    },
    { 
      name: 'TikTok', 
      label: 'TikTok', 
      href: 'https://tiktok.com',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.81 4.47 6.3 6.3 0 0 0 1.86-4.47V8.71a8.28 8.28 0 0 0 4.92 1.61V6.86a4.88 4.88 0 0 1-1-.17z"/>
        </svg>
      )
    },
    { 
      name: 'LinkedIn', 
      label: 'LinkedIn', 
      href: 'https://linkedin.com',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m1.4 9.74v-8.37H5.06v8.37z"/>
        </svg>
      )
    },
  ];

  return (
    <footer className="w-full mt-16 pt-12 pb-8 border-t border-[var(--foreground)]/10 text-[var(--foreground)] relative select-none">
      
      {/* Upper Footer: Grid of Brand, Quick Links, Locations & Concierge */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
        
        {/* Brand Monogram & Slogan (Col 1-4) */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-[22px] bg-[var(--foreground)] text-[var(--card-white)] flex items-center justify-center font-serif text-2xl font-black shadow-plush-card">
              {isAr ? 'ر' : 'R'}
            </div>
            <div>
              <span className="font-sans font-black text-2xl tracking-tight text-[var(--foreground)] block">
                {isAr ? 'راوية' : 'RAWIYA'}
              </span>
              <span className="text-[11px] font-bold tracking-widest text-[var(--foreground)]/60 uppercase">
                {isAr ? 'المطعم التراثي الملكي' : 'Royal Heirloom Dining'}
              </span>
            </div>
          </div>

          <p className="text-sm text-[var(--foreground)]/70 leading-relaxed max-w-sm">
            {isAr
              ? 'إحياء أصالة التراث الطهوي المصري بتجارب ضيافة ملكية، ووصفات أصيلة من عمق القاهرة والإسكندرية والصعيد تُطهى بأفران الفخار وعناية الشيف.'
              : 'Preserving Egyptian culinary heritage through royal gastronomy, wood-fired claypots, and authentic recipes curated with contemporary elegance.'}
          </p>

          {/* Monochromatic Social Buttons */}
          <div className="pt-2">
            <span className="text-xs font-bold text-[var(--foreground)]/60 block mb-3 uppercase tracking-wider">
              {isAr ? 'تواصل معنا رقمياً' : 'Follow our journey'}
            </span>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-11 h-11 rounded-[16px] bg-[var(--secondary-color)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--card-white)] flex items-center justify-center font-bold text-sm transition-all duration-300 shadow-sm hover:scale-105 active:scale-95"
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links & Experiences (Col 5-6) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-[var(--foreground)]">
            {isAr ? 'التجربة والضيافة' : 'The Experience'}
          </h4>
          <ul className="space-y-2.5 text-sm font-semibold text-[var(--foreground)]/70">
            <li>
              <a href="#menu" className="hover:text-[var(--foreground)] transition-colors">
                {isAr ? 'قائمة الأطباق الملكية' : 'Heirloom Menu'}
              </a>
            </li>
            <li>
              <a href="#dish-of-day" className="hover:text-[var(--foreground)] transition-colors">
                {isAr ? 'طبق اليوم المختار' : "Chef's Dish of Day"}
              </a>
            </li>
            <li>
              <a href="#majlis" className="hover:text-[var(--foreground)] transition-colors">
                {isAr ? 'مجالس كبار الشخصيات' : 'Royal Majlis Suites'}
              </a>
            </li>
            <li>
              <a href="#catering" className="hover:text-[var(--foreground)] transition-colors">
                {isAr ? 'الضيافة الخارجية للمناسبات' : 'Catering & Events'}
              </a>
            </li>
            <li>
              <a href="#gift-cards" className="hover:text-[var(--foreground)] transition-colors">
                {isAr ? 'بطاقات الإهداء الفاخرة' : 'Heirloom Gift Cards'}
              </a>
            </li>
          </ul>
        </div>

        {/* Branch Locations & Hours (Col 7-9) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-[var(--foreground)]">
            {isAr ? 'الفروع وساعات العمل' : 'Branches & Hours'}
          </h4>
          <div className="space-y-3 text-xs text-[var(--foreground)]/75">
            <div className="p-3.5 rounded-[20px] bg-[var(--card-white)] shadow-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[var(--foreground)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--foreground)]" />
                <span>{isAr ? 'فرع العليا التحلية' : 'Olaya Flagship'}</span>
              </div>
              <p className="text-[11px] text-[var(--foreground)]/60">
                {isAr ? 'شارع الأمير محمد بن عبدالعزيز (التحلية)' : 'Prince Muhammad Ibn Abdulaziz St'}
              </p>
            </div>

            <div className="p-3.5 rounded-[20px] bg-[var(--card-white)] shadow-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[var(--foreground)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--foreground)]" />
                <span>{isAr ? 'فرع مركز الملك عبدالله المالي (كافد)' : 'KAFD Financial Tower'}</span>
              </div>
              <p className="text-[11px] text-[var(--foreground)]/60">
                {isAr ? 'الممشى المالي، البوابة رقم 4' : 'Financial Plaza, Gate 4'}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1 text-[11px] font-semibold text-[var(--foreground)]/60">
              <Clock className="w-3.5 h-3.5 text-[var(--foreground)]" />
              <span>{isAr ? 'يومياً: 12:00 ظهراً – 01:30 بعد منتصف الليل' : 'Daily: 12:00 PM – 01:30 AM'}</span>
            </div>
          </div>
        </div>

        {/* Direct Contact & Concierge (Col 10-12) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-[var(--foreground)]">
            {isAr ? 'الاتصال والكونسيرج' : 'Concierge & Inquiries'}
          </h4>
          <div className="space-y-2.5">
            <a 
              href="mailto:concierge@rawiya.sa"
              className="flex items-center gap-2.5 p-3 rounded-[20px] bg-[var(--card-white)] hover:bg-[var(--secondary-color)] transition-all shadow-xs text-xs font-bold text-[var(--foreground)]"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--secondary-color)] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[var(--foreground)]" />
              </div>
              <div>
                <span className="text-[10px] text-[var(--foreground)]/50 block font-normal">{isAr ? 'البريد الرئيسي' : 'Direct Email'}</span>
                <span>concierge@rawiya.sa</span>
              </div>
            </a>

            <a 
              href="tel:+20227369080"
              className="flex items-center gap-2.5 p-3 rounded-[20px] bg-[var(--card-white)] hover:bg-[var(--secondary-color)] transition-all shadow-xs text-xs font-bold text-[var(--foreground)]"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--secondary-color)] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[var(--foreground)]" />
              </div>
              <div>
                <span className="text-[10px] text-[var(--foreground)]/50 block font-normal">{isAr ? 'خدمة الضيوف والحجوزات' : 'Guest Reservations'}</span>
                <span dir="ltr">+20 2 2736 9080</span>
              </div>
            </a>

            <div className="p-3 rounded-[20px] bg-[var(--secondary-color)]/70 border border-[var(--foreground)]/10 text-[11px] space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[var(--foreground)]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{isAr ? 'منظومة الفاتورة والإيصال الإلكتروني (مصلحة الضرائب المصرية)' : 'ETA Certified E-Invoicing & E-Receipt'}</span>
              </div>
              <p className="text-[10px] text-[var(--foreground)]/60">
                {isAr ? 'سجل تجاري: 184920 • تسجيل ضريبي: 498-120-736' : 'CR: 184920 • Tax Reg: 498-120-736'}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Center Bar: Plush Monochromatic Copyright */}
      <div className="pt-8 border-t border-[var(--foreground)]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-[var(--foreground)]/60">
        
        <div>
          <span>{isAr ? 'تصميم أسموديوس الفاخر' : 'Crafted with Asmodeus Designs'}</span>
        </div>

        {/* Centerpiece user-dedicated copyright */}
        <div className="text-center font-bold text-[var(--foreground)]/80 text-sm">
          {isAr ? (
            <span>
              © 2026 راوية للضيافة الفاخرة. جميع الحقوق محفوظة.
            </span>
          ) : (
            <span>
              © 2026 RAWIYA Hospitality. All rights reserved.
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <a href="#privacy" className="hover:underline">{isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}</a>
          <span>•</span>
          <a href="#terms" className="hover:underline">{isAr ? 'الشروط والأحكام' : 'Terms of Service'}</a>
          <span>•</span>
          <button
            type="button"
            onClick={() => setAdminAuthModalOpen(true)}
            className="text-[var(--foreground)] font-bold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <ShieldCheck className="w-3 h-3" />
            <span>{isAr ? 'بوابة الإدارة' : 'Staff Portal'}</span>
          </button>
        </div>
      </div>

    </footer>
  );
};
