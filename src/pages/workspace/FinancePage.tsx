import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { AlertCircle, Plus } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useApp } from '../../context/AppContext';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firestoreError';
import { formatCurrency, formatToman, type CurrencyCode } from '../../utils/pricingEngine';
import { calculateGrossProfit } from '../../utils/projectHealth';

interface InvoiceDoc {
  id: string;
  invoiceNumber: string;
  clientName?: string;
  clientUid: string;
  projectTitle?: string;
  amount: number;
  paidAmount: number;
  currency: CurrencyCode;
  dueDate?: string;
  status: 'draft' | 'sent' | 'partial' | 'paid' | 'overdue' | 'cancelled';
}

interface ExpenseDoc {
  id: string;
  title: string;
  projectTitle?: string;
  amount: number;
  currency: CurrencyCode;
  category: string;
}

const INV_STATUS_FA: Record<InvoiceDoc['status'], string> = {
  draft: 'پیش‌نویس',
  sent: 'ارسال‌شده',
  partial: 'پرداخت جزئی',
  paid: 'تسویه‌شده',
  overdue: 'سررسیدگذشته',
  cancelled: 'لغوشده',
};

const EXP_CATEGORY_FA: Record<string, string> = {
  infrastructure: 'زیرساخت و سرور',
  contractor: 'پیمانکار / همکاری',
  software: 'نرم‌افزار و API',
  marketing: 'بازاریابی',
  other: 'سایر',
};

const INPUT_CLASS =
  'min-h-[40px] px-3 py-2 rounded-xl border border-[#191919]/15 bg-white text-xs text-[#191919] placeholder:text-[#6B6B73]/70 focus:outline-none focus:border-[#191919]';

