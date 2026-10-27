'use client';

import React from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { 
  X, 
  Sparkles, 
  Crown, 
  Flame, 
  UtensilsCrossed, 
  Coffee, 
  Cake, 
  UserCheck, 
  Users,
  Compass
} from 'lucide-react';

interface OurStaffModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface StaffMember {
  id: string;
  name: { en: string; ar: string };
  role: { en: string; ar: string };
  tier: { en: string; ar: string };
  station: { en: string; ar: string };
  experience: { en: string; ar: string };
  bio: { en: string; ar: string };
  avatar: string;
  badgeColor: string;
}

const RAWIYA_STAFF: StaffMember[] = [
  {
    id: 'staff-1',
    name: { en: 'Chef Mahmoud El-Masry', ar: 'الشيف محمود المصري' },
    role: { en: 'Executive Chef & Heirloom Culinary Master', ar: 'الشيف التنفيذي وعميد المطبخ المصري الملكي' },
    tier: { en: 'Executive Culinary Leadership', ar: 'القيادة الفندقية والتنفيذية' },
    station: { en: 'Royal Nile Kitchen & Historic Archive', ar: 'المطبخ الرئيسي وأرشيف وصفات المحروسة' },
    experience: { en: '26 Years Fine Egyptian Gastronomy', ar: '26 عاماً في فنون الطهي المصري الرفيع' },
    bio: { 
      en: 'Curates Rawiya heirloom recipes from Abdeen Palace banquets, slow claypot braises, and golden buffalo ghee infusions.',
      ar: 'يقود تطوير قائمة الراوية بمزج أسرار مآدب قصر عابدين التاريخية مع تقنيات طواجن الفخار المعتقة.'
    },
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400',
    badgeColor: 'bg-[var(--foreground)]/10 text-[var(--foreground)]',
  },
  {
    id: 'staff-2',
    name: { en: 'Chef Bahia El-Sohagy', ar: 'الشيف بهية السوهاجي' },
    role: { en: 'Chef de Cuisine (Upper Egypt Claypots & Fatta)', ar: 'كبير طهاة الطواجن والفتة والمطبخ الصعيدي' },
    tier: { en: 'Senior Kitchen Management', ar: 'إدارة مطبخ الطواجن والولائم' },
    station: { en: 'Wood-Fired Terracotta Ovens & Slow Broths', ar: 'أفران الفخار الصعيدي ومرق الموزات المعتق' },
    experience: { en: '20 Years Master of Egyptian Claypots', ar: '20 عاماً في طواجن الفخار والفتة المصرية' },
    bio: {
      en: 'Specializes in 8-hour sealed oxtail and lamb shank terracotta claypots with heirloom spices from Upper Egypt.',
      ar: 'متخصصة في إحكام غلق طواجن العكاوي والموزات بمرق المستكة وحب الهان وتقلية الخل والثوم البلدي.'
    },
    avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400',
    badgeColor: 'bg-[var(--foreground)]/10 text-[var(--foreground)]',
  },
  {
    id: 'staff-3',
    name: { en: 'Master Hamido El-Iskandarani', ar: 'المعلم حميدو الإسكندراني' },
    role: { en: 'Mediterranean Seafood & Singari Authority', ar: 'كبير مسؤولي صيد وبحريات الإسكندرية والسنجاري' },
    tier: { en: 'Specialist Seafood Chief', ar: 'رئيس محطة الأسماك وبحريات المتوسط' },
    station: { en: 'Live Charcoal Grills & Singari Baking Hearth', ar: 'شوايات الفحم الحجري وأفران السنجاري المفتوحة' },
    experience: { en: '22 Years Mediterranean Coastal Grilling', ar: '22 عاماً في تحضير الأسماك وبحري الإسكندرية' },
    bio: {
      en: 'Bakes butterfly seabass Singari style with Alexandria heritage marinade, fresh coriander, and cold-pressed Sinai olive oil.',
      ar: 'يتقن شوي سمك القاروص السنجاري بتتبيلة بحري الأثرية والكزبرة الخضراء وزيت زيتون سيناء البكر.'
    },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    badgeColor: 'bg-[var(--foreground)]/10 text-[var(--foreground)]',
  },
  {
    id: 'staff-4',
    name: { en: 'Chef Gihan El-Sherbini', ar: 'شيف جيهان الشربيني' },
    role: { en: 'Head Pastry Chef & Heritage Confectioner', ar: 'رئيسة قسم الحلويات المصرية الأصيلة' },
    tier: { en: 'Pastry & Baking Leadership', ar: 'رئاسة قسم المخبوزات والحلويات' },
    station: { en: 'Baladi Brick Ovens & Fresh Cream Stills', ar: 'أفران الطوب الفلاحي وقشطة دينا الطازجة' },
    experience: { en: '15 Years Artisan Egyptian Pastry', ar: '15 عاماً في الحلويات التراثية المصرية' },
    bio: {
      en: 'Bakes golden Umm Ali with puff pastry sheets, pure buffalo cream, Egyptian honey, and slow-roasted pistachios.',
      ar: 'تخبز أم علي المحروسة برقائق الميلفاي الذهبية والقشطة البلدي وعسل النحل البري والمكسرات المحمصة.'
    },
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    badgeColor: 'bg-[var(--foreground)]/10 text-[var(--foreground)]',
  },
  {
    id: 'staff-5',
    name: { en: 'Captain Fouad Fahmy', ar: 'كابتن فؤاد فهمي' },
    role: { en: 'Master of Cold Sips, Hibiscus & Hawag Coffee', ar: 'كبير خبراء المشروبات التراثية والقهوة المحوجة' },
    tier: { en: 'Beverage & Egyptian Sips Specialist', ar: 'أخصائي المشروبات والتقطير البارد' },
    station: { en: 'Cold Aswan Hibiscus Tower & Copper Coffee Sand Heaters', ar: 'محطة الكركديه الأسواني ورملية القهوة النحاس' },
    experience: { en: '14 Years Egyptian Artisanal Sips', ar: '14 عاماً في المشروبات التقليدية والقهوة' },
    bio: {
      en: 'Cold brews wild dark Aswan hibiscus for 18 hours and brews copper-pot coffee infused with El-Harraz cardamom and mastic.',
      ar: 'يبتكر استخلاص الكركديه الأسواني على البارد لـ 18 ساعة والقهوة المحوجة بمستكة وهيل الحراز التاريخي.'
    },
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    badgeColor: 'bg-[var(--foreground)]/10 text-[var(--foreground)]',
  },
  {
    id: 'staff-6',
    name: { en: 'Captain Ibrahim El-Naggar', ar: 'كابتن إبراهيم النجار' },
    role: { en: 'Maître d’Hôtel & Royal Nile Hospitality Lead', ar: 'مدير الضيافة الملكية وتجربة رواد النيل' },
    tier: { en: 'Front-of-House Leadership', ar: 'إدارة صالات الضيافة والبروتوكول' },
    station: { en: 'Zamalek Nile Terrace & Historic Salons', ar: 'صالونات قصر الزمالك وتراس النيل' },
    experience: { en: '18 Years Luxury Nile Hospitality', ar: '18 عاماً في بروتوكول الضيافة الفاخرة' },
    bio: {
      en: 'Preserves the legendary Egyptian warmth, welcoming VIP guests to scenic Nile view salons with gracious heritage manners.',
      ar: 'يشرف على تطبيق أصول الضيافة المصرية العريقة واستقبال كبار الضيوف في صالونات النيل بإطلالتها الساحرة.'
    },
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    badgeColor: 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400',
  },
  {
    id: 'staff-7',
    name: { en: 'Captains & Hospitality Team', ar: 'قباطنة الخدمة وفريق الضيافة' },
    role: { en: 'Tableside Hospitality & Service Team', ar: 'فريق الخدمة وإرشاد الضيوف وتقديم الأطباق' },
    tier: { en: 'Frontline Guest Service Team', ar: 'فريق خدمة الموائد الميداني' },
    station: { en: 'All Dining Salons & Nile View Terraces', ar: 'كافة صالات الطعام وتراس النيل الخالد' },
    experience: { en: 'Egyptian Chamber of Tourism Certified', ar: 'معتمدون من غرفة المنشآت الفندقية والسياحية' },
    bio: {
      en: 'Trained to present the finest culinary preparations and provenance as each dish arrives hot at your table.',
      ar: 'مدربون على تقديم وتفصيل كل طبق فور تقديمه ساخناً لضمان تجربة ضيافة حية لا تُنسى.'
    },
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    badgeColor: 'bg-blue-500/20 text-blue-600 dark:text-blue-400',
  },
];

