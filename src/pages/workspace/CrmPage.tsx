import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Plus, RefreshCw, Search, Trash2 } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useApp } from '../../context/AppContext';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firestoreError';
import {
  formatCurrency,
  generateTrackingCode,
  type CurrencyCode,
} from '../../utils/pricingEngine';

type LeadStatus =
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'consultation'
  | 'proposal'
  | 'negotiation'
  | 'contract'
  | 'won'
  | 'lost';

interface LeadDoc {
  id: string;
  fullName: string;
  businessName?: string;
  email: string;
  phone?: string;
  source: string;
  service?: string;
  budget?: string;
  message?: string;
  status: LeadStatus;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  trackingCode: string;
  estimatedMin?: number;
  estimatedMax?: number;
  currency?: CurrencyCode;
}

interface ClientDoc {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  country?: string;
  status: 'active' | 'paused' | 'completed' | 'archived';
  ownerUid?: string;
}

interface ProposalDoc {
  id: string;
  title: string;
  clientName?: string;
  clientUid: string;
  amount: number;
  currency: CurrencyCode;
  timeline?: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  notes?: string;
}

const LEAD_STATUSES: LeadStatus[] = [
  'new',
  'contacted',
  'qualified',
  'consultation',
  'proposal',
  'negotiation',
  'contract',
  'won',
  'lost',
];

const LEAD_STATUS_FA: Record<LeadStatus, string> = {
  new: 'جدید',
  contacted: 'تماس اولیه',
  qualified: 'تأییدشده',
  consultation: 'مشاوره',
  proposal: 'ارسال پیشنهاد',
  negotiation: 'مذاکره',
  contract: 'قرارداد',
  won: 'موفق',
  lost: 'از دست رفته',
};

const SOURCE_FA: Record<string, string> = {
  pricing_wizard: 'برآوردگر قیمت',
  contact_form: 'فرم تماس',
  consultation: 'رزرو مشاوره',
  manual: 'ثبت دستی',
};

const KANBAN_COLUMNS: LeadStatus[] = ['new', 'contacted', 'qualified', 'proposal', 'won'];

const INPUT_CLASS =
  'min-h-[40px] px-3 py-2 rounded-xl border border-[#191919]/15 bg-white text-xs text-[#191919] placeholder:text-[#6B6B73]/70 focus:outline-none focus:border-[#191919]';

