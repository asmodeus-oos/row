'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Locale, 
  MenuItem, 
  CartItem, 
  Order, 
  OrderStatus, 
  Branch, 
  TableReservation, 
  SelectedModifier, 
  PaymentMethod,
  InventoryItem,
  StockLog,
  AdminUser,
  CustomerUser,
  CustomerAddress,
  SavedPaymentMethod,
  LoyaltyRewardItem,
  LoyaltyTransaction
} from '@/types/rawiya';
import { RAWIYA_MENU_ITEMS, RAWIYA_BRANCHES } from '@/data/rawiyaMenu';
import { INITIAL_INVENTORY_ITEMS, INITIAL_STOCK_LOGS } from '@/data/rawiyaInventory';
import { 
  DEFAULT_CUSTOMER_ADDRESSES, 
  DEFAULT_PAYMENT_METHODS, 
  DEFAULT_LOYALTY_HISTORY
} from '@/data/rawiyaCustomerMock';
import { supabase } from '@/lib/supabase';

interface RawiyaContextType {
  // SSR Hydration Mount Status
  isMounted: boolean;

  // Locale & Direction
  locale: Locale;
  setLocale: (l: Locale) => void;
  dir: 'rtl' | 'ltr';
  t: (key: string) => string;

  // Dark / Light Theme
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
  toggleTheme: () => void;

  // Active Viewport / Surface
  currentSurface: 'customer' | 'admin' | 'kitchen' | 'driver';
  setCurrentSurface: (s: 'customer' | 'admin' | 'kitchen' | 'driver') => void;

  // Customer Authentication & Account
  currentCustomer: CustomerUser | null;
  customerSignup: (data: { name: string; email: string; phone: string; address?: string; password?: string }) => Promise<{ success: boolean; error?: string }>;
  customerLogin: (emailOrPhone: string, password?: string) => Promise<{ success: boolean; error?: string; mustSignUp?: boolean }>;
  customerLogout: () => void;
  customerAuthModalOpen: boolean;
  setCustomerAuthModalOpen: (o: boolean) => void;
  oauthNotice: { name?: string; email?: string; error?: string } | null;
  clearOAuthNotice: () => void;

  // Customer Account Hub (Profile, Addresses, Payments, Rewards, Deliveries)
  customerAccountModalOpen: boolean;
  setCustomerAccountModalOpen: (o: boolean) => void;
  customerAccountActiveTab: 'profile' | 'addresses' | 'payments' | 'rewards' | 'deliveries';
  setCustomerAccountActiveTab: (tab: 'profile' | 'addresses' | 'payments' | 'rewards' | 'deliveries') => void;
  openCustomerAccountTab: (tab: 'profile' | 'addresses' | 'payments' | 'rewards' | 'deliveries') => void;
  updateCustomerProfile: (updates: Partial<CustomerUser>) => void;
  addCustomerAddress: (address: Omit<CustomerAddress, 'id'>) => void;
  updateCustomerAddress: (id: string, updates: Partial<CustomerAddress>) => void;
  deleteCustomerAddress: (id: string) => void;
  setDefaultCustomerAddress: (id: string) => void;
  addSavedPaymentMethod: (method: Omit<SavedPaymentMethod, 'id'>) => void;
  deleteSavedPaymentMethod: (id: string) => void;
  setDefaultPaymentMethod: (id: string) => void;
  redeemLoyaltyReward: (reward: LoyaltyRewardItem) => boolean;
  reorderPastOrder: (orderId: string) => void;

  // Authenticated Admin / Chef User
  currentUser: AdminUser | null;
  adminUser: AdminUser | null;
  loginAsAdmin: (role?: AdminUser['role']) => void;
  adminSignup: (data: { name: string; email: string; role: AdminUser['role']; branchId: string }) => AdminUser;
  adminLogin: (email: string, password?: string, role?: AdminUser['role']) => boolean;
  adminLogout: () => void;
  adminAuthModalOpen: boolean;
  setAdminAuthModalOpen: (o: boolean) => void;
  logout: () => void;

  // Branch & Service Selection
  activeBranch: Branch;
  setActiveBranch: (b: Branch) => void;
  orderType: 'delivery' | 'pickup';
  setOrderType: (t: 'delivery' | 'pickup') => void;

  // Products Management (Full Menu CRUD)
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => MenuItem;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  toggle86Availability: (dishId: string) => void;

  // Inventory Management System
  inventoryItems: InventoryItem[];
  stockLogs: StockLog[];
  adjustStock: (itemId: string, delta: number, reason: string) => void;
  addInventoryItem: (item: Omit<InventoryItem, 'id'>) => InventoryItem;
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void;
  deleteInventoryItem: (id: string) => void;

