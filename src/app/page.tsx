'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { NestifyHeader } from '@/components/customer/NestifyHeader';
import { CategoryRail } from '@/components/customer/CategoryRail';
import { BentoGridCustomer } from '@/components/customer/BentoGridCustomer';
import { DishDetailModal } from '@/components/customer/DishDetailModal';
import { CartDrawer } from '@/components/customer/CartDrawer';
import { WishlistSidebar } from '@/components/customer/WishlistSidebar';
import { CheckoutModal } from '@/components/customer/CheckoutModal';
import { OrderTracker } from '@/components/customer/OrderTracker';
import { TableReservationModal } from '@/components/customer/TableReservationModal';
import { OurStaffModal } from '@/components/customer/OurStaffModal';
import { RawiyaFooter } from '@/components/customer/RawiyaFooter';
import { CustomerAccountModal } from '@/components/customer/account/CustomerAccountModal';
import { CustomerAuthModal } from '@/components/auth/CustomerAuthModal';
import { AdminAuthModal } from '@/components/auth/AdminAuthModal';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { KitchenKDSView } from '@/components/kitchen/KitchenKDSView';
import { DriverPortalView } from '@/components/driver/DriverPortalView';
import { MenuItem, Order } from '@/types/rawiya';
import { Clock, Navigation, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';

export default function Home() {
  const { 
    currentUser,
    currentSurface, 
    setCurrentSurface,
    selectedDish, 
    setSelectedDish,
    activeOrder,
    setActiveOrder,
    locale,
    theme,
    customerAccountModalOpen,
    setCustomerAccountModalOpen,
    customerAuthModalOpen,
    setCustomerAuthModalOpen,
    adminAuthModalOpen,
    setAdminAuthModalOpen
  } = useRawiya();

  const isAr = locale === 'ar';

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [isViewingTracker, setIsViewingTracker] = useState(false);

  const handleOrderSuccess = (order: Order) => {
    setActiveOrder(order);
    setIsViewingTracker(true);
  };

  // =========================================================================
  // 1. STRICT ADMIN LOGGED IN VIEWPORT
  // If an Admin is logged in: ONLY render AdminDashboard.
  // NO customer header, NO customer cart/wishlist, NO customer login or UI.
  // =========================================================================
  if (currentUser) {
    return (
      <div className="min-h-screen w-full bg-[var(--frame-bg)] text-[var(--foreground)] relative overflow-x-hidden transition-colors duration-300 flex flex-col p-4 sm:p-8 xl:p-12 2xl:p-16">
        {/* Background ambient concentric circular vector guides matching desifn.webp */}
        <div className="fixed inset-0 pointer-events-none opacity-40 overflow-hidden">
          <div className="absolute -top-32 -start-32 w-[700px] h-[700px] rounded-full border border-[var(--foreground)]/10" />
          <div className="absolute top-1/2 -end-48 w-[900px] h-[900px] rounded-full border border-[var(--foreground)]/10" />
        </div>

        <div className="relative w-full z-10">
          <AdminDashboard />
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. CUSTOMER & GUEST STOREFRONT VIEWPORT
  // If no admin is logged in: render Customer Storefront with ZERO admin elements.
  // =========================================================================
  return (
    <div className="min-h-screen w-full bg-[var(--frame-bg)] text-[var(--foreground)] relative overflow-x-hidden transition-colors duration-300 flex flex-col">
      
      {/* Background ambient concentric circular vector guides matching desifn.webp */}
      <div className="fixed inset-0 pointer-events-none opacity-40 overflow-hidden">
        <div className="absolute -top-32 -start-32 w-[700px] h-[700px] rounded-full border border-[var(--foreground)]/10" />
        <div className="absolute top-1/2 -end-48 w-[900px] h-[900px] rounded-full border border-[var(--foreground)]/10" />
      </div>

      {/* True Floating Frame Viewport Shell (5px margin on mobile/tablet, fluid on desktop) */}
      <div className="relative w-full min-h-screen p-[5px] sm:p-2.5 lg:px-8 xl:px-12 2xl:px-16 py-1.5 sm:py-3 lg:py-6 space-y-6 sm:space-y-8 flex flex-col flex-1">
        
        {/* 1. Authentic Plush Header (h-14 rhythm direct from desifn.webp) */}
        <NestifyHeader
          onOpenReserve={() => setReservationModalOpen(true)}
          onOpenAdminLogin={() => setAdminAuthModalOpen(true)}
          onOpenCustomerAuth={() => setCustomerAuthModalOpen(true)}
          onOpenStaffModal={() => setStaffModalOpen(true)}
        />

        {/* 2. Subheader Category Rail & Filter Squircle (Only in customer view) */}
        {currentSurface === 'customer' && !isViewingTracker && (
          <CategoryRail />
        )}

        {/* Custom Luxury Live Order Status Capsule (Responsive wrapping) */}
        {currentSurface === 'customer' && activeOrder && !isViewingTracker && (
          <div className="min-h-14 py-3 sm:py-0 px-5 sm:px-7 bg-[var(--card-white)] rounded-[26px] sm:rounded-full shadow-plush-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs animate-fade-in select-none">
            <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
              <div className="w-2.5 h-2.5 rounded-full bg-stone-900 dark:bg-stone-100 shadow-[0_0_12px_rgba(0,0,0,0.3)] dark:shadow-[0_0_12px_rgba(255,255,255,0.4)] shrink-0" />
              <span className="text-[11px] font-black uppercase tracking-wider text-[var(--foreground)]">
                {isAr ? 'طلبك جارٍ تحضيره' : 'Culinary Order Active'}
              </span>
              <span className="text-[var(--foreground)]/30 font-medium">·</span>
              <span className="font-mono font-bold text-sm text-[var(--foreground)]">{activeOrder.orderNo}</span>
              <span className="text-xs text-[var(--foreground)]/60">
                ({activeOrder.branchName[locale]})
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsViewingTracker(true)}
              className="h-10 px-5 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 text-xs font-bold hover:opacity-90 active:scale-95 transition-all shadow-sm flex items-center gap-1.5 self-end sm:self-auto shrink-0"
            >
              <span>{isAr ? 'متابعة مسار الطلب والفاتورة' : 'Track Order & Invoice'}</span>
              <span className="text-[10px]">↗</span>
            </button>
          </div>
        )}

        {/* 3. Surface Viewport Switcher */}
        <main className="w-full flex-1">
          {currentSurface === 'customer' && (
            isViewingTracker ? (
              <OrderTracker onBackToMenu={() => setIsViewingTracker(false)} />
            ) : (
              <BentoGridCustomer
                onOpenDishDetail={(dish) => setSelectedDish(dish)}
                onOpenReserveModal={() => setReservationModalOpen(true)}
                onOpenStaffModal={() => setStaffModalOpen(true)}
              />
            )
          )}

          {currentSurface === 'admin' && <AdminDashboard />}

          {currentSurface === 'kitchen' && <KitchenKDSView />}

          {currentSurface === 'driver' && <DriverPortalView />}
        </main>

        {/* Luxury Rawiya Footer */}
        {currentSurface === 'customer' && !isViewingTracker && (
          <RawiyaFooter />
        )}
      </div>

      {/* Global Customer Modals */}
      <DishDetailModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
      />

      <CartDrawer
        onProceedCheckout={() => setCheckoutModalOpen(true)}
      />

      <WishlistSidebar />

      <CheckoutModal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        onOrderSuccess={handleOrderSuccess}
      />

      <TableReservationModal
        isOpen={reservationModalOpen}
        onClose={() => setReservationModalOpen(false)}
      />

      <OurStaffModal
        isOpen={staffModalOpen}
        onClose={() => setStaffModalOpen(false)}
      />

      <CustomerAccountModal
        isOpen={customerAccountModalOpen}
        onClose={() => setCustomerAccountModalOpen(false)}
        onOpenLiveTracker={(order) => {
          setActiveOrder(order);
          setIsViewingTracker(true);
        }}
      />

      <CustomerAuthModal
        isOpen={customerAuthModalOpen}
        onClose={() => setCustomerAuthModalOpen(false)}
      />

      <AdminAuthModal
        isOpen={adminAuthModalOpen}
        onClose={() => setAdminAuthModalOpen(false)}
      />
    </div>
  );
}
