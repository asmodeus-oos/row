'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { RAWIYA_BRANCHES } from '@/data/rawiyaMenu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  X, 
  Calendar, 
  Clock, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Compass,
  Crown
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface TableReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TableReservationModal: React.FC<TableReservationModalProps> = ({ isOpen, onClose }) => {
  const { locale, createReservation } = useRawiya();
  const isAr = locale === 'ar';

  const [branchId, setBranchId] = useState(RAWIYA_BRANCHES[0].id);
  const [customerName, setCustomerName] = useState(isAr ? 'سارة المنشاوي' : 'Sara El-Menshawy');
  const [customerPhone, setCustomerPhone] = useState('+20 10 112 3344');
  const [guestsCount, setGuestsCount] = useState(4);
  const [date, setDate] = useState('2026-10-28');
  const [timeSlot, setTimeSlot] = useState('8:30 PM');
  const [seatingArea, setSeatingArea] = useState<'dining_hall' | 'garden_terrace' | 'royal_majlis' | 'private_booth'>('royal_majlis');
  const [specialRequests, setSpecialRequests] = useState(isAr ? 'احتفال خاص بذكرى سنوية مع باقة ورد وترحيب بمشروب الورد الطبيعي' : 'Special anniversary celebration with floral decor and heritage rose welcome');
  const [confirmedResNo, setConfirmedResNo] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRes = createReservation({
      branchId,
      customerName,
      customerPhone,
      guestsCount,
      date,
      timeSlot,
      seatingArea,
      specialRequests
    });

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.5 },
        colors: ['#000000', '#555555', '#aaaaaa', '#ffffff']
      });
    } catch {}

    setConfirmedResNo(newRes.id);
  };

  const seatingOptions: { id: typeof seatingArea; label: { ar: string; en: string }; desc: { ar: string; en: string } }[] = [
    {
      id: 'royal_majlis',
      label: { ar: 'صالون قصر عابدين الملكي', en: 'Royal Abdeen Salon' },
      desc: { ar: 'جلسة ملكية فاخرة بإطلالة نيلية مع خدمة تشريفات خاصة', en: 'Nile-view royal salon with private butler service' }
    },
    {
      id: 'garden_terrace',
      label: { ar: 'تراس الحديقة والشلال', en: 'Garden Terrace' },
      desc: { ar: 'إطلالة ساحرة في الهواء الطلق مع نوافير ماء', en: 'Open-air courtyard with water features' }
    },
    {
      id: 'private_booth',
      label: { ar: 'كابينة عائلية خاصة', en: 'Private Family Booth' },
      desc: { ar: 'خصوصية تامة مع ستائر مخملية عازلة', en: 'Full privacy with velvet acoustic drapery' }
    },
    {
      id: 'dining_hall',
      label: { ar: 'صالة الضيافة الرئيسية', en: 'Main Dining Hall' },
      desc: { ar: 'أجواء حيوية تتوسطها مدافئ البخور العطرية', en: 'Vibrant atmosphere around incense hearths' }
    }
  ];

  const timeSlots = ['1:30 PM', '3:00 PM', '7:00 PM', '8:30 PM', '9:45 PM', '11:00 PM'];
  const guestOptions = [2, 4, 6, 8, 10, 14];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-[5px] sm:p-4 md:p-8 animate-in fade-in duration-300">
      {/* 5% Floating Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Floating Card Modal */}
      <div 
        className="relative z-10 w-full max-w-2xl max-h-[94vh] overflow-y-auto bg-[var(--surface-color)] text-[var(--foreground)] rounded-[32px] sm:rounded-[40px] md:rounded-[44px] shadow-plush-modal p-5 sm:p-8 md:p-10 border border-[var(--foreground)]/5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 end-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] hover:scale-105 active:scale-95 transition-transform"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmedResNo ? (
          <div className="text-center py-10 space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 stroke-[2]" />
            </div>

            <div>
              <span className="font-mono text-xs px-3.5 py-1 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] font-bold">
                {confirmedResNo.toUpperCase()}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--foreground)] mt-2">
                {isAr ? 'تم تأكيد حجز طاولتك الفاخرة!' : 'Your Luxury Table is Confirmed!'}
              </h2>
              <p className="text-sm text-[var(--foreground)]/70 max-w-md mx-auto mt-2 leading-relaxed">
                {isAr 
                  ? `أهلاً بك يا ${customerName}. فريق راوية بانتظار تشريفكم في تاريخ ${date} الساعة ${timeSlot}.`
                  : `Welcome ${customerName}. The Rawiya team looks forward to welcoming you on ${date} at ${timeSlot}.`}
              </p>
            </div>

            <div className="p-5 rounded-[28px] bg-[var(--secondary-color)]/50 max-w-sm mx-auto text-xs space-y-2 text-start">
              <div className="flex justify-between">
                <span className="text-[var(--foreground)]/60">{isAr ? 'عدد الضيوف:' : 'Guests:'}</span>
                <span className="font-bold text-[var(--foreground)]">{guestsCount} {isAr ? 'أشخاص' : 'guests'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--foreground)]/60">{isAr ? 'منطقة الجلوس:' : 'Seating:'}</span>
                <span className="font-bold text-[var(--foreground)]">
                  {seatingOptions.find((s) => s.id === seatingArea)?.label[locale]}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--foreground)]/60">{isAr ? 'الفرع:' : 'Branch:'}</span>
                <span className="font-bold text-[var(--foreground)]">
                  {RAWIYA_BRANCHES.find((b) => b.id === branchId)?.name[locale]}
                </span>
              </div>
            </div>

            <Button
              onClick={onClose}
              className="rounded-full px-8 h-12 bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold shadow-lg hover:opacity-90"
            >
              {isAr ? 'تم، شكراً لكم' : 'Done, Thank You'}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center">
                <Crown className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-[var(--foreground)]">
                  {isAr ? 'حجز طاولة وتجربة ضيافة ملكية' : 'Reserve a Royal Dining Experience'}
                </h2>
                <p className="text-xs text-[var(--foreground)]/60">
                  {isAr ? 'استمتع بأشهى أطباقنا في أجواء راوية الساحرة' : 'Enjoy our finest culinary dishes in Rawiya luxurious dining atmosphere'}
                </p>
              </div>
            </div>

            {/* Branch Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]/70">
                {isAr ? 'اختر الفرع' : 'Select Branch'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {RAWIYA_BRANCHES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBranchId(b.id)}
                    className={`p-3.5 rounded-[22px] text-start transition-all ${
                      branchId === b.id
                        ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold shadow-md'
                        : 'bg-[var(--secondary-color)] text-[var(--foreground)]'
                    }`}
                  >
                    <div className="font-bold text-xs">{b.name[locale]}</div>
                    <div className="text-[10px] opacity-75 truncate">{b.city[locale]}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Guests Count Pills */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]/70 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[var(--foreground)]" />
                <span>{isAr ? 'عدد الضيوف' : 'Number of Guests'}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {guestOptions.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGuestsCount(g)}
                    className={`h-11 px-5 rounded-full text-xs font-bold transition-all ${
                      guestsCount === g
                        ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-md scale-105'
                        : 'bg-[var(--secondary-color)] text-[var(--foreground)] hover:bg-[var(--secondary-color)]/80'
                    }`}
                  >
                    {g} {isAr ? 'ضيوف' : 'Guests'}
                  </button>
                ))}
              </div>
            </div>

            {/* Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'تاريخ الحجز' : 'Reservation Date'}
                </label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-full bg-[var(--secondary-color)]/60 border-0 h-12 px-5 text-xs text-[var(--foreground)]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'الوقت المفضل' : 'Preferred Time'}
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full h-12 rounded-full bg-[var(--secondary-color)]/60 border-0 px-5 text-xs text-[var(--foreground)] focus:ring-2 focus:ring-stone-950 dark:focus:ring-white"
                >
                  {timeSlots.map((ts) => (
                    <option key={ts} value={ts} className="bg-[var(--surface-color)] text-[var(--foreground)]">
                      {ts}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Seating Area Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)]/70">
                {isAr ? 'منطقة الجلوس المفضلة' : 'Seating Atmosphere'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {seatingOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSeatingArea(opt.id)}
                    className={`p-3.5 rounded-[22px] text-start transition-all ${
                      seatingArea === opt.id
                        ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-bold shadow-md'
                        : 'bg-[var(--secondary-color)]/40 text-[var(--foreground)]'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label[locale]}</div>
                    <div className={`text-[10px] mt-0.5 ${seatingArea === opt.id ? 'text-white/80 dark:text-stone-900/80 font-medium' : 'text-[var(--foreground)]/60'}`}>
                      {opt.desc[locale]}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'الاسم الكريم' : 'Full Name'}
                </label>
                <Input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="rounded-full bg-[var(--secondary-color)]/50 border-0 h-11 px-4 text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'رقم الجوال' : 'Phone Number'}
                </label>
                <Input
                  required
                  dir="ltr"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="rounded-full bg-[var(--secondary-color)]/50 border-0 h-11 px-4 text-xs font-mono"
                />
              </div>
            </div>

            {/* Special Requests */}
            <div>
              <label className="text-xs font-semibold text-[var(--foreground)]/70 block mb-1">
                {isAr ? 'طلبات خاصة (مناسبات، ضيافة خاصة، تجهيز طاولة)' : 'Special Requests'}
              </label>
              <Textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                rows={2}
                className="rounded-[22px] bg-[var(--secondary-color)]/40 border-0 p-3 text-xs"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-extrabold text-base shadow-xl border-0"
            >
              <Sparkles className="w-5 h-5 me-2" />
              <span>{isAr ? 'تأكيد حجز الطاولة الملكية' : 'Confirm Royal Table Booking'}</span>
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
