'use client';

import React from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { ProfileTab } from './ProfileTab';
import { AddressesTab } from './AddressesTab';
import { PaymentsTab } from './PaymentsTab';
import { RewardsTab } from './RewardsTab';
import { DeliveriesTab } from './DeliveriesTab';
import { Order } from '@/types/rawiya';
import { User, MapPin, CreditCard, Award, Package, X, Sparkles, Crown } from 'lucide-react';

interface CustomerAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLiveTracker?: (order: Order) => void;
}

export const CustomerAccountModal: React.FC<CustomerAccountModalProps> = ({
  isOpen,
  onClose,
  onOpenLiveTracker,
}) => {
  const {
    currentCustomer,
    customerAccountActiveTab,
    setCustomerAccountActiveTab,
    locale,
  } = useRawiya();

  const isAr = locale === 'ar';

  if (!isOpen) return null;

  const TABS = [
    {
      id: 'profile' as const,
      labelAr: 'الملف الشخصي',
      labelEn: 'Profile & Dietary',
      icon: User,
    },
    {
      id: 'addresses' as const,
      labelAr: 'عناوين التوصيل',
      labelEn: 'Delivery Addresses',
      icon: MapPin,
    },
    {
      id: 'payments' as const,
      labelAr: 'طرق الدفع والمحافظ',
      labelEn: 'Payment Methods',
      icon: CreditCard,
    },
    {
      id: 'rewards' as const,
      labelAr: 'مكافآت الولاء',
      labelEn: 'Royal Rewards',
      icon: Award,
      badge: currentCustomer ? `${currentCustomer.savedLoyaltyPoints} Pts` : undefined,
    },
    {
      id: 'deliveries' as const,
      labelAr: 'سجل الطلبات والتوصيل',
      labelEn: 'Orders & Deliveries',
      icon: Package,
    },
  ];

  return (
    <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-md flex items-center justify-center p-[5px] sm:p-4 md:p-6 animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[var(--card-white)] rounded-[32px] sm:rounded-[36px] shadow-plush-modal border border-[var(--foreground)]/10 overflow-hidden flex flex-col my-auto max-h-[94vh]">
        
        {/* Top Header Bar */}
        <div className="p-6 sm:p-8 border-b border-[var(--foreground)]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={currentCustomer?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                alt={currentCustomer?.name || 'Customer'}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-stone-900/10 dark:ring-white/20 shadow-sm"
              />
              <span className="absolute -bottom-0.5 -end-0.5 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-[var(--card-white)]" />
            </div>

            <div className="space-y-0.5 text-start">
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-[var(--foreground)]">
                  {currentCustomer?.name || (isAr ? 'حساب ضيف الراوية' : 'Royal Guest Account')}
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider bg-stone-950 dark:bg-white text-white dark:text-stone-950 px-2.5 py-0.5 rounded-full">
                  <Crown className="w-3 h-3" />
                  <span>{isAr ? 'سلطان الراوية' : 'Royal Sultan'}</span>
                </span>
              </div>
              <p className="text-xs text-[var(--foreground)]/60 font-mono">
                {currentCustomer?.phone || '+20 10 847 2910'} · {currentCustomer?.email || 'tarek.shennawy@gmail.com'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-full bg-[var(--secondary-color)] hover:bg-[var(--foreground)]/10 text-[var(--foreground)] flex items-center justify-center transition active:scale-95 shrink-0"
            title={isAr ? 'إغلاق' : 'Close'}
          >
            <X className="w-5 h-5 stroke-[2]" />
          </button>
        </div>

        {/* Tactile Tab Navigation Dock */}
        <div className="px-6 sm:px-8 pt-4 pb-2 border-b border-[var(--foreground)]/5 bg-[var(--secondary-color)]/50">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = customerAccountActiveTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCustomerAccountActiveTab(tab.id)}
                  className={`h-11 px-4 sm:px-5 rounded-full text-xs font-black transition-all flex items-center gap-2 shrink-0 select-none ${
                    isActive
                      ? 'bg-stone-950 dark:bg-white text-white dark:text-stone-950 shadow-sm scale-102'
                      : 'bg-[var(--card-white)] text-[var(--foreground)]/70 border border-[var(--foreground)]/10 hover:border-[var(--foreground)]/30 hover:text-[var(--foreground)]'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2]" />
                  <span>{isAr ? tab.labelAr : tab.labelEn}</span>
                  {tab.badge && (
                    <span
                      className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white dark:bg-stone-950/20 dark:text-stone-950'
                          : 'bg-stone-200 dark:bg-stone-800 text-[var(--foreground)]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Body (Scrollable) */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {customerAccountActiveTab === 'profile' && <ProfileTab />}
          {customerAccountActiveTab === 'addresses' && <AddressesTab />}
          {customerAccountActiveTab === 'payments' && <PaymentsTab />}
          {customerAccountActiveTab === 'rewards' && <RewardsTab />}
          {customerAccountActiveTab === 'deliveries' && (
            <DeliveriesTab
              onOpenLiveTracker={onOpenLiveTracker}
              onCloseAccountModal={onClose}
            />
          )}
        </div>
      </div>
    </div>
  );
};
