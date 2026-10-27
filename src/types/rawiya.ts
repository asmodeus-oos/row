export type Locale = 'ar' | 'en';

export interface BilingualText {
  ar: string;
  en: string;
}

export type DietaryTag = 'halal' | 'vegetarian' | 'vegan' | 'spicy' | 'gluten-free' | 'dairy-free';

export interface ModifierOption {
  id: string;
  name: BilingualText;
  priceDelta: number;
}

export interface ModifierGroup {
  id: string;
  name: BilingualText;
  required: boolean;
  maxSelect: number;
  options: ModifierOption[];
}

export interface MenuItem {
  id: string;
  slug: string;
  name: BilingualText;
  description: BilingualText;
  story: BilingualText; // The Rawiya differentiator: Culinary heritage story
  chefNote: BilingualText;
  chefNotes: BilingualText;
  pairingRecommendation: BilingualText;
  origin: BilingualText;
  heritageEra: BilingualText | string;
  price: number; // in EGP
  category: string;
  image: string;
  calories: number;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  prepTimeMinutes: number;
  dietary: DietaryTag[];
  allergens: string[];
  station: 'grill' | 'mezze' | 'pastry' | 'infusions';
  isAvailable: boolean; // drives auto-86 & live stock
  isChefPick?: boolean;
  isChefChoice?: boolean;
  isGlutenFree?: boolean;
  isSpicy?: boolean;
  rating: number;
  reviewCount: number;
  modifiers?: ModifierGroup[];
  modifierGroups?: ModifierGroup[];
}

export interface SelectedModifier {
  groupId: string;
  groupName: BilingualText;
  optionId: string;
  name: BilingualText;
  priceDelta: number;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  selectedModifiers: SelectedModifier[];
  itemTotal: number;
  specialInstructions?: string;
}

export type OrderStatus = 
  | 'placed' 
  | 'confirmed' 
  | 'preparing' 
  | 'ready' 
  | 'dispatched' 
  | 'delivered' 
  | 'cancelled';

export type PaymentMethod = 
  | 'meeza'
  | 'instapay'
  | 'fawry'
  | 'card'
  | 'apple_pay'
  | 'mada' 
  | 'stc_pay' 
  | 'tabby' 
  | 'tamara' 
  | 'cod'
  | 'cash'
  | 'cash_on_delivery';

export interface Order {
  id: string;
  orderNo: string;
  createdAt: string;
  status: OrderStatus;
  orderType: 'delivery' | 'pickup';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  vatAmount: number; // 14% Egyptian ETA VAT
  tip: number;
  discount: number;
  total: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress?: string;
  branchId: string;
  branchName: BilingualText;
  estimatedMinutes: number;
  driver?: {
    name: string;
    phone: string;
    vehicle: string;
    rating: number;
  };
  paymentMethod: PaymentMethod;
  zatcaInvoiceNo: string;
  zatcaQrPayload: string;
  pickupCode?: string;
}

export interface TableReservation {
  id: string;
  branchId: string;
  customerName: string;
  customerPhone: string;
  guestsCount: number;
  date: string;
  timeSlot: string;
  seatingArea: 'indoor' | 'outdoor' | 'terrace' | 'private_booth' | 'dining_hall' | 'garden_terrace' | 'royal_majlis';
  status: 'confirmed' | 'seated' | 'completed' | 'cancelled';
  specialRequests?: string;
}

export interface Branch {
  id: string;
  name: BilingualText;
  shortName?: BilingualText;
  city: BilingualText;
  district: BilingualText;
  address: BilingualText;
  phone: string;
  isOpen: boolean;
  openingHours: string;
  features: {
    delivery: boolean;
    pickup: boolean;
    reservations: boolean;
    catering: boolean;
  };
}

export interface InventoryItem {
  id: string;
  name: BilingualText;
  sku: string;
  category: 'proteins' | 'spices' | 'grains' | 'produce' | 'dairy' | 'oils';
  currentStock: number;
  unit: 'kg' | 'grams' | 'liters' | 'bags' | 'units';
  reorderThreshold: number;
  costPerUnit: number; // in EGP
  supplier: string;
  associatedDishIds: string[]; // Auto-86 trigger
  lastRestocked: string;
}

export interface StockLog {
  id: string;
  inventoryItemId: string;
  itemName: string;
  delta: number;
  reason: string;
  timestamp: string;
  author: string;
}

export interface CustomerAddress {
  id: string;
  label: string;
  address: string;
  governorate?: 'cairo' | 'giza' | 'alexandria' | string;
  district?: string;
  streetName?: string;
  buildingNo?: string;
  floorNo?: string;
  apartmentNo?: string;
  landmark?: string;
  deliveryNotes?: string;
  isDefault: boolean;
}

export type SavedPaymentType = 'meeza' | 'card' | 'instapay' | 'wallet' | 'cash';

export interface SavedPaymentMethod {
  id: string;
  type: SavedPaymentType;
  label: string;
  last4?: string;
  expiryMonth?: string;
  expiryYear?: string;
  cardholderName?: string;
  instapayHandle?: string;
  walletPhone?: string;
  brand: 'meeza' | 'visa' | 'mastercard' | 'instapay' | 'vodafone_cash' | 'cash';
  isDefault: boolean;
}

export type LoyaltyTier = 'bronze' | 'silver' | 'gold' | 'royal_sultan';

export interface LoyaltyRewardItem {
  id: string;
  title: BilingualText;
  description: BilingualText;
  pointsCost: number;
  discountType: 'percentage' | 'fixed_egp' | 'free_item' | 'free_delivery';
  discountValue: number;
  freeDishId?: string;
  expiresInDays: number;
}

export interface LoyaltyTransaction {
  id: string;
  date: string;
  title: BilingualText;
  points: number;
  orderNo?: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: 'customer';
  addresses: CustomerAddress[];
  paymentMethods?: SavedPaymentMethod[];
  savedLoyaltyPoints: number;
  loyaltyTier?: LoyaltyTier;
  loyaltyHistory?: LoyaltyTransaction[];
  dietaryPreferences?: string[];
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'executive_chef' | 'manager' | 'inventory_controller';
  avatar: string;
  branchId: string;
}
