'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { CustomerAddress } from '@/types/rawiya';
import { MapPin, Plus, Check, Trash2, Home, Briefcase, Compass, ShieldAlert, Sparkles, Navigation } from 'lucide-react';

const EGYPT_GOVERNORATES = [
  { id: 'cairo', nameAr: 'القاهرة', nameEn: 'Cairo' },
  { id: 'giza', nameAr: 'الجيزة', nameEn: 'Giza' },
  { id: 'alexandria', nameAr: 'الإسكندرية والساحل', nameEn: 'Alexandria & Coast' },
];

const POPULAR_DISTRICTS = [
  'التجمع الخامس (New Cairo)',
  'الزمالك (Zamalek)',
  'المعادي (Maadi)',
  'الشيخ زايد (Sheikh Zayed)',
  'السادس من أكتوبر (6th of October)',
  'مصر الجديدة (Heliopolis)',
  'مدينة نصر (Nasr City)',
  'الدقي والمهندسين (Dokki & Mohandessin)',
];

export const AddressesTab: React.FC = () => {
  const { currentCustomer, addCustomerAddress, deleteCustomerAddress, setDefaultCustomerAddress, locale } = useRawiya();
  const isAr = locale === 'ar';

  const [isAdding, setIsAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [governorate, setGovernorate] = useState('cairo');
  const [district, setDistrict] = useState(POPULAR_DISTRICTS[0]);
  const [streetName, setStreetName] = useState('');
  const [buildingNo, setBuildingNo] = useState('');
  const [floorNo, setFloorNo] = useState('');
  const [apartmentNo, setApartmentNo] = useState('');
  const [landmark, setLandmark] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  const addresses = currentCustomer?.addresses || [];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!streetName.trim() || !buildingNo.trim()) return;

    const fullAddress = `${district} - شارع ${streetName} - مبنى ${buildingNo}${
      floorNo ? ` - الدور ${floorNo}` : ''
    }${apartmentNo ? ` - شقة ${apartmentNo}` : ''} - ${landmark ? `(علامة مميزة: ${landmark}) - ` : ''}${
      governorate === 'cairo' ? 'القاهرة' : governorate === 'giza' ? 'الجيزة' : 'الإسكندرية'
    }`;

    addCustomerAddress({
      label: label.trim() || (isAr ? 'عنوان توصيل رئيسي' : 'Primary Delivery Address'),
      address: fullAddress,
      governorate,
      district,
      streetName,
      buildingNo,
      floorNo,
      apartmentNo,
      landmark,
      deliveryNotes,
      isDefault: isDefault || addresses.length === 0,
    });

    // Reset form
    setIsAdding(false);
    setLabel('');
    setStreetName('');
    setBuildingNo('');
    setFloorNo('');
    setApartmentNo('');
    setLandmark('');
    setDeliveryNotes('');
    setIsDefault(false);
  };

  return (
    <div className="space-y-6 animate-fade-in text-start">
      {/* Header bar with Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-[var(--secondary-color)] rounded-[28px] border border-[var(--foreground)]/5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-stone-900 dark:text-white" />
            <h3 className="text-sm font-black uppercase tracking-wider text-[var(--foreground)]">
              {isAr ? 'سجل عناوين التوصيل الملكية في مصر' : 'Saved Egyptian Delivery Addresses'}
            </h3>
          </div>
          <p className="text-xs text-[var(--foreground)]/60">
            {isAr
              ? 'إدارة عناوين منزلك، مكتبك وشاليهك لوصول أطباقك ساخنة بأعلى سرعة.'
              : 'Fast-dispatch delivery locations across Greater Cairo & Giza.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAdding(!isAdding)}
          className="h-11 px-5 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black flex items-center justify-center gap-2 shadow-sm hover:opacity-90 active:scale-95 transition"
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إضافة عنوان جديد' : 'Add New Address'}</span>
        </button>
      </div>

      {/* Add Address Form Modal / Inline Card */}
      {isAdding && (
        <form onSubmit={handleAddSubmit} className="p-6 bg-[var(--card-white)] rounded-[28px] border-2 border-stone-950 dark:border-white space-y-5 animate-scale-in shadow-plush-card">
          <div className="flex items-center justify-between border-b border-[var(--foreground)]/10 pb-3">
            <h4 className="text-sm font-black text-[var(--foreground)] flex items-center gap-2">
              <Navigation className="w-4 h-4" />
              <span>{isAr ? 'تفاصيل العنوان المصري الجديد' : 'New Egyptian Address Details'}</span>
            </h4>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-xs font-bold text-stone-500 hover:text-stone-950 dark:hover:text-white"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="space-y-1 sm:col-span-2 md:col-span-1">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'تسمية العنوان (مثل: فيلا التجمع)' : 'Address Label'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'المنزل، المكتب، فيلا الساحل...' : 'Home, Office, Villa...'}
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'المحافظة' : 'Governorate'}
              </label>
              <select
                value={governorate}
                onChange={(e) => setGovernorate(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              >
                {EGYPT_GOVERNORATES.map((gov) => (
                  <option key={gov.id} value={gov.id}>
                    {isAr ? gov.nameAr : gov.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'الحي / المنطقة' : 'District'}
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              >
                {POPULAR_DISTRICTS.map((dist, idx) => (
                  <option key={idx} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'اسم الشارع الرئيسي / الميدان *' : 'Street Name *'}
              </label>
              <input
                type="text"
                required
                placeholder={isAr ? 'شارع التسعين الشمالي، شارع بهلر...' : '90th St, Hassan Sabry...'}
                value={streetName}
                onChange={(e) => setStreetName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'رقم العمارة / الفيلا *' : 'Building / Villa *'}
              </label>
              <input
                type="text"
                required
                placeholder={isAr ? 'عمارة 14 أو فيلا 22' : 'Bldg 14 / Villa 22'}
                value={buildingNo}
                onChange={(e) => setBuildingNo(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'الدور (اختياري)' : 'Floor'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'الدور 4' : '4th Floor'}
                value={floorNo}
                onChange={(e) => setFloorNo(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'رقم الشقة (اختياري)' : 'Apartment'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'شقة 8' : 'Apt 8'}
                value={apartmentNo}
                onChange={(e) => setApartmentNo(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'علامة مميزة قريبة' : 'Nearby Landmark'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'بجوار نادي وادي دجلة...' : 'Next to Wadi Degla Club...'}
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              />
            </div>

            <div className="space-y-1 sm:col-span-2 md:col-span-3">
              <label className="text-[11px] font-bold uppercase text-[var(--foreground)]/70">
                {isAr ? 'تعليمات خاصة لسائق التوصيل' : 'Delivery Driver Instructions'}
              </label>
              <input
                type="text"
                placeholder={isAr ? 'اترك الطلب مع أمن البوابة، الاتصال هاتفياً عند الوصول...' : 'Leave with gate security, call upon arrival...'}
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[var(--secondary-color)] border border-[var(--foreground)]/10 text-xs font-bold text-[var(--foreground)] focus:ring-2 focus:ring-stone-900"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isDefault}
                onChange={(e) => setIsDefault(e.target.checked)}
                className="w-4 h-4 rounded text-stone-950 focus:ring-stone-900"
              />
              <span className="text-xs font-bold text-[var(--foreground)]/80">
                {isAr ? 'تعيين كعنوان توصيل افتراضي' : 'Set as default delivery address'}
              </span>
            </label>

            <button
              type="submit"
              className="h-11 px-6 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-black shadow-sm hover:opacity-90 active:scale-95 transition"
            >
              {isAr ? 'حفظ العنوان الجديد' : 'Save Address'}
            </button>
          </div>
        </form>
      )}

      {/* Address Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.length === 0 ? (
          <div className="col-span-2 p-8 text-center bg-[var(--secondary-color)] rounded-[28px] space-y-2">
            <MapPin className="w-8 h-8 text-[var(--foreground)]/30 mx-auto" />
            <p className="text-xs font-bold text-[var(--foreground)]/60">
              {isAr ? 'لم تقم بإضافة عناوين توصيل بعد.' : 'No delivery addresses saved yet.'}
            </p>
          </div>
        ) : (
          addresses.map((addr) => {
            const isHome = addr.label.includes('Home') || addr.label.includes('المنزل') || addr.label.includes('فيلا');
            const isWork = addr.label.includes('Work') || addr.label.includes('المكتب') || addr.label.includes('العمل');

            return (
              <div
                key={addr.id}
                className={`p-5 rounded-[28px] border transition-all space-y-3 relative flex flex-col justify-between ${
                  addr.isDefault
                    ? 'bg-[var(--card-white)] border-2 border-stone-950 dark:border-white shadow-plush-card'
                    : 'bg-[var(--secondary-color)] border-[var(--foreground)]/10 hover:border-[var(--foreground)]/25'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[var(--foreground)]/5 flex items-center justify-center">
                        {isHome ? (
                          <Home className="w-3.5 h-3.5 text-stone-900 dark:text-white" />
                        ) : isWork ? (
                          <Briefcase className="w-3.5 h-3.5 text-stone-900 dark:text-white" />
                        ) : (
                          <Compass className="w-3.5 h-3.5 text-stone-900 dark:text-white" />
                        )}
                      </div>
                      <span className="text-sm font-black text-[var(--foreground)]">{addr.label}</span>
                    </div>

                    {addr.isDefault ? (
                      <span className="text-[10px] font-black uppercase tracking-wider bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                        <span>{isAr ? 'العنوان الافتراضي' : 'Default'}</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDefaultCustomerAddress(addr.id)}
                        className="text-[10px] font-bold text-[var(--foreground)]/60 hover:text-stone-950 dark:hover:text-white hover:underline transition"
                      >
                        {isAr ? 'جعله افتراضياً' : 'Set as Default'}
                      </button>
                    )}
                  </div>

                  <p className="text-xs font-medium text-[var(--foreground)]/80 leading-relaxed">
                    {addr.address}
                  </p>

                  {addr.deliveryNotes && (
                    <div className="p-2.5 rounded-xl bg-[var(--card-white)] border border-[var(--foreground)]/5 text-[11px] text-[var(--foreground)]/70 flex items-start gap-1.5">
                      <span className="font-bold text-stone-900 dark:text-white">
                        {isAr ? 'ملاحظة السائق:' : 'Driver Note:'}
                      </span>
                      <span>{addr.deliveryNotes}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--foreground)]/10 text-xs">
                  <span className="text-[10px] font-mono text-[var(--foreground)]/50">
                    ID: {addr.id}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteCustomerAddress(addr.id)}
                    className="p-1.5 rounded-full text-stone-400 hover:text-red-500 hover:bg-red-500/10 transition"
                    title={isAr ? 'حذف العنوان' : 'Delete Address'}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