export default function CrmPage() {
  const { isAdmin, user } = useApp();
  const [tab, setTab] = useState<'leads' | 'pipeline' | 'clients' | 'proposals'>('leads');
  const [leads, setLeads] = useState<LeadDoc[]>([]);
  const [clients, setClients] = useState<ClientDoc[]>([]);
  const [proposals, setProposals] = useState<ProposalDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Add lead form
  const [showAddLead, setShowAddLead] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadService, setLeadService] = useState('');
  const [leadPriority, setLeadPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');

  // Add client form
  const [showAddClient, setShowAddClient] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [clientOwnerUid, setClientOwnerUid] = useState('');

  // Add proposal form (Toman-only for new entries)
  const [showAddProposal, setShowAddProposal] = useState(false);
  const [propTitle, setPropTitle] = useState('');
  const [propClientName, setPropClientName] = useState('');
  const [propClientUid, setPropClientUid] = useState('');
  const [propAmount, setPropAmount] = useState('25000000');
  const [propTimeline, setPropTimeline] = useState('۶ هفته');

  const fetchAll = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const [leadsSnap, clientsSnap, propSnap] = await Promise.all([
        getDocs(query(collection(db, 'leads'), orderBy('createdAt', 'desc'), limit(100))),
        getDocs(query(collection(db, 'clients'), orderBy('createdAt', 'desc'), limit(100))),
        getDocs(query(collection(db, 'proposals'), orderBy('createdAt', 'desc'), limit(100))),
      ]);
      setLeads(leadsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<LeadDoc, 'id'>) })));
      setClients(clientsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClientDoc, 'id'>) })));
      setProposals(propSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProposalDoc, 'id'>) })));
    } catch (err) {
      setErrorMsg('بارگذاری داده‌های CRM ناموفق بود.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    void fetchAll();
  }, [fetchAll]);

  const filteredLeads = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter(
      (l) =>
        l.fullName?.toLowerCase().includes(q) ||
        l.email?.toLowerCase().includes(q) ||
        l.trackingCode?.toLowerCase().includes(q) ||
        (l.businessName || '').toLowerCase().includes(q)
    );
  }, [leads, searchText]);

  const chartData = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of LEAD_STATUSES) counts.set(s, 0);
    for (const l of leads) counts.set(l.status, (counts.get(l.status) || 0) + 1);
    return LEAD_STATUSES.map((status) => ({
      stage: LEAD_STATUS_FA[status],
      count: counts.get(status) || 0,
    }));
  }, [leads]);

  const handleUpdateLeadStatus = async (leadId: string, status: LeadStatus) => {
    try {
      await updateDoc(doc(db, 'leads', leadId), {
        status,
        updatedAt: serverTimestamp(),
      });
      setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status } : l)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `leads/${leadId}`);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    try {
      await deleteDoc(doc(db, 'leads', leadId));
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `leads/${leadId}`);
    }
  };

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'leads'), {
        fullName: leadName.trim().slice(0, 120),
        email: leadEmail.trim().toLowerCase(),
        ...(leadCompany.trim() ? { businessName: leadCompany.trim().slice(0, 140) } : {}),
        ...(leadService.trim() ? { service: leadService.trim().slice(0, 100) } : {}),
        source: 'manual',
        status: 'new',
        priority: leadPriority,
        trackingCode: generateTrackingCode('CRM'),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setLeadName('');
      setLeadEmail('');
      setLeadCompany('');
      setLeadService('');
      setShowAddLead(false);
      await fetchAll();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'leads');
    }
  };

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'clients'), {
        name: clientName.trim().slice(0, 120),
        email: clientEmail.trim().toLowerCase(),
        ...(clientCompany.trim() ? { company: clientCompany.trim().slice(0, 140) } : {}),
        ...(clientOwnerUid.trim() ? { ownerUid: clientOwnerUid.trim().slice(0, 128) } : {}),
        status: 'active',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setClientName('');
      setClientEmail('');
      setClientCompany('');
      setClientOwnerUid('');
      setShowAddClient(false);
      await fetchAll();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'clients');
    }
  };

  const handleCreateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Math.max(0, Number(propAmount) || 0);
    try {
      await addDoc(collection(db, 'proposals'), {
        title: propTitle.trim().slice(0, 160),
        ...(propClientName.trim() ? { clientName: propClientName.trim().slice(0, 140) } : {}),
        clientUid: propClientUid.trim() || user?.uid || 'unassigned',
        amount: numericAmount,
        currency: 'TOMAN',
        timeline: propTimeline.trim().slice(0, 64),
        status: 'sent',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setPropTitle('');
      setPropClientName('');
      setPropClientUid('');
      setShowAddProposal(false);
      await fetchAll();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'proposals');
    }
  };

  const wonCount = leads.filter((l) => l.status === 'won').length;
  const openCount = leads.filter((l) => l.status !== 'won' && l.status !== 'lost').length;

  return (
    <WorkspaceLayout title="CRM و فروش" requireAdmin>
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white">
            <div className="text-xs text-[#6B6B73]">کل سرنخ‌ها</div>
            <div className="text-2xl font-bold tabular-nums mt-1 text-[#191919]">{leads.length}</div>
          </div>
          <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white">
            <div className="text-xs text-[#6B6B73]">فرصت‌های باز</div>
            <div className="text-2xl font-bold tabular-nums mt-1 text-[#9A7000]">{openCount}</div>
          </div>
          <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white">
            <div className="text-xs text-[#6B6B73]">مشتریان فعال</div>
            <div className="text-2xl font-bold tabular-nums mt-1 text-[#191919]">{clients.length}</div>
          </div>
          <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white">
            <div className="text-xs text-[#6B6B73]">موفق</div>
            <div className="text-2xl font-bold tabular-nums mt-1 text-emerald-700">{wonCount}</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-[#191919]">توزیع واقعی سرنخ‌ها در مراحل فروش</h2>
            <button
              type="button"
              onClick={() => void fetchAll()}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs text-[#6B6B73] hover:text-[#191919] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>به‌روزرسانی</span>
            </button>
          </div>
          {leads.length === 0 ? (
            <div className="h-44 flex items-center justify-center text-xs text-[#6B6B73]">
              هنوز سرنخی ثبت نشده است. با ثبت فرم در صفحه قیمت‌گذاری یا تماس، نمودار از داده‌های واقعی پر می‌شود.
            </div>
          ) : (
            <div className="h-52 w-full" dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(25,25,25,0.08)" />
                  <XAxis dataKey="stage" tick={{ fontSize: 10, fill: '#6B6B73' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#6B6B73' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: 'rgba(25,25,25,0.12)',
                      borderRadius: '12px',
                      color: '#191919',
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="count" fill="#C99400" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl border border-red-300 bg-red-50 text-xs text-red-700">
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex border border-[#191919]/12 rounded-xl p-1 bg-white">
            {(
              [
                { id: 'leads', label: 'سرنخ‌ها' },
                { id: 'pipeline', label: 'قیف فروش' },
                { id: 'clients', label: 'مشتریان' },
                { id: 'proposals', label: 'پروپوزال‌ها' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  tab === t.id ? 'bg-[#191919] text-white' : 'text-[#4B4B52] hover:text-[#191919]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(tab === 'leads' || tab === 'pipeline') && (
              <>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute start-3 top-1/2 -translate-y-1/2 text-[#6B6B73]" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="جست‌وجو سرنخ..."
                    className="min-h-[40px] ps-9 pe-3 py-2 rounded-xl border border-[#191919]/15 bg-white text-xs text-[#191919] focus:outline-none focus:border-[#191919]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddLead((s) => !s)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>سرنخ جدید</span>
                </button>
              </>
            )}
            {tab === 'clients' && (
              <button
                type="button"
                onClick={() => setShowAddClient((s) => !s)}
                className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>مشتری جدید</span>
              </button>
            )}
            {tab === 'proposals' && (
              <button
                type="button"
                onClick={() => setShowAddProposal((s) => !s)}
                className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>پروپوزال جدید (تومان)</span>
              </button>
            )}
          </div>
        </div>

        {showAddLead && (tab === 'leads' || tab === 'pipeline') && (
          <form
            onSubmit={handleCreateLead}
            className="p-5 rounded-2xl border border-[#191919]/10 bg-white grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <input required minLength={2} placeholder="نام و نام خانوادگی *" value={leadName} onChange={(e) => setLeadName(e.target.value)} className={INPUT_CLASS} />
            <input required type="email" dir="ltr" placeholder="email@example.com *" value={leadEmail} onChange={(e) => setLeadEmail(e.target.value)} className={INPUT_CLASS} />
            <input placeholder="نام شرکت / برند" value={leadCompany} onChange={(e) => setLeadCompany(e.target.value)} className={INPUT_CLASS} />
            <input placeholder="موضوع خدمت" value={leadService} onChange={(e) => setLeadService(e.target.value)} className={INPUT_CLASS} />
            <select value={leadPriority} onChange={(e) => setLeadPriority(e.target.value as LeadDoc['priority'])} className={INPUT_CLASS}>
              <option value="low">اولویت کم</option>
              <option value="medium">اولویت متوسط</option>
              <option value="high">اولویت بالا</option>
              <option value="urgent">فوری</option>
            </select>
            <button type="submit" className="min-h-[40px] px-4 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]">
              ذخیره سرنخ
            </button>
          </form>
        )}

        {showAddClient && tab === 'clients' && (
          <form
            onSubmit={handleCreateClient}
            className="p-5 rounded-2xl border border-[#191919]/10 bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          >
            <input required minLength={2} placeholder="نام مشتری *" value={clientName} onChange={(e) => setClientName(e.target.value)} className={INPUT_CLASS} />
            <input required type="email" dir="ltr" placeholder="email@example.com *" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} className={INPUT_CLASS} />
            <input placeholder="شرکت" value={clientCompany} onChange={(e) => setClientCompany(e.target.value)} className={INPUT_CLASS} />
            <input dir="ltr" placeholder="UID پورتال (اختیاری)" value={clientOwnerUid} onChange={(e) => setClientOwnerUid(e.target.value)} className={INPUT_CLASS} />
            <button type="submit" className="min-h-[40px] px-4 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]">
              ذخیره مشتری
            </button>
          </form>
        )}

        {showAddProposal && tab === 'proposals' && (
          <form
            onSubmit={handleCreateProposal}
            className="p-5 rounded-2xl border border-[#191919]/10 bg-white grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <input required minLength={2} placeholder="عنوان پروپوزال *" value={propTitle} onChange={(e) => setPropTitle(e.target.value)} className={INPUT_CLASS} />
            <input placeholder="نام مشتری" value={propClientName} onChange={(e) => setPropClientName(e.target.value)} className={INPUT_CLASS} />
            <input dir="ltr" placeholder="UID مشتری (برای پورتال)" value={propClientUid} onChange={(e) => setPropClientUid(e.target.value)} className={INPUT_CLASS} />
            <input required type="number" min={0} placeholder="مبلغ به تومان" value={propAmount} onChange={(e) => setPropAmount(e.target.value)} className={INPUT_CLASS} />
            <input placeholder="زمان‌بندی (مثلاً ۶ هفته)" value={propTimeline} onChange={(e) => setPropTimeline(e.target.value)} className={INPUT_CLASS} />
            <div className="flex items-center px-3 text-xs text-[#9A7000] font-semibold">
              واحد ثبت جدید: تومان
            </div>
            <button type="submit" className="min-h-[40px] px-6 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer sm:col-span-3 sm:w-fit hover:bg-[#2B2B30]">
              ثبت و ارسال پروپوزال
            </button>
          </form>
        )}

        {loading ? (
          <div className="p-8 text-center text-xs text-[#6B6B73]">در حال بارگذاری...</div>
        ) : tab === 'leads' ? (
          <div className="rounded-2xl border border-[#191919]/10 bg-white overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#191919]/10 text-[#6B6B73]">
                  <th className="py-3 px-4 text-start font-medium">کد رهگیری</th>
                  <th className="py-3 px-4 text-start font-medium">نام سرنخ</th>
                  <th className="py-3 px-4 text-start font-medium">منبع</th>
                  <th className="py-3 px-4 text-start font-medium">برآورد</th>
                  <th className="py-3 px-4 text-start font-medium">مرحله</th>
                  <th className="py-3 px-4 text-end font-medium">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#191919]/[0.06]">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-[#6B6B73]">
                      سرنخی یافت نشد.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-[#FAFAF8]">
                      <td className="py-3 px-4 font-mono text-[#9A7000] font-semibold" dir="ltr">
                        {lead.trackingCode}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#191919]">{lead.fullName}</div>
                        <div className="text-[#6B6B73]" dir="ltr">
                          {lead.email}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[#4B4B52]">
                        {SOURCE_FA[lead.source] || lead.source}
                      </td>
                      <td className="py-3 px-4 tabular-nums text-[#191919]">
                        {typeof lead.estimatedMax === 'number'
                          ? formatCurrency(lead.estimatedMax, lead.currency || 'TOMAN')
                          : lead.budget || '—'}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            void handleUpdateLeadStatus(lead.id, e.target.value as LeadStatus)
                          }
                          className="px-2.5 py-1.5 rounded-lg border border-[#191919]/15 bg-[#FAFAF8] text-xs text-[#191919]"
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {LEAD_STATUS_FA[s]}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-4 text-end">
                        <button
                          type="button"
                          onClick={() => void handleDeleteLead(lead.id)}
                          aria-label="حذف سرنخ"
                          className="p-2 rounded-lg hover:bg-red-50 text-[#6B6B73] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : tab === 'pipeline' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {KANBAN_COLUMNS.map((col) => {
              const items = filteredLeads.filter((l) => l.status === col);
              return (
                <div
                  key={col}
                  className="p-3 rounded-2xl border border-[#191919]/10 bg-white space-y-2.5 min-h-[220px]"
                >
                  <div className="flex items-center justify-between text-xs font-semibold pb-2 border-b border-[#191919]/10">
                    <span className="text-[#191919]">{LEAD_STATUS_FA[col]}</span>
                    <span className="tabular-nums text-[#6B6B73]">{items.length}</span>
                  </div>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl border border-[#191919]/10 bg-[#FAFAF8] space-y-2 text-xs"
                    >
                      <div className="font-semibold text-[#191919] truncate">{item.fullName}</div>
                      <div className="text-[11px] font-mono text-[#9A7000]" dir="ltr">
                        {item.trackingCode}
                      </div>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          void handleUpdateLeadStatus(item.id, e.target.value as LeadStatus)
                        }
                        className="w-full px-2 py-1.5 rounded-lg border border-[#191919]/15 bg-white text-[11px] text-[#191919]"
                      >
                        {LEAD_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {LEAD_STATUS_FA[s]}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        ) : tab === 'clients' ? (
          <div className="rounded-2xl border border-[#191919]/10 bg-white overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#191919]/10 text-[#6B6B73]">
                  <th className="py-3 px-4 text-start font-medium">نام مشتری</th>
                  <th className="py-3 px-4 text-start font-medium">شرکت</th>
                  <th className="py-3 px-4 text-start font-medium">ایمیل</th>
                  <th className="py-3 px-4 text-start font-medium">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#191919]/[0.06]">
                {clients.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-10 text-center text-[#6B6B73]">
                      مشتری ثبت نشده است.
                    </td>
                  </tr>
                ) : (
                  clients.map((c) => (
                    <tr key={c.id}>
                      <td className="py-3 px-4 font-semibold text-[#191919]">{c.name}</td>
                      <td className="py-3 px-4 text-[#4B4B52]">{c.company || '—'}</td>
                      <td className="py-3 px-4 text-[#6B6B73]" dir="ltr">
                        {c.email}
                      </td>
                      <td className="py-3 px-4 text-[#9A7000] font-medium">
                        {c.status === 'active'
                          ? 'فعال'
                          : c.status === 'paused'
                            ? 'متوقف'
                            : c.status === 'completed'
                              ? 'تکمیل‌شده'
                              : 'بایگانی'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#191919]/10 bg-white overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#191919]/10 text-[#6B6B73]">
                  <th className="py-3 px-4 text-start font-medium">عنوان</th>
                  <th className="py-3 px-4 text-start font-medium">مشتری</th>
                  <th className="py-3 px-4 text-start font-medium">مبلغ</th>
                  <th className="py-3 px-4 text-start font-medium">زمان‌بندی</th>
                  <th className="py-3 px-4 text-start font-medium">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#191919]/[0.06]">
                {proposals.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-[#6B6B73]">
                      پروپوزالی ثبت نشده است.
                    </td>
                  </tr>
                ) : (
                  proposals.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 px-4 font-semibold text-[#191919]">{p.title}</td>
                      <td className="py-3 px-4 text-[#4B4B52]">{p.clientName || p.clientUid}</td>
                      <td className="py-3 px-4 tabular-nums text-[#191919]">
                        {formatCurrency(p.amount, p.currency)}
                      </td>
                      <td className="py-3 px-4 text-[#4B4B52]">{p.timeline || '—'}</td>
                      <td className="py-3 px-4 text-[#9A7000] font-medium">
                        {p.status === 'draft'
                          ? 'پیش‌نویس'
                          : p.status === 'sent'
                            ? 'ارسال‌شده'
                            : p.status === 'accepted'
                              ? 'پذیرفته‌شده'
                              : 'ردشده'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
