'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { InventoryItem } from '@/types/rawiya';
import { 
  Package, 
  AlertTriangle, 
  CheckCircle2, 
  Plus, 
  Minus, 
  History, 
  TrendingDown, 
  TrendingUp, 
  Truck, 
  X, 
  Sparkles,
  Link as LinkIcon,
  Trash2
} from 'lucide-react';

export const InventoryManagement: React.FC = () => {
  const { 
    inventoryItems, 
    stockLogs, 
    adjustStock, 
    addInventoryItem, 
    deleteInventoryItem, 
    menuItems, 
    locale 
  } = useRawiya();
  const isAr = locale === 'ar';

  const [selectedItemForAdjust, setSelectedItemForAdjust] = useState<InventoryItem | null>(null);
  const [adjustDelta, setAdjustDelta] = useState<number>(10);
  const [adjustReason, setAdjustReason] = useState<string>('استلام شحنة جديدة من المورد المعتمد');
  const [showLogsDrawer, setShowLogsDrawer] = useState(false);
  const [isNewIngredientOpen, setIsNewIngredientOpen] = useState(false);

  // New Ingredient Form State
  const [newIngNameAr, setNewIngNameAr] = useState('');
  const [newIngNameEn, setNewIngNameEn] = useState('');
  const [newIngSku, setNewIngSku] = useState('');
  const [newIngCategory, setNewIngCategory] = useState<InventoryItem['category']>('produce');
  const [newIngStock, setNewIngStock] = useState<number>(50);
  const [newIngUnit, setNewIngUnit] = useState<InventoryItem['unit']>('kg');
  const [newIngThreshold, setNewIngThreshold] = useState<number>(15);
  const [newIngCost, setNewIngCost] = useState<number>(45);
  const [newIngSupplier, setNewIngSupplier] = useState('');
  const [newIngDishIds, setNewIngDishIds] = useState<string[]>([]);

  // Stats
  const totalItemsCount = inventoryItems.length;
  const lowStockCount = inventoryItems.filter((i) => i.currentStock <= i.reorderThreshold && i.currentStock > 0).length;
  const depletedCount = inventoryItems.filter((i) => i.currentStock === 0).length;
  const totalInventoryValue = inventoryItems.reduce((acc, i) => acc + i.currentStock * i.costPerUnit, 0);

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemForAdjust) return;
    adjustStock(selectedItemForAdjust.id, adjustDelta, adjustReason);
    setSelectedItemForAdjust(null);
  };

  const handleAddIngredient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIngNameAr || !newIngNameEn) return;

    addInventoryItem({
      name: { ar: newIngNameAr, en: newIngNameEn },
      sku: newIngSku || `RAW-EGY-${Math.floor(100 + Math.random() * 900)}`,
      category: newIngCategory,
      currentStock: Number(newIngStock),
      unit: newIngUnit,
      reorderThreshold: Number(newIngThreshold),
      costPerUnit: Number(newIngCost),
      supplier: newIngSupplier || (isAr ? 'المورد المعتمد' : 'Certified Supplier'),
      associatedDishIds: newIngDishIds,
      lastRestocked: 'اليوم فجراً • 05:30 AM',
    });

    setIsNewIngredientOpen(false);
    // Reset form
    setNewIngNameAr('');
    setNewIngNameEn('');
    setNewIngSku('');
    setNewIngSupplier('');
    setNewIngDishIds([]);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Inventory Dashboard Bar */}
      <div className="p-6 sm:p-8 rounded-[38px] bg-[var(--card-white)] shadow-plush-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">
            <Package className="w-4 h-4" />
            <span>{isAr ? 'نظام إدارة المخزون والمكونات والربط التلقائي' : 'Raw Materials & Auto-86 Inventory System'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)]">
            {isAr ? 'مستودع المكونات الطازجة والمؤن' : 'Heritage Ingredients Inventory'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 mt-0.5">
            {isAr 
              ? 'مراقبة حية للمكونات المصرية التراثية مع الإيقاف التلقائي للأطباق (Auto-86) فور نفاد المكون.'
              : 'Real-time tracking of culinary raw materials with automated dish 86-triggers upon depletion.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsNewIngredientOpen(true)}
            className="h-14 px-6 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-xs shadow-plush-pill hover:opacity-90 active:scale-95 transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>{isAr ? 'إضافة مادة خام جديدة' : 'Add Raw Material'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowLogsDrawer(!showLogsDrawer)}
            className="h-14 px-6 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] font-bold text-xs shadow-sm hover:scale-105 transition flex items-center gap-2"
          >
            <History className="w-4 h-4 text-[var(--foreground)]" />
            <span>{isAr ? 'سجل العمليات التدقيقية' : 'Audit Logs'} ({stockLogs.length})</span>
          </button>
        </div>
      </div>

      {/* Inventory KPI Stat Cards from desifn.webp */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[30px] bg-[var(--card-white)] shadow-plush-card space-y-1">
          <span className="text-[11px] font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'إجمالي قيمة المخزون' : 'Total Inventory Value'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-[var(--foreground)]">
            {totalInventoryValue.toLocaleString()} <span className="text-xs font-normal text-[var(--foreground)]/60">{isAr ? 'ج.م' : 'EGP'}</span>
          </div>
          <span className="text-[10px] text-emerald-500 font-semibold block">
            {isAr ? '✓ تدقيق وتحديث فجر اليوم' : 'Audited dawn today'}
          </span>
        </div>

        <div className="p-6 rounded-[30px] bg-[var(--card-white)] shadow-plush-card space-y-1">
          <span className="text-[11px] font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'المكونات المراقبة' : 'Tracked Items'}
          </span>
          <div className="text-2xl sm:text-3xl font-black text-[var(--foreground)]">
            {totalItemsCount} <span className="text-xs font-normal text-[var(--foreground)]/60">{isAr ? 'مادة أولية' : 'SKUs'}</span>
          </div>
          <span className="text-[10px] text-[var(--foreground)]/50 block">
            {isAr ? 'لحوم، توابل، دهون، حبوب' : 'Proteins, spices, grains, oils'}
          </span>
        </div>

        <div className="p-6 rounded-[30px] bg-[var(--card-white)] shadow-plush-card space-y-1">
          <span className="text-[11px] font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'تنبيهات نقص المخزون' : 'Low Stock Warnings'}
          </span>
          <div className={`text-2xl sm:text-3xl font-black ${lowStockCount > 0 ? 'text-stone-900 dark:text-stone-100' : 'text-emerald-500'}`}>
            {lowStockCount} {isAr ? 'مواد' : 'items'}
          </div>
          <span className="text-[10px] text-[var(--foreground)]/70 font-semibold block">
            {isAr ? 'تحت حد إعادة الطلب' : 'Below reorder threshold'}
          </span>
        </div>

        <div className="p-6 rounded-[30px] bg-[var(--card-white)] shadow-plush-card space-y-1">
          <span className="text-[11px] font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'مواد نافدة (Auto-86)' : 'Depleted Items'}
          </span>
          <div className={`text-2xl sm:text-3xl font-black ${depletedCount > 0 ? 'text-red-500 animate-pulse' : 'text-emerald-500'}`}>
            {depletedCount} {isAr ? 'مواد' : 'items'}
          </div>
          <span className="text-[10px] text-[var(--foreground)]/50 block">
            {isAr ? 'أطباقها موقوفة تلقائياً' : 'Associated dishes 86-locked'}
          </span>
        </div>
      </div>

      {/* Raw Ingredients Bento Table */}
      <div className="space-y-3">
        {inventoryItems.map((item) => {
          const isDepleted = item.currentStock === 0;
          const isLow = item.currentStock <= item.reorderThreshold && !isDepleted;
          const stockRatio = Math.min(100, Math.round((item.currentStock / (item.reorderThreshold * 2.5)) * 100));

          // Find associated dishes
          const linkedDishes = menuItems.filter((d) => item.associatedDishIds.includes(d.id));

          return (
            <div
              key={item.id}
              className={`p-6 rounded-[32px] bg-[var(--card-white)] shadow-plush-card flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all border ${
                isDepleted 
                  ? 'border-red-500/40 bg-red-500/5' 
                  : isLow 
                  ? 'border-stone-500/40' 
                  : 'border-[var(--foreground)]/5'
              }`}
            >
              {/* Ingredient Name & SKU */}
              <div className="space-y-1 min-w-[260px]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)]">
                    {item.sku}
                  </span>
                  <span className="text-[10px] uppercase font-bold text-[var(--foreground)]/50">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-black text-base text-[var(--foreground)]">
                  {item.name[locale]}
                </h3>
                <span className="text-[11px] text-[var(--foreground)]/60 block">
                  {isAr ? 'المورد:' : 'Supplier:'} {item.supplier}
                </span>
              </div>

              {/* Stock Gauge & Threshold */}
              <div className="space-y-2 flex-1 max-w-xs">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[var(--foreground)]/70">
                    {isAr ? 'الكمية المتوفرة:' : 'In Stock:'}
                  </span>
                  <span className={`font-mono text-sm ${isDepleted ? 'text-red-500 font-black' : isLow ? 'text-stone-900 dark:text-stone-100 font-bold' : 'text-emerald-500'}`}>
                    {item.currentStock} {item.unit}
                  </span>
                </div>
                {/* Visual Tactile Pill Progress Bar */}
                <div className="w-full h-3 rounded-full bg-[var(--secondary-color)] overflow-hidden shadow-inner p-0.5">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isDepleted ? 'bg-red-500' : isLow ? 'bg-stone-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.max(4, stockRatio)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-[var(--foreground)]/50">
                  <span>{isAr ? 'حد إعادة الطلب:' : 'Reorder at:'} {item.reorderThreshold} {item.unit}</span>
                  <span>{item.costPerUnit} {isAr ? 'ج.م/' : 'EGP/'}{item.unit}</span>
                </div>
              </div>

              {/* Connected Dishes (Auto-86 Target) */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[var(--foreground)]/50 uppercase tracking-wider block flex items-center gap-1">
                  <LinkIcon className="w-3 h-3 text-[var(--foreground)]" />
                  <span>{isAr ? 'أطباق الربط التلقائي (Auto-86):' : 'Linked Dishes (Auto-86):'}</span>
                </span>
                <div className="flex flex-wrap gap-1.5 max-w-xs">
                  {linkedDishes.length > 0 ? (
                    linkedDishes.map((ld) => (
                      <span
                        key={ld.id}
                        className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                          ld.isAvailable 
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                            : 'bg-red-500/20 text-red-500 font-bold'
                        }`}
                      >
                        {ld.name[locale]} ({ld.isAvailable ? '✓' : '86'})
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-[var(--foreground)]/40 italic">
                      {isAr ? 'مكون عام للمطبخ' : 'Kitchen general stock'}
                    </span>
                  )}
                </div>
              </div>

              {/* Action: Adjust Stock & Delete */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedItemForAdjust(item);
                    setAdjustDelta(10);
                    setAdjustReason('استلام شحنة جديدة من المورد المعتمد');
                  }}
                  className="h-12 px-6 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-xs shadow-plush-pill hover:opacity-90 active:scale-95 transition flex items-center gap-2"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>{isAr ? 'تسجيل حركة مخزون' : 'Adjust Stock'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (confirm(isAr ? 'هل أنت متأكد من حذف هذا المكون من المخزون؟' : 'Delete this inventory SKU?')) {
                      deleteInventoryItem(item.id);
                    }
                  }}
                  className="w-12 h-12 rounded-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 flex items-center justify-center transition"
                  title={isAr ? 'حذف المكون' : 'Delete SKU'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stock Adjustment Modal (Floating Card 44px) */}
      {selectedItemForAdjust && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fade-in">
          <div 
            className="relative w-full max-w-lg bg-[var(--card-white)] text-[var(--foreground)] rounded-[44px] p-8 sm:p-10 shadow-plush-modal space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItemForAdjust(null)}
              className="absolute top-6 end-6 w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-bold text-[var(--foreground)]/70 uppercase tracking-wider">
                {isAr ? 'تحديث رصيد المخزون' : 'Stock Adjustment'}
              </span>
              <h3 className="text-2xl font-black text-[var(--foreground)]">
                {selectedItemForAdjust.name[locale]}
              </h3>
              <p className="text-xs text-[var(--foreground)]/60">
                {isAr ? 'الرصيد الحالي:' : 'Current on hand:'}{' '}
                <strong className="font-mono text-[var(--foreground)]">{selectedItemForAdjust.currentStock} {selectedItemForAdjust.unit}</strong>
              </p>
            </div>

            <form onSubmit={handleAdjustSubmit} className="space-y-5">
              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-2">
                  {isAr ? 'فارق الكمية (+ إضافة واردة / - استهلاك أو هدر)' : 'Stock Delta (+ Addition / - Deduction)'}
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAdjustDelta((d) => d - 5)}
                    className="w-12 h-12 rounded-full bg-[var(--secondary-color)] font-bold text-lg hover:scale-105 transition flex items-center justify-center"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    required
                    value={adjustDelta}
                    onChange={(e) => setAdjustDelta(Number(e.target.value))}
                    className="flex-1 h-14 bg-[var(--secondary-color)] rounded-full px-6 text-center text-lg font-black font-mono text-[var(--foreground)] border-0 focus:outline-none focus:ring-2 focus:ring-[var(--foreground)]"
                  />
                  <button
                    type="button"
                    onClick={() => setAdjustDelta((d) => d + 5)}
                    className="w-12 h-12 rounded-full bg-[var(--secondary-color)] font-bold text-lg hover:scale-105 transition flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
                <span className="text-[11px] text-[var(--foreground)]/50 block text-center mt-1 font-mono">
                  {isAr ? 'الرصيد بعد الحركة:' : 'Resulting stock:'}{' '}
                  <strong>{Math.max(0, selectedItemForAdjust.currentStock + adjustDelta)} {selectedItemForAdjust.unit}</strong>
                </span>
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'سبب الحركة التدقيقية' : 'Audit Reason'}
                </label>
                <select
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0 focus:ring-2 focus:ring-[var(--foreground)]"
                >
                  <option value="استلام شحنة جديدة من المورد المعتمد">
                    {isAr ? 'استلام شحنة جديدة من المورد' : 'Supplier Shipment Delivery'}
                  </option>
                  <option value="استهلاك تحضيرات المطبخ اليومية">
                    {isAr ? 'استهلاك تحضيرات المطبخ اليومية' : 'Daily Kitchen Production Prep'}
                  </option>
                  <option value="تسوية جرد فعلي في المستودع">
                    {isAr ? 'تسوية جرد فعلي في المستودع' : 'Physical Inventory Reconciliation'}
                  </option>
                  <option value="تالف وهدر جراء فحص الجودة">
                    {isAr ? 'تالف وهدر فحص الجودة' : 'Quality Spoilage / Inspection'}
                  </option>
                </select>
              </div>

              {/* Auto-86 Warning if will become 0 */}
              {selectedItemForAdjust.currentStock + adjustDelta <= 0 && selectedItemForAdjust.associatedDishIds.length > 0 && (
                <div className="p-4 rounded-[22px] bg-red-500/10 border border-red-500/20 text-xs text-red-500 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <span>
                    {isAr 
                      ? 'تنبيه Auto-86: سيتم إيقاف الأطباق المرتبطة تلقائياً من قائمة طلبات العملاء فوراً!'
                      : 'Auto-86 Alert: Linked menu dishes will be locked as SOLD OUT immediately!'}
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full h-14 rounded-full bg-stone-950 dark:bg-white text-white dark:text-stone-950 font-black text-sm shadow-plush-card hover:opacity-90 transition"
              >
                {isAr ? 'تأكيد وحفظ حركة المخزون' : 'Confirm & Log Adjustment'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Audit Logs Drawer / Section */}
      {showLogsDrawer && (
        <div className="p-8 rounded-[38px] bg-[var(--card-white)] shadow-plush-card space-y-4 animate-fade-in border border-[var(--foreground)]/5">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg text-[var(--foreground)] flex items-center gap-2">
              <History className="w-5 h-5 text-[var(--foreground)]" />
              <span>{isAr ? 'سجل العمليات التدقيقية للمخزون' : 'Inventory Audit Trail'}</span>
            </h3>
            <button
              onClick={() => setShowLogsDrawer(false)}
              className="text-xs text-[var(--foreground)]/50 hover:text-[var(--foreground)]"
            >
              {isAr ? 'إغلاق السجل ✕' : 'Close ✕'}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start">
              <thead>
                <tr className="border-b border-[var(--foreground)]/10 text-[var(--foreground)]/60">
                  <th className="py-3 px-4 text-start font-bold">{isAr ? 'الوقت' : 'Time'}</th>
                  <th className="py-3 px-4 text-start font-bold">{isAr ? 'المادة' : 'Item'}</th>
                  <th className="py-3 px-4 text-start font-bold">{isAr ? 'الحركة' : 'Delta'}</th>
                  <th className="py-3 px-4 text-start font-bold">{isAr ? 'السبب' : 'Reason'}</th>
                  <th className="py-3 px-4 text-start font-bold">{isAr ? 'المسؤول' : 'Author'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--foreground)]/5">
                {stockLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-[var(--secondary-color)]/30">
                    <td className="py-3 px-4 font-mono">{log.timestamp}</td>
                    <td className="py-3 px-4 font-bold">{log.itemName}</td>
                    <td className={`py-3 px-4 font-mono font-black ${log.delta > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                      {log.delta > 0 ? `+${log.delta}` : log.delta}
                    </td>
                    <td className="py-3 px-4 text-[var(--foreground)]/80">{log.reason}</td>
                    <td className="py-3 px-4 font-semibold">{log.author}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* Modal: Add New Raw Ingredient */}
      {isNewIngredientOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl animate-fade-in">
          <div 
            className="relative w-full max-w-xl bg-[var(--card-white)] text-[var(--foreground)] rounded-[44px] p-6 sm:p-10 shadow-plush-modal space-y-6 border border-[var(--foreground)]/5 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsNewIngredientOpen(false)}
              className="absolute top-6 end-6 w-11 h-11 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center hover:scale-105 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] flex items-center justify-center shadow-inner">
                <Package className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[var(--foreground)]">
                  {isAr ? 'إضافة مادة أولية خام إلى المستودع' : 'Add New Raw Ingredient SKU'}
                </h3>
                <p className="text-xs text-[var(--foreground)]/60">
                  {isAr ? 'اربط المادة بالأطباق لتفعيل مصفوفة الإيقاف التلقائي (Auto-86)' : 'Link material to recipes for automated Auto-86 depletion protection'}
                </p>
              </div>
            </div>

            <form onSubmit={handleAddIngredient} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'اسم المادة (بالعربية)' : 'Ingredient Name (Arabic)'}
                  </label>
                  <input
                    type="text"
                    required
                    value={newIngNameAr}
                    onChange={(e) => setNewIngNameAr(e.target.value)}
                    placeholder="مثال: لحم ضأن كفر الشيخ البلدي"
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'اسم المادة (بالإنجليزية)' : 'Ingredient Name (English)'}
                  </label>
                  <input
                    type="text"
                    required
                    value={newIngNameEn}
                    onChange={(e) => setNewIngNameEn(e.target.value)}
                    placeholder="e.g. Kafr El-Sheikh Baladi Lamb"
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'التصنيف' : 'Category'}
                  </label>
                  <select
                    value={newIngCategory}
                    onChange={(e) => setNewIngCategory(e.target.value as any)}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-4 text-xs font-semibold text-[var(--foreground)] border-0"
                  >
                    <option value="proteins">{isAr ? 'لحوم ودواجن وأسماك' : 'Proteins'}</option>
                    <option value="dairy">{isAr ? 'ألبان وأجبان وقشطة' : 'Dairy'}</option>
                    <option value="grains">{isAr ? 'أرز وحبوب وبقوليات' : 'Grains & Pulses'}</option>
                    <option value="spices">{isAr ? 'توابل ومستكة وأعشاب' : 'Spices & Mastic'}</option>
                    <option value="oils">{isAr ? 'سمن فلاحي وزيوت' : 'Ghee & Oils'}</option>
                    <option value="produce">{isAr ? 'خضار وفاكهة طازجة' : 'Produce'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'الكمية الافتتاحية' : 'Initial Stock'}
                  </label>
                  <input
                    type="number"
                    required
                    value={newIngStock}
                    onChange={(e) => setNewIngStock(Number(e.target.value))}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'وحدة القياس' : 'Unit'}
                  </label>
                  <select
                    value={newIngUnit}
                    onChange={(e) => setNewIngUnit(e.target.value as any)}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-4 text-xs font-semibold text-[var(--foreground)] border-0"
                  >
                    <option value="kg">{isAr ? 'كجم (kg)' : 'kg'}</option>
                    <option value="grams">{isAr ? 'جرام (g)' : 'grams'}</option>
                    <option value="liters">{isAr ? 'لتر (L)' : 'liters'}</option>
                    <option value="bags">{isAr ? 'شوال / كيس (bag)' : 'bags'}</option>
                    <option value="units">{isAr ? 'حبة / قطعة (unit)' : 'units'}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'حد إعادة الطلب (Reorder Alert)' : 'Reorder Threshold'}
                  </label>
                  <input
                    type="number"
                    required
                    value={newIngThreshold}
                    onChange={(e) => setNewIngThreshold(Number(e.target.value))}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                    {isAr ? 'تكلفة الوحدة (ج.م)' : 'Cost Per Unit (EGP)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={newIngCost}
                    onChange={(e) => setNewIngCost(Number(e.target.value))}
                    className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'المورد أو المزرعة المعتمدة' : 'Supplier or Certified Estate'}
                </label>
                <input
                  type="text"
                  value={newIngSupplier}
                  onChange={(e) => setNewIngSupplier(e.target.value)}
                  placeholder={isAr ? 'مثال: مزارع كفر الشيخ المعتمدة' : 'e.g. Dina Farms or El-Harraz Herbs'}
                  className="w-full h-12 bg-[var(--secondary-color)] rounded-full px-5 text-xs font-semibold text-[var(--foreground)] border-0"
                />
              </div>

              {/* Associated Dishes Selector for Auto-86 */}
              <div>
                <label className="text-xs font-bold text-[var(--foreground)]/70 block mb-1">
                  {isAr ? 'الأطباق المرتبطة بهذه المادة (إيقاف تلقائي Auto-86)' : 'Linked Recipes (Auto-86 Protected)'}
                </label>
                <div className="p-3 rounded-[24px] bg-[var(--secondary-color)] max-h-36 overflow-y-auto space-y-1.5">
                  {menuItems.map((dish) => {
                    const isChecked = newIngDishIds.includes(dish.id);
                    return (
                      <label 
                        key={dish.id} 
                        className="flex items-center gap-2 p-1.5 rounded-full hover:bg-[var(--card-white)] cursor-pointer text-xs transition"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewIngDishIds([...newIngDishIds, dish.id]);
                            } else {
                              setNewIngDishIds(newIngDishIds.filter((id) => id !== dish.id));
                            }
                          }}
                          className="w-4 h-4 rounded text-[var(--foreground)]"
                        />
                        <span className="font-semibold">{dish.name[locale]}</span>
                        <span className="text-[10px] text-[var(--foreground)]/50">({dish.category})</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 h-14 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-xs shadow-xl transition flex items-center justify-center gap-2 border-0"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                  <span>{isAr ? 'إدراج المادة بالمستودع' : 'Add to Inventory'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsNewIngredientOpen(false)}
                  className="h-14 px-8 rounded-full bg-[var(--secondary-color)] text-[var(--foreground)] font-bold text-xs hover:bg-[var(--secondary-color)]/80 transition"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