  // Cart & ETA 14% VAT
  cart: CartItem[];
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (o: boolean) => void;
  addToCart: (item: MenuItem, quantity?: number, modifiers?: SelectedModifier[], instructions?: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartVat: number;
  deliveryFee: number;
  cartTotal: number;

  // Orders & Live Operations Kanban
  orders: Order[];
  activeOrder: Order | null;
  setActiveOrder: (o: Order | null) => void;
  placeOrder: (paymentMethod: PaymentMethod, customerInfo: { name: string; phone: string; address?: string }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Detail Modal & Reservations
  selectedDish: MenuItem | null;
  setSelectedDish: (dish: MenuItem | null) => void;
  reservations: TableReservation[];
  createReservation: (res: Omit<TableReservation, 'id' | 'status'>) => TableReservation;

  // Search Query & Category Filter
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;

  // Heirloom Wishlist
  wishlist: MenuItem[];
  wishlistDrawerOpen: boolean;
  setWishlistDrawerOpen: (o: boolean) => void;
  toggleWishlist: (item: MenuItem) => void;
  isInWishlist: (dishId: string) => boolean;
  removeFromWishlist: (dishId: string) => void;
  clearWishlist: () => void;
  moveAllWishlistToCart: () => void;

  // Chef's Dish of the Day (Exclusive Pairing)
  dishOfTheDayId: string;
  setDishOfTheDayId: (id: string) => void;
}

const RawiyaContext = createContext<RawiyaContextType | undefined>(undefined);

const DICTIONARY: Record<string, { ar: string; en: string }> = {
  'nav.brand': { ar: 'الراوية', en: 'Rawiya' },
  'nav.tagline': { ar: 'المطبخ المصري التراثي الفاخر', en: 'Authentic Egyptian Culinary Gastronomy' },
  'nav.delivery': { ar: 'توصيل', en: 'Delivery' },
  'nav.pickup': { ar: 'استلام', en: 'Pickup' },
  'nav.search': { ar: 'ابحث عن أطباق ومنتجات...', en: 'Search dishes & products...' },
  'currency': { ar: 'ج.م', en: 'EGP' },
  'vat.label': { ar: 'ضريبة 14٪ (مصلحة الضرائب المصرية)', en: '14% VAT (Egyptian Tax Authority)' },
};

export const RawiyaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [locale, setLocale] = useState<Locale>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [currentSurface, setCurrentSurface] = useState<'customer' | 'admin' | 'kitchen' | 'driver'>('customer');

  // Admin User Authentication (Default null to match SSR initial render)
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [adminAuthModalOpen, setAdminAuthModalOpen] = useState(false);

  // Customer Authentication Store (Default null to match SSR initial render)
  const [currentCustomer, setCurrentCustomer] = useState<CustomerUser | null>(null);
  const [customerAuthModalOpen, setCustomerAuthModalOpen] = useState(false);
  const [oauthNotice, setOauthNotice] = useState<{ name?: string; email?: string; error?: string } | null>(null);
  const clearOAuthNotice = () => setOauthNotice(null);

  // Customer Account Hub (Profile, Addresses, Payments, Rewards, Deliveries)
  const [customerAccountModalOpen, setCustomerAccountModalOpen] = useState(false);
  const [customerAccountActiveTab, setCustomerAccountActiveTab] = useState<'profile' | 'addresses' | 'payments' | 'rewards' | 'deliveries'>('profile');

  // Restore sessions from localStorage after client hydration mount
  useEffect(() => {
    setIsMounted(true);
    try {
      const adminSaved = localStorage.getItem('rawiya_admin_user');
      if (adminSaved) {
        setCurrentUser(JSON.parse(adminSaved));
        setCurrentCustomer(null);
        return;
      }
      const custSaved = localStorage.getItem('rawiya_customer_user');
      if (custSaved) {
        const parsed = JSON.parse(custSaved);
        if (parsed.email === 'tarek.shennawy@gmail.com' || parsed.id === 'cust-101') {
          localStorage.removeItem('rawiya_customer_user');
          setCurrentCustomer(null);
        } else {
          if (!parsed.addresses || parsed.addresses.length === 0) parsed.addresses = DEFAULT_CUSTOMER_ADDRESSES;
          if (!parsed.paymentMethods || parsed.paymentMethods.length === 0) parsed.paymentMethods = DEFAULT_PAYMENT_METHODS;
          if (!parsed.loyaltyTier) parsed.loyaltyTier = 'royal_sultan';
          if (!parsed.loyaltyHistory || parsed.loyaltyHistory.length === 0) parsed.loyaltyHistory = DEFAULT_LOYALTY_HISTORY;
          if (!parsed.dietaryPreferences) parsed.dietaryPreferences = ['halal', 'gluten-free'];
          setCurrentCustomer(parsed);
          setCurrentUser(null);
        }
      }
    } catch {}
  }, []);

  // Sync Customer to LocalStorage only AFTER initial mount
  useEffect(() => {
    if (!isMounted) return;
    try {
      if (currentCustomer) {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(currentCustomer));
      } else {
        localStorage.removeItem('rawiya_customer_user');
      }
    } catch {}
  }, [currentCustomer, isMounted]);

  const [activeBranch, setActiveBranch] = useState<Branch>(RAWIYA_BRANCHES[0]);
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Products (Menu Items) Store
  const [menuItems, setMenuItems] = useState<MenuItem[]>(RAWIYA_MENU_ITEMS);

  // Inventory Store
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(INITIAL_INVENTORY_ITEMS);
  const [stockLogs, setStockLogs] = useState<StockLog[]>(INITIAL_STOCK_LOGS);

