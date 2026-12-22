import React, { useCallback, useEffect, useState } from 'react';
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
  where,
} from 'firebase/firestore';
import { Check, MapPin, MessageSquarePlus } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useApp } from '../../context/AppContext';
import { db } from '../../lib/firebase';
import { EDX_ASSETS } from '../../lib/assets';
import { handleFirestoreError, OperationType } from '../../lib/firestoreError';
import { formatCurrency, type CurrencyCode } from '../../utils/pricingEngine';

interface PortalProject {
  id: string;
  title: string;
  status: string;
  progress: number;
  budget: number;
  currency: CurrencyCode;
  deadline?: string;
}

interface ApprovalPin {
  id: string;
  x: number;
  y: number;
  comment: string;
  status: 'open' | 'addressed' | 'approved';
  authorName?: string;
}

interface PortalInvoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  paidAmount: number;
  currency: CurrencyCode;
  status: string;
  dueDate?: string;
}

interface PortalProposal {
  id: string;
  title: string;
  amount: number;
  currency: CurrencyCode;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  timeline?: string;
}

const STATUS_FA: Record<string, string> = {
  discovery: 'نیازسنجی',
  planning: 'برنامه‌ریزی',
  design: 'طراحی',
  development: 'توسعه',
  testing: 'آزمایش',
  deployment: 'استقرار',
  completed: 'تکمیل‌شده',
  on_hold: 'متوقف',
  open: 'باز',
  addressed: 'بررسی‌شده',
  approved: 'تأییدشده',
  draft: 'پیش‌نویس',
  sent: 'ارسال‌شده',
  accepted: 'پذیرفته‌شده',
  rejected: 'ردشده',
  partial: 'پرداخت جزئی',
  paid: 'تسویه‌شده',
  overdue: 'سررسیدگذشته',
  cancelled: 'لغوشده',
};

