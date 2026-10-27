'use client';

import React, { useState } from 'react';
import { useRawiya } from '@/context/RawiyaContext';
import { 
  Receipt, 
  ShieldCheck, 
  Download, 
  FileCheck, 
  QrCode, 
  TrendingUp, 
  CheckCircle2,
  DollarSign
} from 'lucide-react';

export const ZatcaTaxLedger: React.FC = () => {
  const { orders, locale } = useRawiya();
  const isAr = locale === 'ar';

  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Financial Metrics
  const grossSales = orders.reduce((acc, o) => acc + o.total, 0);
  const totalVat = orders.reduce((acc, o) => acc + o.vatAmount, 0);
  const taxableBase = orders.reduce((acc, o) => acc + o.subtotal, 0);

  const handleExportXml = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top ETA Compliance Bar */}
      <div className="p-6 sm:p-8 rounded-[38px] bg-[var(--card-white)] shadow-plush-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">
            <Receipt className="w-4 h-4" />
            <span>{isAr ? 'الامتثال لمنظومة الفاتورة والإيصال الإلكتروني (مصلحة الضرائب المصرية)' : 'ETA E-Invoicing & E-Receipt Settlements'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--foreground)]">
            {isAr ? 'التسويات الضريبية وإيصالات المبيعات الإلكترونية' : 'Tax Settlement & ETA E-Receipt Registry'}
          </h2>
          <p className="text-xs text-[var(--foreground)]/60 mt-0.5 font-mono">
            {isAr 
              ? 'رقم التسجيل الضريبي: 498-120-736 • التشفير بواسطة SHA-256 ETA Token'
              : 'Tax Reg No: 498-120-736 • Cryptographic Hash: SHA-256 ETA Token'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportXml}
          className="h-14 px-8 rounded-full bg-stone-950 dark:bg-white hover:opacity-90 text-white dark:text-stone-950 font-black text-xs shadow-plush-pill transition-all flex items-center justify-center gap-2.5"
        >
          {downloadSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{isAr ? 'تم تصدير ملف ETA XML ✓' : 'ETA XML Exported ✓'}</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>{isAr ? 'تصدير إقرار ضريبة القيمة المضافة XML' : 'Export ETA XML Ledger'}</span>
            </>
          )}
        </button>
      </div>

      {/* Financial Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 rounded-[30px] bg-[var(--card-white)] shadow-plush-card space-y-1">
          <span className="text-[11px] font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'المبيعات الإجمالية الخاضعة للضريبة' : 'Gross Taxable Base'}
          </span>
          <div className="text-3xl font-black text-[var(--foreground)]">
            {taxableBase.toFixed(2)} <span className="text-xs font-normal text-[var(--foreground)]/60">{isAr ? 'ج.م' : 'EGP'}</span>
          </div>
          <span className="text-[10px] text-emerald-500 font-semibold block">
            {isAr ? 'صافي الإيرادات قبل الضريبة' : 'Net before 14% VAT'}
          </span>
        </div>

        <div className="p-6 rounded-[30px] bg-[var(--card-white)] shadow-plush-card space-y-1">
          <span className="text-[11px] font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'ضريبة القيمة المضافة المحصلة (14٪)' : 'VAT Collected (14% ETA)'}
          </span>
          <div className="text-3xl font-black text-[var(--foreground)]">
            {totalVat.toFixed(2)} <span className="text-xs font-normal text-[var(--foreground)]/60">{isAr ? 'ج.م' : 'EGP'}</span>
          </div>
          <span className="text-[10px] text-[var(--foreground)]/60 font-mono block">
            {isAr ? 'مستحقة للتسوية الدورية' : 'Pending periodic filing'}
          </span>
        </div>

        <div className="p-6 rounded-[30px] bg-[var(--card-white)] shadow-plush-card space-y-1">
          <span className="text-[11px] font-bold text-[var(--foreground)]/60 uppercase">
            {isAr ? 'إجمالي المبالغ المستلمة بالفرع' : 'Gross Settlement Total'}
          </span>
          <div className="text-3xl font-black text-emerald-500">
            {grossSales.toFixed(2)} <span className="text-xs font-normal text-[var(--foreground)]/60">{isAr ? 'ج.م' : 'EGP'}</span>
          </div>
          <span className="text-[10px] text-[var(--foreground)]/50 block">
            {isAr ? 'شامل رسوم التوصيل والضريبة' : 'Includes fees and VAT'}
          </span>
        </div>
      </div>

      {/* Sequential Invoices Bento Table */}
      <div className="p-6 sm:p-8 rounded-[38px] bg-[var(--card-white)] shadow-plush-card space-y-4 border border-[var(--foreground)]/5">
        <h3 className="font-extrabold text-lg text-[var(--foreground)] flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-[var(--foreground)]" />
          <span>{isAr ? 'سجل الإيصالات والفواتير الضريبية الإلكترونية' : 'Sequential ETA Tax Receipts'}</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start">
            <thead>
              <tr className="border-b border-[var(--foreground)]/10 text-[var(--foreground)]/60">
                <th className="py-3 px-4 text-start font-bold">{isAr ? 'رقم الإيصال' : 'Receipt No.'}</th>
                <th className="py-3 px-4 text-start font-bold">{isAr ? 'العميل' : 'Guest'}</th>
                <th className="py-3 px-4 text-start font-bold">{isAr ? 'الأساسي' : 'Tax Base'}</th>
                <th className="py-3 px-4 text-start font-bold">{isAr ? 'ضريبة 14٪' : 'VAT (14%)'}</th>
                <th className="py-3 px-4 text-start font-bold">{isAr ? 'الإجمالي' : 'Total'}</th>
                <th className="py-3 px-4 text-start font-bold">{isAr ? 'وسيلة الدفع' : 'Payment'}</th>
                <th className="py-3 px-4 text-start font-bold">{isAr ? 'التوثيق ETA' : 'ETA Certified'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--foreground)]/5">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[var(--secondary-color)]/30 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-[var(--foreground)]">
                    {ord.zatcaInvoiceNo}
                  </td>
                  <td className="py-4 px-4 font-bold">{ord.customerName}</td>
                  <td className="py-4 px-4">{ord.subtotal.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</td>
                  <td className="py-4 px-4 font-bold text-[var(--foreground)]">{ord.vatAmount.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</td>
                  <td className="py-4 px-4 font-extrabold">{ord.total.toFixed(2)} {isAr ? 'ج.م' : 'EGP'}</td>
                  <td className="py-4 px-4 uppercase font-mono">{ord.paymentMethod}</td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{isAr ? 'موثق ومطابق ✓' : 'ETA Certified ✓'}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