  // Cart Store
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  // Heirloom Wishlist Store (pre-populated with 2 heirloom recipes)
  const [wishlist, setWishlist] = useState<MenuItem[]>([
    RAWIYA_MENU_ITEMS[0],
    RAWIYA_MENU_ITEMS[4],
  ]);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);

  const isInWishlist = (dishId: string) => {
    return wishlist.some((d) => d.id === dishId);
  };

  const toggleWishlist = (item: MenuItem) => {
    setWishlist((prev) => {
      const exists = prev.some((d) => d.id === item.id);
      if (exists) {
        return prev.filter((d) => d.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const removeFromWishlist = (dishId: string) => {
    setWishlist((prev) => prev.filter((d) => d.id !== dishId));
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  const moveAllWishlistToCart = () => {
    wishlist.forEach((item) => {
      addToCart(item, 1, [], 'From Heirloom Wishlist');
    });
    setWishlist([]);
    setWishlistDrawerOpen(false);
    setCartDrawerOpen(true);
  };

  // Chef's Dish of the Day
  const [dishOfTheDayId, setDishOfTheDayId] = useState<string>('item-seabass');

  // Orders Store
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ord-101',
      orderNo: 'RAW-8492',
      createdAt: '12 mins ago',
      status: 'preparing',
      orderType: 'delivery',
      items: [
        {
          id: 'ci-1',
          menuItem: RAWIYA_MENU_ITEMS[0],
          quantity: 1,
          selectedModifiers: [
            {
              groupId: 'mod-spice',
              groupName: { en: 'Sauce Dressing', ar: 'إضافات التقديم الملكي' },
              optionId: 'opt-extra-garlic',
              name: { en: 'Extra Garlic-Vinegar Crisp', ar: 'دقة ثوم وخل بلدي إضافية' },
              priceDelta: 25,
            },
          ],
          itemTotal: 410,
        },
        {
          id: 'ci-2',
          menuItem: RAWIYA_MENU_ITEMS[1],
          quantity: 1,
          selectedModifiers: [],
          itemTotal: 110,
        },
      ],
      subtotal: 520,
      deliveryFee: 45,
      vatAmount: 72.80,
      tip: 30,
      discount: 0,
      total: 667.80,
      customerName: 'طارق الألفي',
      customerPhone: '+20 10 1234 5678',
      deliveryAddress: 'حي الزمالك - شارع حسن صبري - فيلا 18 - القاهرة',
      branchId: 'branch-zamalek',
      branchName: { en: 'Zamalek Nile Palace', ar: 'فرع قصر النيل - الزمالك' },
      estimatedMinutes: 20,
      driver: {
        name: 'محمد الصاوي',
        phone: '+20 12 3456 7890',
        vehicle: 'Nissan Sunny (ق هـ ر 8492)',
        rating: 4.96,
      },
      paymentMethod: 'meeza',
      zatcaInvoiceNo: 'ETA-2026-RAW-8492',
      zatcaQrPayload: 'AQ5SYXdpeWFFZ3lwdAIMNDk4MTIwNzM2AxMyMDI2LTEwLTI3VDE0OjAwOjAwWhIEMjEzLjU1BQsyNi41NQ==',
    },
    {
      id: 'ord-102',
      orderNo: 'RAW-8493',
      createdAt: '4 mins ago',
      status: 'placed',
      orderType: 'pickup',
      items: [
        {
          id: 'ci-3',
          menuItem: RAWIYA_MENU_ITEMS[2],
          quantity: 1,
          selectedModifiers: [],
          itemTotal: 420,
        },
      ],
      subtotal: 420,
      deliveryFee: 0,
      vatAmount: 58.80,
      tip: 0,
      discount: 0,
      total: 478.80,
      customerName: 'مريم الشاذلي',
      customerPhone: '+20 11 9876 5432',
      branchId: 'branch-zamalek',
      branchName: { en: 'Zamalek Nile Palace', ar: 'فرع قصر النيل - الزمالك' },
      estimatedMinutes: 15,
      paymentMethod: 'instapay',
      zatcaInvoiceNo: 'ETA-2026-RAW-8493',
      zatcaQrPayload: 'AQ5SYXdpeWFFZ3lwdAIMNDk4MTIwNzM2AxMyMDI2LTEwLTI3VDE0OjE1OjAwWhIEMTU1LjI1BQsMjAuMjU=',
    },
  ]);

  const [activeOrder, setActiveOrder] = useState<Order | null>(orders[0]);

  // Reservations Store
  const [reservations, setReservations] = useState<TableReservation[]>([
    {
      id: 'RAW-RES-401',
      branchId: 'branch-zamalek',
      customerName: 'د. شريف فهمي',
      customerPhone: '+20 10 8888 7777',
      guestsCount: 4,
      date: '2026-10-28',
      timeSlot: '8:30 PM',
      seatingArea: 'garden_terrace',
      status: 'confirmed',
      specialRequests: 'عشاء عمل وتذوق أطباق المحروسة مع إطلالة على النيل مباشرة',
    },
  ]);

  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  // Synchronize document direction & language
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = locale;
  }, [dir, locale]);

  // Synchronize Theme
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('rawiya-theme') as 'light' | 'dark' | null;
      if (savedTheme) {
        setTheme(savedTheme);
      } else {
        setTheme('light');
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('rawiya-theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // -------------------------------------------------------------
  // LIVE SUPABASE SYNCHRONIZATION & REALTIME CHANNEL
  // -------------------------------------------------------------
  useEffect(() => {
    let isSubscribed = true;

    // 1. Fetch Live Menu Items from Supabase
    supabase
      .from('rawiya_menu_items')
      .select('*')
      .then(({ data, error }) => {
        if (!isSubscribed || error || !data || data.length === 0) return;
        const mappedMenu: MenuItem[] = data.map((item: any) => ({
          id: item.id,
          slug: item.slug,
          name: item.name,
          description: item.description,
          story: item.story,
          chefNote: item.chef_notes || item.name,
          chefNotes: item.chef_notes || item.name,
          pairingRecommendation: item.pairing_recommendation || item.name,
          origin: item.origin || { ar: 'مصر', en: 'Egypt' },
          heritageEra: item.heritage_era || 'Royal Egyptian',
          price: Number(item.price),
          category: item.category,
          image: item.image,
          calories: item.calories || 0,
          nutrition: item.nutrition || { calories: item.calories || 0, protein: 20, carbs: 30, fats: 10 },
          prepTimeMinutes: item.prep_time_minutes || 20,
          dietary: item.dietary || ['halal'],
          allergens: item.allergens || [],
          station: item.station || 'grill',
          isAvailable: item.is_available ?? true,
          isChefPick: item.is_chef_pick || false,
          isChefChoice: item.is_chef_pick || false,
          rating: Number(item.rating) || 4.9,
          reviewCount: item.review_count || 100,
          modifiers: item.modifiers || [],
          modifierGroups: item.modifiers || [],
        }));
        setMenuItems(mappedMenu);
      });

    // 2. Fetch Live Orders from Supabase
    supabase
      .from('rawiya_orders')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50)
      .then(({ data, error }) => {
        if (!isSubscribed || error || !data || data.length === 0) return;
        const mappedOrders: Order[] = data.map((o: any) => ({
          id: o.id,
          orderNo: o.order_no,
          createdAt: new Date(o.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: o.status,
          orderType: o.order_type,
          items: o.items || [],
          subtotal: Number(o.subtotal),
          deliveryFee: Number(o.delivery_fee),
          vatAmount: Number(o.vat_amount),
          tip: Number(o.tip),
          discount: Number(o.discount),
          total: Number(o.total),
          customerName: o.customer_name,
          customerPhone: o.customer_phone,
          deliveryAddress: o.delivery_address,
          branchId: o.branch_id,
          branchName: o.branch_name,
          estimatedMinutes: o.estimated_minutes,
          driver: o.driver,
          paymentMethod: o.payment_method,
          zatcaInvoiceNo: o.zatca_invoice_no,
          zatcaQrPayload: o.zatca_qr_payload,
          pickupCode: o.pickup_code,
        }));
        setOrders(mappedOrders);
        if (mappedOrders.length > 0) {
          setActiveOrder(mappedOrders[0]);
        }
      });

    // 3. Fetch Live Reservations from Supabase
    supabase
      .from('rawiya_reservations')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50)
      .then(({ data, error }) => {
        if (!isSubscribed || error || !data || data.length === 0) return;
        const mappedRes: TableReservation[] = data.map((r: any) => ({
          id: r.id,
          branchId: r.branch_id,
          customerName: r.customer_name,
          customerPhone: r.customer_phone,
          guestsCount: r.guests_count,
          date: r.date,
          timeSlot: r.time_slot,
          seatingArea: r.seating_area,
          status: r.status,
          specialRequests: r.special_requests,
        }));
        setReservations(mappedRes);
      });

    // 4. Realtime Subscription on rawiya_orders
    const ordersChannel = supabase
      .channel('rawiya_orders_live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rawiya_orders' }, (payload) => {
        if (!isSubscribed) return;
        if (payload.eventType === 'INSERT') {
          const o = payload.new as any;
          const newOrd: Order = {
            id: o.id,
            orderNo: o.order_no,
            createdAt: 'Just now',
            status: o.status,
            orderType: o.order_type,
            items: o.items || [],
            subtotal: Number(o.subtotal),
            deliveryFee: Number(o.delivery_fee),
            vatAmount: Number(o.vat_amount),
            tip: Number(o.tip),
            discount: Number(o.discount),
            total: Number(o.total),
            customerName: o.customer_name,
            customerPhone: o.customer_phone,
            deliveryAddress: o.delivery_address,
            branchId: o.branch_id,
            branchName: o.branch_name,
            estimatedMinutes: o.estimated_minutes,
            driver: o.driver,
            paymentMethod: o.payment_method,
            zatcaInvoiceNo: o.zatca_invoice_no,
            zatcaQrPayload: o.zatca_qr_payload,
            pickupCode: o.pickup_code,
          };
          setOrders((prev) => [newOrd, ...prev.filter((x) => x.id !== newOrd.id)]);
        } else if (payload.eventType === 'UPDATE') {
          const o = payload.new as any;
          setOrders((prev) => prev.map((x) => (x.id === o.id ? { ...x, status: o.status } : x)));
          setActiveOrder((prev) => (prev && prev.id === o.id ? { ...prev, status: o.status } : prev));
        }
      })
      .subscribe();

    // 5. Auth State Change Listener (Enforce explicit signup for 3rd-party OAuth)
    const { data: { subscription: authSubscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!isSubscribed) return;
      if (event === 'SIGNED_IN' && session?.user) {
        // Verify customer registration in rawiya_customers
        const { data: customerRecord } = await supabase
          .from('rawiya_customers')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle();

        if (!customerRecord) {
          // User authenticated with 3rd-party (Google, GitHub, Apple) but NEVER completed sign up!
          // Reject login, terminate session immediately
          await supabase.auth.signOut();
          try {
            localStorage.removeItem('rawiya_customer_user');
          } catch {}
          setCurrentCustomer(null);
          setCustomerAuthModalOpen(true);
          setOauthNotice({
            name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || '',
            email: session.user.email || '',
            error: locale === 'ar'
              ? 'الحساب غير مسجل في مطعم الراوية. يجب إنشاء حساب أولاً برقم هاتفك المصري لتسجيل الدخول!'
              : 'Account not registered with Rawiya. You must sign up first with your Egyptian phone number!'
          });
          return;
        }

        // User is properly registered in rawiya_customers
        const customer: CustomerUser = {
          id: customerRecord.id,
          name: customerRecord.name,
          email: customerRecord.email || session.user.email || '',
          phone: customerRecord.phone || '',
          role: 'customer',
          avatar: session.user.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120',
          savedLoyaltyPoints: customerRecord.loyalty_points ?? 100,
          loyaltyTier: customerRecord.loyalty_tier || 'bronze',
          dietaryPreferences: ['halal'],
          createdAt: customerRecord.created_at?.split('T')[0] || new Date().toISOString().split('T')[0],
          addresses: customerRecord.address ? [
            {
              id: 'addr-1',
              label: locale === 'ar' ? 'العنوان الرئيسي' : 'Registered Address',
              address: customerRecord.address,
              governorate: 'cairo',
              district: locale === 'ar' ? 'القاهرة' : 'Cairo',
              isDefault: true,
            }
          ] : [],
          paymentMethods: [],
          loyaltyHistory: [],
        };
        setCurrentUser(null);
        try {
          localStorage.removeItem('rawiya_admin_user');
          localStorage.setItem('rawiya_customer_user', JSON.stringify(customer));
        } catch {}
        setCurrentCustomer(customer);
        setCurrentSurface('customer');
      }
    });

    return () => {
      isSubscribed = false;
      supabase.removeChannel(ordersChannel);
      authSubscription?.unsubscribe();
    };
  }, [locale]);

  // Real Customer Authentication (Supabase Auth & Session Store)
  const customerSignup = async (data: { name: string; email: string; phone: string; address?: string; password?: string }): Promise<{ success: boolean; error?: string }> => {
    let authUserId: string | null = null;
    if (data.password) {
      try {
        const { data: authData, error: authErr } = await supabase.auth.signUp({
          email: data.email,
          password: data.password,
          options: {
            data: {
              name: data.name,
              phone: data.phone,
              address: data.address || '',
            }
          }
        });
        if (authErr) {
          return { success: false, error: authErr.message };
        }
        if (authData?.user) {
          authUserId = authData.user.id;
        }
      } catch (err: any) {
        return { success: false, error: err.message };
      }
    }

    const assignedId = authUserId || `cust-${Date.now()}`;

    // Record customer in Supabase database
    try {
      await supabase.from('rawiya_customers').upsert({
        id: assignedId,
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address || null,
        loyalty_points: 100,
        loyalty_tier: 'bronze',
        updated_at: new Date().toISOString(),
      });
    } catch {}

    const newCustomer: CustomerUser = {
      id: assignedId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: 'customer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120',
      savedLoyaltyPoints: 100,
      loyaltyTier: 'bronze',
      dietaryPreferences: ['halal'],
      createdAt: new Date().toISOString().split('T')[0],
      addresses: data.address
        ? [
            {
              id: `addr-${Date.now()}`,
              label: 'العنوان الرئيسي (Home)',
              address: data.address,
              governorate: 'cairo',
              district: 'القاهرة (Cairo)',
              isDefault: true,
            },
          ]
        : [],
      paymentMethods: [],
      loyaltyHistory: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          title: { ar: 'مكافأة تسجيل حساب ضيف جديد في الراوية', en: 'New Member Welcome Bonus' },
          points: 100,
        },
      ],
    };

    // Strict Mutual Exclusivity: Clear any admin session
    setCurrentUser(null);
    try {
      localStorage.removeItem('rawiya_admin_user');
      localStorage.setItem('rawiya_customer_user', JSON.stringify(newCustomer));
    } catch {}
    setCurrentCustomer(newCustomer);
    setCurrentSurface('customer');
    return { success: true };
  };

  const customerLogin = async (emailOrPhone: string, password?: string): Promise<{ success: boolean; error?: string; mustSignUp?: boolean }> => {
    const isAr = locale === 'ar';
    if (!emailOrPhone.trim()) {
      return { success: false, error: isAr ? 'يرجى إدخال البريد الإلكتروني أو الهاتف' : 'Email or phone required' };
    }
    if (!password) {
      return { success: false, error: isAr ? 'يرجى إدخال كلمة المرور' : 'Password is required' };
    }

    let lookupEmail = emailOrPhone.trim();

    // If input is a phone number, lookup registered email in rawiya_customers
    if (!lookupEmail.includes('@')) {
      const { data: registeredCust, error: phoneErr } = await supabase
        .from('rawiya_customers')
        .select('email')
        .eq('phone', lookupEmail)
        .maybeSingle();

      if (phoneErr || !registeredCust?.email) {
        return {
          success: false,
          error: isAr 
            ? 'رقم الهاتف غير مسجل لدينا. يجب عليك إنشاء حساب أولاً قبل تسجيل الدخول!' 
            : 'Phone number not found. You must sign up first before signing in!',
          mustSignUp: true,
        };
      }
      lookupEmail = registeredCust.email;
    }

    try {
      const { data: authData, error: authErr } = await supabase.auth.signInWithPassword({
        email: lookupEmail,
        password,
      });

      if (authErr) {
        const errMsg = authErr.message.toLowerCase();
        const isNotFound = 
          errMsg.includes('invalid login credentials') ||
          errMsg.includes('not found') ||
          errMsg.includes('user not found') ||
          errMsg.includes('invalid credentials');

        if (isNotFound) {
          return {
            success: false,
            error: isAr 
              ? 'الحساب غير مسجل لدينا. يجب عليك إنشاء حساب أولاً قبل تسجيل الدخول!' 
              : 'Account not found. You must sign up first before signing in!',
            mustSignUp: true,
          };
        }
        return { success: false, error: authErr.message };
      }

      if (authData?.user) {
        // Fetch registered customer record
        const { data: custRec } = await supabase
          .from('rawiya_customers')
          .select('*')
          .eq('id', authData.user.id)
          .maybeSingle();

        const meta = authData.user.user_metadata || {};
        const customer: CustomerUser = {
          id: authData.user.id,
          name: custRec?.name || meta.name || lookupEmail.split('@')[0],
          email: authData.user.email || lookupEmail,
          phone: custRec?.phone || meta.phone || '',
          role: 'customer',
          avatar: meta.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120',
          savedLoyaltyPoints: custRec?.loyalty_points ?? 100,
          loyaltyTier: custRec?.loyalty_tier || 'bronze',
          dietaryPreferences: ['halal'],
          createdAt: authData.user.created_at?.split('T')[0] || new Date().toISOString().split('T')[0],
          addresses: custRec?.address ? [
            {
              id: 'addr-1',
              label: isAr ? 'العنوان المسجل' : 'Registered Address',
              address: custRec.address,
              governorate: 'cairo',
              district: isAr ? 'القاهرة' : 'Cairo',
              isDefault: true,
            }
          ] : [],
          paymentMethods: [],
          loyaltyHistory: [],
        };
        setCurrentUser(null);
        try {
          localStorage.removeItem('rawiya_admin_user');
          localStorage.setItem('rawiya_customer_user', JSON.stringify(customer));
        } catch {}
        setCurrentCustomer(customer);
        setCurrentSurface('customer');
        return { success: true };
      }
    } catch (err: any) {
      return { success: false, error: err.message };
    }

    return {
      success: false,
      error: isAr ? 'بيانات الدخول غير صحيحة' : 'Invalid login credentials',
    };
  };

  const customerLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {}
    setCurrentCustomer(null);
    setCustomerAccountModalOpen(false);
    try {
      localStorage.removeItem('rawiya_customer_user');
    } catch {}
    setCurrentSurface('customer');
  };

  // -------------------------------------------------------------
  // CUSTOMER ACCOUNT HUB STATE & MUTATIONS
  // -------------------------------------------------------------
  const openCustomerAccountTab = (tab: 'profile' | 'addresses' | 'payments' | 'rewards' | 'deliveries') => {
    if (!currentCustomer) {
      setCustomerAuthModalOpen(true);
      return;
    }
    setCustomerAccountActiveTab(tab);
    setCustomerAccountModalOpen(true);
  };

  const updateCustomerProfile = (updates: Partial<CustomerUser>) => {
    setCurrentCustomer((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const addCustomerAddress = (address: Omit<CustomerAddress, 'id'>) => {
    const newAddr: CustomerAddress = {
      ...address,
      id: `addr-${Date.now()}`,
    };
    setCurrentCustomer((prev) => {
      if (!prev) return null;
      let addresses = [...(prev.addresses || [])];
      if (newAddr.isDefault) {
        addresses = addresses.map((a) => ({ ...a, isDefault: false }));
      }
      addresses.push(newAddr);
      const updated = { ...prev, addresses };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const updateCustomerAddress = (id: string, updates: Partial<CustomerAddress>) => {
    setCurrentCustomer((prev) => {
      if (!prev) return null;
      let addresses = (prev.addresses || []).map((a) => (a.id === id ? { ...a, ...updates } : a));
      if (updates.isDefault) {
        addresses = addresses.map((a) => ({ ...a, isDefault: a.id === id }));
      }
      const updated = { ...prev, addresses };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const deleteCustomerAddress = (id: string) => {
    setCurrentCustomer((prev) => {
      if (!prev) return null;
      const remaining = (prev.addresses || []).filter((a) => a.id !== id);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0].isDefault = true;
      }
      const updated = { ...prev, addresses: remaining };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const setDefaultCustomerAddress = (id: string) => {
    setCurrentCustomer((prev) => {
      if (!prev) return null;
      const addresses = (prev.addresses || []).map((a) => ({
        ...a,
        isDefault: a.id === id,
      }));
      const updated = { ...prev, addresses };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const addSavedPaymentMethod = (method: Omit<SavedPaymentMethod, 'id'>) => {
    const newMethod: SavedPaymentMethod = {
      ...method,
      id: `pm-${Date.now()}`,
    };
    setCurrentCustomer((prev) => {
      if (!prev) return null;
      let paymentMethods = [...(prev.paymentMethods || [])];
      if (newMethod.isDefault) {
        paymentMethods = paymentMethods.map((p) => ({ ...p, isDefault: false }));
      }
      paymentMethods.push(newMethod);
      const updated = { ...prev, paymentMethods };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const deleteSavedPaymentMethod = (id: string) => {
    setCurrentCustomer((prev) => {
      if (!prev) return null;
      const remaining = (prev.paymentMethods || []).filter((p) => p.id !== id);
      if (remaining.length > 0 && !remaining.some((p) => p.isDefault)) {
        remaining[0].isDefault = true;
      }
      const updated = { ...prev, paymentMethods: remaining };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const setDefaultPaymentMethod = (id: string) => {
    setCurrentCustomer((prev) => {
      if (!prev) return null;
      const paymentMethods = (prev.paymentMethods || []).map((p) => ({
        ...p,
        isDefault: p.id === id,
      }));
      const updated = { ...prev, paymentMethods };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const redeemLoyaltyReward = (reward: LoyaltyRewardItem): boolean => {
    if (!currentCustomer) return false;
    if (currentCustomer.savedLoyaltyPoints < reward.pointsCost) return false;

    const newTx: LoyaltyTransaction = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      title: reward.title,
      points: -reward.pointsCost,
    };

    setCurrentCustomer((prev) => {
      if (!prev) return null;
      const updated: CustomerUser = {
        ...prev,
        savedLoyaltyPoints: prev.savedLoyaltyPoints - reward.pointsCost,
        loyaltyHistory: [newTx, ...(prev.loyaltyHistory || [])],
      };
      try {
        localStorage.setItem('rawiya_customer_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });

    if (reward.freeDishId) {
      const freeItem = menuItems.find((m) => m.id === reward.freeDishId);
      if (freeItem) {
        addToCart(freeItem, 1, [], 'Redeemed with Royal Loyalty Points (Free)');
      }
    }
    return true;
  };

  const reorderPastOrder = (orderId: string) => {
    const targetOrder = orders.find((o) => o.id === orderId);
    if (!targetOrder) return;
    targetOrder.items.forEach((item) => {
      addToCart(item.menuItem, item.quantity, item.selectedModifiers, item.specialInstructions);
    });
    setCartDrawerOpen(true);
  };

  // Admin Authentication Logic (Mutual Exclusivity: Wipes Customer Session)
  const loginAsAdmin = (role: AdminUser['role'] = 'executive_chef') => {
    const admin: AdminUser = {
      id: 'user-admin-1',
      name:
        role === 'executive_chef'
          ? 'Executive Chef Mahmoud El-Masry'
          : role === 'manager'
          ? 'General Manager Mansour El-Fiqi'
          : 'Inventory Lead Bahia El-Sohagy',
      email:
        role === 'executive_chef'
          ? 'chef.mahmoud@rawiya.eg'
          : role === 'manager'
          ? 'gm.mansour@rawiya.eg'
          : 'inventory@rawiya.eg',
      role,
      avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=120',
      branchId: 'branch-zamalek',
    };
    // Strict Mutual Exclusivity: Clear any customer session
    setCurrentCustomer(null);
    try {
      localStorage.removeItem('rawiya_customer_user');
      localStorage.setItem('rawiya_admin_user', JSON.stringify(admin));
    } catch {}
    setCurrentUser(admin);
    setCurrentSurface('admin');
  };

  const adminSignup = (data: { name: string; email: string; role: AdminUser['role']; branchId: string }): AdminUser => {
    const newAdmin: AdminUser = {
      id: `admin-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=120',
      branchId: data.branchId || 'branch-zamalek',
    };
    // Strict Mutual Exclusivity: Clear any customer session
    setCurrentCustomer(null);
    try {
      localStorage.removeItem('rawiya_customer_user');
      localStorage.setItem('rawiya_admin_user', JSON.stringify(newAdmin));
    } catch {}
    setCurrentUser(newAdmin);
    setCurrentSurface('admin');
    return newAdmin;
  };

  const adminLogin = (email: string, _password?: string, role: AdminUser['role'] = 'executive_chef'): boolean => {
    loginAsAdmin(role);
    return true;
  };

  const adminLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('rawiya_admin_user');
    } catch {}
    setCurrentSurface('customer');
  };

  const logout = () => {
    adminLogout();
  };

  const t = (key: string): string => {
    return DICTIONARY[key]?.[locale] || key;
  };

  // -------------------------------------------------------------
  // PRODUCTS CRUD MANAGEMENT
  // -------------------------------------------------------------
  const addMenuItem = (item: Omit<MenuItem, 'id'>): MenuItem => {
    const newItem: MenuItem = {
      ...item,
      id: `item-${Date.now()}`,
    };
    setMenuItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateMenuItem = (id: string, updates: Partial<MenuItem>) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const toggle86Availability = (dishId: string) => {
    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === dishId ? { ...item, isAvailable: !item.isAvailable } : item
      )
    );
  };

  // -------------------------------------------------------------
  // INVENTORY MANAGEMENT & AUTO-86 ENGINE
  // -------------------------------------------------------------
  const adjustStock = (itemId: string, delta: number, reason: string) => {
    setInventoryItems((prev) =>
      prev.map((inv) => {
        if (inv.id === itemId) {
          const newStock = Math.max(0, inv.currentStock + delta);

          // Auto-86 Link: If stock drops to 0, automatically 86 associated dishes!
          if (newStock === 0 && inv.associatedDishIds.length > 0) {
            setMenuItems((mPrev) =>
              mPrev.map((m) =>
                inv.associatedDishIds.includes(m.id) ? { ...m, isAvailable: false } : m
              )
            );
          }

          return { ...inv, currentStock: newStock };
        }
        return inv;
      })
    );

    // Record Stock Log
    const targetItem = inventoryItems.find((i) => i.id === itemId);
    if (targetItem) {
      const newLog: StockLog = {
        id: `log-${Date.now()}`,
        inventoryItemId: itemId,
        itemName: targetItem.name.en,
        delta,
        reason,
        timestamp: new Date().toLocaleTimeString(),
        author: currentUser?.name || 'Authorized Staff',
      };
      setStockLogs((prev) => [newLog, ...prev]);
    }
  };

  const addInventoryItem = (item: Omit<InventoryItem, 'id'>): InventoryItem => {
    const newItem: InventoryItem = {
      ...item,
      id: `inv-${Date.now()}`,
    };
    setInventoryItems((prev) => [newItem, ...prev]);
    return newItem;
  };

  const updateInventoryItem = (id: string, updates: Partial<InventoryItem>) => {
    setInventoryItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...updates } : i))
    );
  };

  const deleteInventoryItem = (id: string) => {
    setInventoryItems((prev) => prev.filter((i) => i.id !== id));
  };

  // -------------------------------------------------------------
  // CART & ETA 14% VAT ENGINE
  // -------------------------------------------------------------
  const addToCart = (
    item: MenuItem,
    quantity = 1,
    modifiers: SelectedModifier[] = [],
    instructions?: string
  ) => {
    const modTotal = modifiers.reduce((acc, m) => acc + m.priceDelta, 0);
    const itemTotal = (item.price + modTotal) * quantity;
    const newItem: CartItem = {
      id: `${item.id}-${Date.now()}`,
      menuItem: item,
      quantity,
      selectedModifiers: modifiers,
      itemTotal,
      specialInstructions: instructions,
    };
    setCart((prev) => [...prev, newItem]);
    setCartDrawerOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            const nextQty = item.quantity + delta;
            if (nextQty <= 0) return null;
            const singlePrice = item.itemTotal / item.quantity;
            return {
              ...item,
              quantity: nextQty,
              itemTotal: singlePrice * nextQty,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartSubtotal = cart.reduce((acc, i) => acc + i.itemTotal, 0);
  const cartVat = cartSubtotal * 0.14; // 14% Egyptian ETA VAT
  const deliveryFee = orderType === 'delivery' ? 45 : 0;
  const cartTotal = cartSubtotal + cartVat + deliveryFee;

  // -------------------------------------------------------------
  // ORDERS ENGINE
  // -------------------------------------------------------------
  const placeOrder = (
    paymentMethod: PaymentMethod,
    customerInfo: { name: string; phone: string; address?: string }
  ): Order => {
    const rawNo = Math.floor(1000 + Math.random() * 9000);
    const orderNo = `RAW-${rawNo}`;
    const zatcaNo = `ETA-2026-RAW-${rawNo}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNo,
      createdAt: 'Just now',
      status: 'placed',
      orderType,
      items: [...cart],
      subtotal: cartSubtotal,
      deliveryFee,
      vatAmount: cartVat,
      tip: 0,
      discount: 0,
      total: cartTotal,
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
      deliveryAddress: customerInfo.address,
      branchId: activeBranch.id,
      branchName: activeBranch.name,
      estimatedMinutes: orderType === 'delivery' ? 25 : 15,
      driver: {
        name: 'محمد الصاوي',
        phone: '+20 12 3456 7890',
        vehicle: 'Nissan Sunny (ق هـ ر 8492)',
        rating: 4.96,
      },
      paymentMethod,
      zatcaInvoiceNo: zatcaNo,
      zatcaQrPayload: 'AQ5SYXdpeWFFZ3lwdAIMNDk4MTIwNzM2AxMyMDI2LTEwLTI3VDE0OjAwOjAwWhIEMjEzLjU1BQsyNi41NQ==',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    setCart([]);

    // Live Supabase Sync (orders)
    supabase.from('rawiya_orders').insert({
      id: newOrder.id,
      order_no: newOrder.orderNo,
      status: newOrder.status,
      order_type: newOrder.orderType,
      items: newOrder.items,
      subtotal: newOrder.subtotal,
      delivery_fee: newOrder.deliveryFee,
      vat_amount: newOrder.vatAmount,
      tip: newOrder.tip,
      discount: newOrder.discount,
      total: newOrder.total,
      customer_name: newOrder.customerName,
      customer_phone: newOrder.customerPhone,
      delivery_address: newOrder.deliveryAddress,
      branch_id: newOrder.branchId,
      branch_name: newOrder.branchName,
      estimated_minutes: newOrder.estimatedMinutes,
      driver: newOrder.driver,
      payment_method: newOrder.paymentMethod,
      zatca_invoice_no: newOrder.zatcaInvoiceNo,
      zatca_qr_payload: newOrder.zatcaQrPayload,
      pickup_code: newOrder.pickupCode,
    }).then(({ error }) => {
      if (error) console.warn('Supabase order insert notice:', error.message);
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    if (activeOrder && activeOrder.id === orderId) {
      setActiveOrder((prev) => (prev ? { ...prev, status } : null));
    }

    // Live Supabase Sync (status update)
    supabase.from('rawiya_orders').update({ status }).eq('id', orderId).then(({ error }) => {
      if (error) console.warn('Supabase status update notice:', error.message);
    });
  };

  // -------------------------------------------------------------
  // TABLE RESERVATIONS
  // -------------------------------------------------------------
  const createReservation = (res: Omit<TableReservation, 'id' | 'status'>): TableReservation => {
    const newRes: TableReservation = {
      ...res,
      id: `RAW-RES-${Math.floor(100 + Math.random() * 900)}`,
      status: 'confirmed',
    };
    setReservations((prev) => [newRes, ...prev]);

    // Live Supabase Sync (reservations)
    supabase.from('rawiya_reservations').insert({
      id: newRes.id,
      branch_id: newRes.branchId,
      customer_name: newRes.customerName,
      customer_phone: newRes.customerPhone,
      guests_count: newRes.guestsCount,
      date: newRes.date,
      time_slot: newRes.timeSlot,
      seating_area: newRes.seatingArea,
      status: newRes.status,
      special_requests: newRes.specialRequests,
    }).then(({ error }) => {
      if (error) console.warn('Supabase reservation insert notice:', error.message);
    });

    return newRes;
  };

  return (
    <RawiyaContext.Provider
      value={{
        isMounted,
        locale,
        setLocale,
        dir,
        t,
        theme,
        setTheme,
        toggleTheme,
        currentSurface,
        setCurrentSurface,
        currentUser,
        adminUser: currentUser,
        loginAsAdmin,
        adminSignup,
        adminLogin,
        adminLogout,
        adminAuthModalOpen,
        setAdminAuthModalOpen,
        logout,
        currentCustomer,
        customerSignup,
        customerLogin,
        customerLogout,
        customerAuthModalOpen,
        setCustomerAuthModalOpen,
        oauthNotice,
        clearOAuthNotice,
        customerAccountModalOpen,
        setCustomerAccountModalOpen,
        customerAccountActiveTab,
        setCustomerAccountActiveTab,
        openCustomerAccountTab,
        updateCustomerProfile,
        addCustomerAddress,
        updateCustomerAddress,
        deleteCustomerAddress,
        setDefaultCustomerAddress,
        addSavedPaymentMethod,
        deleteSavedPaymentMethod,
        setDefaultPaymentMethod,
        redeemLoyaltyReward,
        reorderPastOrder,
        activeBranch,
        setActiveBranch,
        orderType,
        setOrderType,
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        toggle86Availability,
        inventoryItems,
        stockLogs,
        adjustStock,
        addInventoryItem,
        updateInventoryItem,
        deleteInventoryItem,
        cart,
        cartDrawerOpen,
        setCartDrawerOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        cartVat,
        deliveryFee,
        cartTotal,
        orders,
        activeOrder,
        setActiveOrder,
        placeOrder,
        updateOrderStatus,
        selectedDish,
        setSelectedDish,
        reservations,
        createReservation,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        wishlist,
        wishlistDrawerOpen,
        setWishlistDrawerOpen,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        clearWishlist,
        moveAllWishlistToCart,
        dishOfTheDayId,
        setDishOfTheDayId,
      }}
    >
      {children}
    </RawiyaContext.Provider>
  );
};

export const useRawiya = () => {
  const context = useContext(RawiyaContext);
  if (!context) throw new Error('useRawiya must be used within RawiyaProvider');
  return context;
};