export default function ClientPortalPage() {
  const { user, isAdmin } = useApp();
  const [projects, setProjects] = useState<PortalProject[]>([]);
  const [invoices, setInvoices] = useState<PortalInvoice[]>([]);
  const [proposals, setProposals] = useState<PortalProposal[]>([]);
  const [selectedProjId, setSelectedProjId] = useState<string | null>(null);
  const [pins, setPins] = useState<ApprovalPin[]>([]);
  const [pendingPin, setPendingPin] = useState<{ x: number; y: number } | null>(null);
  const [pinComment, setPinComment] = useState('');
  const [loading, setLoading] = useState(true);

  const loadPortalData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const projQ = isAdmin
        ? query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(30))
        : query(collection(db, 'projects'), where('clientUid', '==', user.uid), limit(30));
      const invQ = isAdmin
        ? query(collection(db, 'invoices'), orderBy('createdAt', 'desc'), limit(30))
        : query(collection(db, 'invoices'), where('clientUid', '==', user.uid), limit(30));
      const propQ = isAdmin
        ? query(collection(db, 'proposals'), orderBy('createdAt', 'desc'), limit(30))
        : query(collection(db, 'proposals'), where('clientUid', '==', user.uid), limit(30));

      const [pSnap, iSnap, prSnap] = await Promise.all([
        getDocs(projQ),
        getDocs(invQ),
        getDocs(propQ),
      ]);
      const pList = pSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<PortalProject, 'id'>),
      }));
      setProjects(pList);
      setInvoices(
        iSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PortalInvoice, 'id'>) }))
      );
      setProposals(
        prSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PortalProposal, 'id'>) }))
      );
      if (pList.length > 0 && !selectedProjId) {
        setSelectedProjId(pList[0].id);
      }
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, selectedProjId]);

  const loadApprovals = useCallback(async (projId: string) => {
    const snap = await getDocs(
      query(collection(db, 'projects', projId, 'approvals'), orderBy('createdAt', 'desc'), limit(50))
    );
    setPins(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ApprovalPin, 'id'>) })));
  }, []);

  useEffect(() => {
    void loadPortalData();
  }, [loadPortalData]);

  useEffect(() => {
    if (selectedProjId) {
      void loadApprovals(selectedProjId);
    }
  }, [selectedProjId, loadApprovals]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!selectedProjId) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
    setPendingPin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const handleSavePin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjId || !pendingPin || !user || pinComment.trim().length < 2) return;
    try {
      await addDoc(collection(db, 'projects', selectedProjId, 'approvals'), {
        x: pendingPin.x,
        y: pendingPin.y,
        comment: pinComment.trim().slice(0, 800),
        status: 'open',
        authorUid: user.uid,
        authorName: (user.displayName || user.email || 'کاربر').slice(0, 100),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setPendingPin(null);
      setPinComment('');
      await loadApprovals(selectedProjId);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${selectedProjId}/approvals`);
    }
  };

  const handleProposalDecision = async (propId: string, decision: 'accepted' | 'rejected') => {
    try {
      await updateDoc(doc(db, 'proposals', propId), {
        status: decision,
        updatedAt: serverTimestamp(),
      });
      setProposals((prev) => prev.map((p) => (p.id === propId ? { ...p, status: decision } : p)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `proposals/${propId}`);
    }
  };

  return (
    <WorkspaceLayout title="پورتال مشتری">
      <div className="space-y-6">
        {loading ? (
          <div className="text-xs text-[#6B6B73]">در حال بارگذاری اطلاعات پورتال...</div>
        ) : (
          <>
            <section className="space-y-4">
              <h2 className="text-sm font-bold text-[#191919]">پروژه‌های شما و تأیید بصری طراحی</h2>
              {projects.length === 0 ? (
                <div className="p-8 rounded-2xl border border-[#191919]/10 bg-white text-xs text-[#4B4B52] text-center space-y-2">
                  <div>هنوز پروژه‌ای به حساب کاربری شما متصل نشده است.</div>
                  {user && (
                    <div className="font-mono text-[11px] text-[#6B6B73]" dir="ltr">
                      UID: {user.uid}
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4 space-y-3">
                    {projects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProjId(p.id)}
                        className={`w-full text-start p-4 rounded-2xl border transition-colors cursor-pointer space-y-2 ${
                          p.id === selectedProjId
                            ? 'border-[#191919] bg-white shadow-[0_8px_24px_-16px_rgba(25,25,25,0.12)]'
                            : 'border-[#191919]/10 bg-[#FAFAF8] hover:border-[#191919]/25'
                        }`}
                      >
                        <div className="font-semibold text-sm text-[#191919]">{p.title}</div>
                        <div className="text-xs text-[#6B6B73] flex justify-between">
                          <span>{STATUS_FA[p.status] || p.status}</span>
                          <span className="tabular-nums font-medium text-[#191919]">{p.progress}٪</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#191919]/10 overflow-hidden">
                          <div className="h-full bg-[#C99400]" style={{ width: `${p.progress}%` }} />
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="lg:col-span-8 p-5 rounded-2xl border border-[#191919]/10 bg-white space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs text-[#4B4B52] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#9A7000]" />
                        <span>روی پیش‌نمایش کلیک کنید تا یادداشت نقطه‌ای (پین) ثبت شود.</span>
                      </div>
                      <span className="text-xs font-mono tabular-nums text-[#6B6B73]">
                        {pins.length} پین
                      </span>
                    </div>

                    <div
                      onClick={handleCanvasClick}
                      className="relative rounded-xl overflow-hidden border border-[#191919]/10 cursor-crosshair select-none bg-[#F3F2EE]"
                    >
                      <img
                        src={EDX_ASSETS.heroEditorial}
                        alt="پیش‌نمایش طراحی پروژه"
                        className="w-full aspect-video object-cover block"
                      />
                      {pins.map((pin, idx) => (
                        <div
                          key={pin.id}
                          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                          title={pin.comment}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center border-2 border-white shadow ${
                            pin.status === 'approved'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#191919] text-[#FFC400]'
                          }`}
                        >
                          {idx + 1}
                        </div>
                      ))}
                      {pendingPin && (
                        <div
                          style={{ left: `${pendingPin.x}%`, top: `${pendingPin.y}%` }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FFC400] text-[#191919] text-xs font-bold flex items-center justify-center border-2 border-[#191919]"
                        >
                          +
                        </div>
                      )}
                    </div>

                    {pendingPin && (
                      <form onSubmit={handleSavePin} className="flex flex-wrap gap-2">
                        <input
                          required
                          minLength={2}
                          value={pinComment}
                          onChange={(e) => setPinComment(e.target.value)}
                          placeholder="یادداشت اصلاح یا تأیید..."
                          className="flex-1 min-w-[200px] min-h-[42px] px-3 py-2 rounded-xl border border-[#191919]/15 bg-[#FAFAF8] text-xs text-[#191919] placeholder:text-[#6B6B73]/70 focus:outline-none focus:border-[#191919]"
                        />
                        <button
                          type="submit"
                          className="inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]"
                        >
                          <MessageSquarePlus className="w-3.5 h-3.5" />
                          <span>ثبت پین</span>
                        </button>
                      </form>
                    )}

                    {pins.length > 0 && (
                      <div className="divide-y divide-[#191919]/10 text-xs">
                        {pins.map((pin, idx) => (
                          <div key={pin.id} className="py-2.5 flex items-start justify-between gap-3">
                            <div>
                              <span className="font-mono font-bold text-[#9A7000] me-2">
                                #{idx + 1}
                              </span>
                              <span className="text-[#191919]">{pin.comment}</span>
                            </div>
                            <span className="text-[11px] text-[#6B6B73] shrink-0">
                              {STATUS_FA[pin.status] || pin.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white space-y-3">
                <h2 className="text-sm font-bold text-[#191919]">پروپوزال‌ها</h2>
                {proposals.length === 0 ? (
                  <p className="text-xs text-[#6B6B73]">پروپوزالی ثبت نشده است.</p>
                ) : (
                  <div className="divide-y divide-[#191919]/10 text-xs">
                    {proposals.map((pr) => (
                      <div key={pr.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <div className="font-semibold text-[#191919]">{pr.title}</div>
                          <div className="text-[#6B6B73] tabular-nums mt-0.5">
                            {formatCurrency(pr.amount, pr.currency)} · {STATUS_FA[pr.status] || pr.status}
                          </div>
                        </div>
                        {pr.status === 'sent' && (
                          <button
                            type="button"
                            onClick={() => void handleProposalDecision(pr.id, 'accepted')}
                            className="inline-flex min-h-[36px] items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#191919] text-white font-bold cursor-pointer hover:bg-[#2B2B30]"
                          >
                            <Check className="w-3 h-3" />
                            <span>تأیید</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white space-y-3">
                <h2 className="text-sm font-bold text-[#191919]">فاکتورها</h2>
                {invoices.length === 0 ? (
                  <p className="text-xs text-[#6B6B73]">فاکتوری ثبت نشده است.</p>
                ) : (
                  <div className="divide-y divide-[#191919]/10 text-xs">
                    {invoices.map((inv) => (
                      <div key={inv.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <div className="font-mono font-semibold text-[#191919]" dir="ltr">
                            {inv.invoiceNumber}
                          </div>
                          <div className="text-[#6B6B73] tabular-nums mt-0.5">
                            {formatCurrency(inv.paidAmount, inv.currency)} از{' '}
                            {formatCurrency(inv.amount, inv.currency)}
                          </div>
                        </div>
                        <span className="font-medium text-[#9A7000]">
                          {STATUS_FA[inv.status] || inv.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </WorkspaceLayout>
  );
}