export default function FinancePage() {
  const { isAdmin, user } = useApp();
  const [invoices, setInvoices] = useState<InvoiceDoc[]>([]);
  const [expenses, setExpenses] = useState<ExpenseDoc[]>([]);
  const [loading, setLoading] = useState(true);

  const [showAddInv, setShowAddInv] = useState(false);
  const [invNumber, setInvNumber] = useState('INV-1001');
  const [invClientName, setInvClientName] = useState('');
  const [invClientUid, setInvClientUid] = useState('');
  const [invAmount, setInvAmount] = useState('30000000');
  const [invPaid, setInvPaid] = useState('0');

  const [showAddExp, setShowAddExp] = useState(false);
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('5000000');
  const [expCategory, setExpCategory] = useState('infrastructure');

  const loadFinance = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const [invSnap, expSnap] = await Promise.all([
        getDocs(query(collection(db, 'invoices'), orderBy('createdAt', 'desc'), limit(100))),
        getDocs(query(collection(db, 'expenses'), orderBy('createdAt', 'desc'), limit(100))),
      ]);
      setInvoices(invSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InvoiceDoc, 'id'>) })));
      setExpenses(expSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ExpenseDoc, 'id'>) })));
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    void loadFinance();
  }, [loadFinance]);

  // Strict Toman-only KPI calculation (never silently converts or mixes legacy USD/EUR records)
  const metrics = useMemo(() => {
    const tomanInv = invoices.filter((i) => i.currency === 'TOMAN' && i.status !== 'cancelled');
    const tomanExp = expenses.filter((e) => e.currency === 'TOMAN');
    const totalBilled = tomanInv.reduce((sum, i) => sum + i.amount, 0);
    const totalCollected = tomanInv.reduce((sum, i) => sum + i.paidAmount, 0);
    const totalExpenses = tomanExp.reduce((sum, e) => sum + e.amount, 0);
    const { grossProfit, marginPercent } = calculateGrossProfit(totalCollected, totalExpenses);

    const legacyInvCount = invoices.filter((i) => i.currency !== 'TOMAN').length;
    const legacyExpCount = expenses.filter((e) => e.currency !== 'TOMAN').length;

    return {
      totalBilled,
      totalCollected,
      totalExpenses,
      grossProfit,
      marginPercent,
      legacyInvCount,
      legacyExpCount,
    };
  }, [invoices, expenses]);

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Math.max(0, Number(invAmount) || 0);
    const paid = Math.max(0, Math.min(amount, Number(invPaid) || 0));
    const status: InvoiceDoc['status'] =
      paid >= amount && amount > 0 ? 'paid' : paid > 0 ? 'partial' : 'sent';
    try {
      await addDoc(collection(db, 'invoices'), {
        invoiceNumber: invNumber.trim().slice(0, 40),
        ...(invClientName.trim() ? { clientName: invClientName.trim().slice(0, 140) } : {}),
        clientUid: invClientUid.trim() || user?.uid || 'unassigned',
        amount,
        paidAmount: paid,
        currency: 'TOMAN',
        status,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setInvNumber(`INV-${Math.floor(1000 + Math.random() * 9000)}`);
      setInvClientName('');
      setInvClientUid('');
      setShowAddInv(false);
      await loadFinance();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'invoices');
    }
  };

  const handleMarkPaid = async (inv: InvoiceDoc) => {
    try {
      await updateDoc(doc(db, 'invoices', inv.id), {
        paidAmount: inv.amount,
        status: 'paid',
        updatedAt: serverTimestamp(),
      });
      setInvoices((prev) =>
        prev.map((i) => (i.id === inv.id ? { ...i, paidAmount: inv.amount, status: 'paid' } : i))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `invoices/${inv.id}`);
    }
  };

  const handleCreateExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'expenses'), {
        title: expTitle.trim().slice(0, 160),
        amount: Math.max(0, Number(expAmount) || 0),
        currency: 'TOMAN',
        category: expCategory,
        createdAt: serverTimestamp(),
      });
      setExpTitle('');
      setShowAddExp(false);
      await loadFinance();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'expenses');
    }
  };

  return (
    <WorkspaceLayout title="مالی، فاکتورها و سودآوری" requireAdmin>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#43505C]">
            ثبت اسناد جدید و محاسبه شاخص‌های مالی صرفاً بر مبنای <strong className="text-[#0F5E72]">تومان</strong> انجام می‌شود.
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAddInv((s) => !s)}
              className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 rounded-full bg-[#18212A] text-white text-xs font-bold cursor-pointer hover:bg-[#0F5E72] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>فاکتور جدید</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddExp((s) => !s)}
              className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 rounded-full border border-[#18212A]/15 bg-white text-[#18212A] text-xs font-semibold hover:border-[#0F5E72] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>هزینه جدید</span>
            </button>
          </div>
        </div>

        {(metrics.legacyInvCount > 0 || metrics.legacyExpCount > 0) && (
          <div className="p-4 rounded-2xl border border-[#0F5E72]/30 bg-[#ECF5F8] text-xs text-[#18212A] flex items-start gap-2.5 leading-6">
            <AlertCircle className="w-4 h-4 text-[#0F5E72] shrink-0 mt-0.5" />
            <span>
              {metrics.legacyInvCount + metrics.legacyExpCount} رکورد تاریخی با ارز غیرتومانی (USD/EUR) در دیتابیس وجود دارد. این اسناد بدون تبدیل خودکار و با برچسب واضح ارزی در جداول پایین نمایش داده می‌شوند و در جمع کل تومانی بالا لحاظ نشده‌اند.
            </span>
          </div>
        )}

        {/* Strict Toman KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl border border-[#18212A]/10 bg-white">
            <div className="text-xs text-[#64717D]">جمع فاکتورهای تومانی</div>
            <div className="text-lg sm:text-xl font-bold tabular-nums mt-1 text-[#18212A]">
              {formatToman(metrics.totalBilled)}
            </div>
          </div>
          <div className="p-5 rounded-2xl border border-[#18212A]/10 bg-white">
            <div className="text-xs text-[#64717D]">وصول‌شده (تومان)</div>
            <div className="text-lg sm:text-xl font-bold tabular-nums mt-1 text-emerald-700">
              {formatToman(metrics.totalCollected)}
            </div>
          </div>
          <div className="p-5 rounded-2xl border border-[#18212A]/10 bg-white">
            <div className="text-xs text-[#64717D]">هزینه‌های داخلی (تومان)</div>
            <div className="text-lg sm:text-xl font-bold tabular-nums mt-1 text-[#18212A]">
              {formatToman(metrics.totalExpenses)}
            </div>
          </div>
          <div className="p-5 rounded-2xl border border-[#18212A]/10 bg-white">
            <div className="text-xs text-[#64717D]">سود ناخالص ({metrics.marginPercent}٪)</div>
            <div className="text-lg sm:text-xl font-bold tabular-nums mt-1 text-[#0F5E72]">
              {formatToman(metrics.grossProfit)}
            </div>
          </div>
        </div>

        {showAddInv && (
          <form
            onSubmit={handleCreateInvoice}
            className="p-5 rounded-2xl border border-[#191919]/10 bg-white grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <input required dir="ltr" placeholder="شماره فاکتور" value={invNumber} onChange={(e) => setInvNumber(e.target.value)} className={INPUT_CLASS} />
            <input placeholder="نام مشتری" value={invClientName} onChange={(e) => setInvClientName(e.target.value)} className={INPUT_CLASS} />
            <input dir="ltr" placeholder="UID مشتری" value={invClientUid} onChange={(e) => setInvClientUid(e.target.value)} className={INPUT_CLASS} />
            <input required type="number" min={0} placeholder="مبلغ کل (تومان)" value={invAmount} onChange={(e) => setInvAmount(e.target.value)} className={INPUT_CLASS} />
            <input required type="number" min={0} placeholder="مبلغ پرداخت‌شده (تومان)" value={invPaid} onChange={(e) => setInvPaid(e.target.value)} className={INPUT_CLASS} />
            <button type="submit" className="min-h-[40px] px-5 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer sm:w-fit hover:bg-[#2B2B30]">
              ذخیره فاکتور تومانی
            </button>
          </form>
        )}

        {showAddExp && (
          <form
            onSubmit={handleCreateExpense}
            className="p-5 rounded-2xl border border-[#191919]/10 bg-white grid grid-cols-1 sm:grid-cols-4 gap-3"
          >
            <input required minLength={2} placeholder="عنوان هزینه *" value={expTitle} onChange={(e) => setExpTitle(e.target.value)} className={INPUT_CLASS} />
            <input required type="number" min={0} placeholder="مبلغ (تومان)" value={expAmount} onChange={(e) => setExpAmount(e.target.value)} className={INPUT_CLASS} />
            <select value={expCategory} onChange={(e) => setExpCategory(e.target.value)} className={INPUT_CLASS}>
              <option value="infrastructure">زیرساخت و سرور</option>
              <option value="contractor">پیمانکار / همکاری</option>
              <option value="software">نرم‌افزار و API</option>
              <option value="marketing">بازاریابی</option>
              <option value="other">سایر</option>
            </select>
            <button type="submit" className="min-h-[40px] px-5 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer sm:w-fit hover:bg-[#2B2B30]">
              ثبت هزینه تومانی
            </button>
          </form>
        )}

        {loading ? (
          <div className="text-xs text-[#6B6B73]">در حال بارگذاری داده‌های مالی...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#191919]/10 bg-white overflow-x-auto">
              <div className="p-4 border-b border-[#191919]/10 text-sm font-bold text-[#191919]">
                فاکتورها
              </div>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-[#191919]/[0.06]">
                  {invoices.length === 0 ? (
                    <tr>
                      <td className="py-8 text-center text-[#6B6B73]">فاکتوری ثبت نشده است.</td>
                    </tr>
                  ) : (
                    invoices.map((inv) => (
                      <tr key={inv.id}>
                        <td className="py-3 px-4 font-mono text-[#191919]" dir="ltr">
                          {inv.invoiceNumber}
                        </td>
                        <td className="py-3 px-4 tabular-nums text-[#4B4B52]">
                          {formatCurrency(inv.paidAmount, inv.currency)} از{' '}
                          {formatCurrency(inv.amount, inv.currency)}
                        </td>
                        <td className="py-3 px-4 font-medium text-[#0F5E72]">
                          {INV_STATUS_FA[inv.status] || inv.status}
                        </td>
                        <td className="py-3 px-4 text-end">
                          {inv.status !== 'paid' && inv.status !== 'cancelled' && (
                            <button
                              type="button"
                              onClick={() => void handleMarkPaid(inv)}
                              className="text-[11px] font-semibold underline text-[#18212A] hover:text-[#0F5E72] cursor-pointer"
                            >
                              ثبت تسویه
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl border border-[#191919]/10 bg-white overflow-x-auto">
              <div className="p-4 border-b border-[#191919]/10 text-sm font-bold text-[#191919]">
                هزینه‌های داخلی
              </div>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-[#191919]/[0.06]">
                  {expenses.length === 0 ? (
                    <tr>
                      <td className="py-8 text-center text-[#6B6B73]">هزینه‌ای ثبت نشده است.</td>
                    </tr>
                  ) : (
                    expenses.map((ex) => (
                      <tr key={ex.id}>
                        <td className="py-3 px-4 font-medium text-[#191919]">{ex.title}</td>
                        <td className="py-3 px-4 text-[#6B6B73]">
                          {EXP_CATEGORY_FA[ex.category] || ex.category}
                        </td>
                        <td className="py-3 px-4 text-end tabular-nums text-[#4B4B52]">
                          {formatCurrency(ex.amount, ex.currency)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