export const OurStaffModal: React.FC<OurStaffModalProps> = ({ isOpen, onClose }) => {
  const { locale } = useRawiya();
  const isAr = locale === 'ar';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-[5px] sm:p-4 md:p-8 animate-in fade-in duration-300">
      {/* Dimmed Ambient Backdrop with Deep Blur */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Floating Card Modal (Double rounded 44px, tactile elevation) */}
      <div 
        className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[var(--surface-color)] text-[var(--foreground)] rounded-[32px] sm:rounded-[40px] md:rounded-[44px] shadow-plush-modal p-5 sm:p-8 md:p-10 border border-[var(--foreground)]/5 animate-in slide-in-from-bottom-6 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 end-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] hover:scale-105 active:scale-95 transition-transform shadow-sm"
          aria-label={isAr ? 'إغلاق النافذة' : 'Close modal'}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center shadow-inner shrink-0">
            <Users className="w-7 h-7 stroke-[2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl sm:text-3xl font-black text-[var(--foreground)] tracking-tight">
                {isAr ? 'فريق الطهاة والخدمة التراثية' : 'Our Culinary & Service Staff'}
              </h2>
              <span className="text-xs font-black px-3 py-1 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]">
                {RAWIYA_STAFF.length} {isAr ? 'كوادر' : 'Staff Pillars'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--foreground)]/60 font-medium mt-1">
              {isAr 
                ? 'الهيكل القيادي الكامل من الشيف التنفيذي حتى قباطنة الضيافة وفرق الخدمة' 
                : 'Complete culinary hierarchy from Executive Chef to hospitality service captains'}
            </p>
          </div>
        </div>

        {/* Staff Hierarchy List */}
        <div className="space-y-4">
          {RAWIYA_STAFF.map((member, index) => (
            <div 
              key={member.id}
              className="p-5 sm:p-6 rounded-[30px] bg-[var(--secondary-color)]/40 hover:bg-[var(--secondary-color)]/70 transition-all border border-[var(--foreground)]/5 flex flex-col md:flex-row md:items-center justify-between gap-5 group"
            >
              {/* Left: Avatar + Identity + Station */}
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <div className="relative shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-2 ring-[var(--foreground)]/10 shadow-md">
                    <img 
                      src={member.avatar} 
                      alt={member.name[locale]} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <span className="absolute -bottom-1 -start-1 w-6 h-6 rounded-full bg-stone-900 text-stone-100 text-[10px] font-black flex items-center justify-center shadow-md border border-stone-700">
                    #{index + 1}
                  </span>
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full ${member.badgeColor}`}>
                      {member.tier[locale]}
                    </span>
                    <span className="text-[10px] font-semibold text-[var(--foreground)]/50">
                      • {member.experience[locale]}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-[var(--foreground)] tracking-tight">
                    {member.name[locale]}
                  </h3>

                  <p className="text-xs font-bold text-[var(--foreground)]/70">
                    {member.role[locale]}
                  </p>

                  <p className="text-xs text-[var(--foreground)]/70 line-clamp-2 pt-1 leading-relaxed">
                    {member.bio[locale]}
                  </p>
                </div>
              </div>

              {/* Right: Station Pill */}
              <div className="shrink-0 md:text-end pt-2 md:pt-0 border-t md:border-t-0 border-[var(--foreground)]/10">
                <span className="text-[10px] font-bold text-[var(--foreground)]/50 uppercase tracking-wider block">
                  {isAr ? 'محطة الإشراف' : 'Prep Station'}
                </span>
                <span className="inline-block mt-1 text-xs font-black px-3 py-1 rounded-full bg-[var(--surface-color)] text-[var(--foreground)] shadow-sm border border-[var(--foreground)]/10">
                  {member.station[locale]}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="mt-8 pt-6 border-t border-[var(--foreground)]/10 flex items-center justify-between flex-wrap gap-4">
          <div className="text-xs text-[var(--foreground)]/60 font-medium">
            {isAr ? 'يخضع جميع الطهاة وفريق الضيافة لتدريب أسبوعي معتمد في فنون الضيافة المصرية الراقية.' : 'All staff undergo certified weekly training in authentic Egyptian hospitality.'}
          </div>
          <button
            onClick={onClose}
            className="h-11 px-7 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-xs shadow-md hover:scale-105 active:scale-95 transition-all"
          >
            {isAr ? 'إغلاق القائمة' : 'Close Roster'}
          </button>
        </div>
      </div>
    </div>
  );
};
