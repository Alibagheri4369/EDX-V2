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
import { Plus, Search } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useApp } from '../../context/AppContext';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firestoreError';
import { pickText } from '../../i18n/translations';
import { EDX_FAQS } from '../../data/catalog';

type TicketStatus = 'open' | 'in_progress' | 'waiting_client' | 'resolved' | 'closed';

interface TicketDoc {
  id: string;
  subject: string;
  category: 'technical' | 'billing' | 'change_request' | 'general';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: TicketStatus;
  message: string;
  ownerUid: string;
  ownerName?: string;
  reply?: string;
}

const STATUS_FA: Record<TicketStatus, string> = {
  open: 'باز',
  in_progress: 'در حال پیگیری',
  waiting_client: 'در انتظار پاسخ مشتری',
  resolved: 'حل‌شده',
  closed: 'بسته‌شده',
};

const CATEGORY_FA: Record<TicketDoc['category'], string> = {
  technical: 'فنی',
  billing: 'مالی',
  change_request: 'درخواست تغییر',
  general: 'عمومی',
};

const PRIORITY_FA: Record<TicketDoc['priority'], string> = {
  low: 'کم',
  medium: 'متوسط',
  high: 'بالا',
  urgent: 'فوری',
};

const INPUT_CLASS =
  'min-h-[40px] px-3 py-2 rounded-xl border border-[#191919]/15 bg-white text-xs text-[#191919] placeholder:text-[#6B6B73]/70 focus:outline-none focus:border-[#191919]';

export default function SupportPage() {
  const { user, isAdmin } = useApp();
  const [tickets, setTickets] = useState<TicketDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);

  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<TicketDoc['category']>('technical');
  const [priority, setPriority] = useState<TicketDoc['priority']>('medium');
  const [message, setMessage] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [kbSearch, setKbSearch] = useState('');

  const loadTickets = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const q = isAdmin
        ? query(collection(db, 'tickets'), orderBy('createdAt', 'desc'), limit(60))
        : query(collection(db, 'tickets'), where('ownerUid', '==', user.uid), limit(60));
      const snap = await getDocs(q);
      setTickets(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TicketDoc, 'id'>) })));
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    void loadTickets();
  }, [loadTickets]);

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await addDoc(collection(db, 'tickets'), {
        subject: subject.trim().slice(0, 160),
        category,
        priority,
        status: 'open',
        message: message.trim().slice(0, 2000),
        ownerUid: user.uid,
        ownerName: (user.displayName || user.email || 'کاربر').slice(0, 120),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubject('');
      setMessage('');
      setShowNew(false);
      await loadTickets();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'tickets');
    }
  };

  const handleStaffUpdate = async (t: TicketDoc, status: TicketStatus) => {
    try {
      const reply = (replyDrafts[t.id] ?? t.reply ?? '').trim().slice(0, 2000);
      await updateDoc(doc(db, 'tickets', t.id), {
        status,
        ...(reply ? { reply } : {}),
        updatedAt: serverTimestamp(),
      });
      setTickets((prev) =>
        prev.map((item) => (item.id === t.id ? { ...item, status, reply } : item))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `tickets/${t.id}`);
    }
  };

  const handleClientClose = async (t: TicketDoc) => {
    try {
      await updateDoc(doc(db, 'tickets', t.id), {
        status: 'closed',
        updatedAt: serverTimestamp(),
      });
      setTickets((prev) =>
        prev.map((item) => (item.id === t.id ? { ...item, status: 'closed' } : item))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `tickets/${t.id}`);
    }
  };

  const kbResults = EDX_FAQS.filter((item) => {
    const q = kbSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      pickText(item.q, 'fa').toLowerCase().includes(q) ||
      pickText(item.a, 'fa').toLowerCase().includes(q)
    );
  });

  return (
    <WorkspaceLayout title="پشتیبانی و پایگاه دانش">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#4B4B52]">ثبت و پیگیری تیکت‌های فنی، مالی و درخواست تغییر.</div>
          <button
            type="button"
            onClick={() => setShowNew((s) => !s)}
            className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>تیکت جدید</span>
          </button>
        </div>

        {showNew && (
          <form
            onSubmit={handleCreateTicket}
            className="p-5 rounded-2xl border border-[#191919]/10 bg-white space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input required minLength={3} placeholder="موضوع تیکت *" value={subject} onChange={(e) => setSubject(e.target.value)} className={INPUT_CLASS} />
              <select value={category} onChange={(e) => setCategory(e.target.value as TicketDoc['category'])} className={INPUT_CLASS}>
                <option value="technical">فنی</option>
                <option value="billing">مالی</option>
                <option value="change_request">درخواست تغییر</option>
                <option value="general">عمومی</option>
              </select>
              <select value={priority} onChange={(e) => setPriority(e.target.value as TicketDoc['priority'])} className={INPUT_CLASS}>
                <option value="low">اولویت کم</option>
                <option value="medium">اولویت متوسط</option>
                <option value="high">اولویت بالا</option>
                <option value="urgent">فوری</option>
              </select>
            </div>
            <textarea required minLength={5} rows={3} placeholder="شرح درخواست خود را بنویسید..." value={message} onChange={(e) => setMessage(e.target.value)} className={`w-full ${INPUT_CLASS}`} />
            <button type="submit" className="min-h-[40px] px-5 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]">
              ثبت تیکت
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            {loading ? (
              <div className="text-xs text-[#6B6B73]">در حال بارگذاری تیکت‌ها...</div>
            ) : tickets.length === 0 ? (
              <div className="p-8 rounded-2xl border border-[#191919]/10 bg-white text-xs text-[#6B6B73] text-center">
                هنوز تیکتی ثبت نشده است.
              </div>
            ) : (
              tickets.map((t) => (
                <div
                  key={t.id}
                  className="p-4 rounded-2xl border border-[#191919]/10 bg-white space-y-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm text-[#191919]">{t.subject}</div>
                      <div className="text-[#6B6B73] mt-0.5">
                        {CATEGORY_FA[t.category]} · {PRIORITY_FA[t.priority]} ·{' '}
                        {t.ownerName || 'مشتری'}
                      </div>
                    </div>
                    <span className="font-medium text-[#0F5E72] shrink-0">
                      {STATUS_FA[t.status]}
                    </span>
                  </div>
                  <p className="text-[#4B4B52] leading-7">{t.message}</p>
                  {t.reply && (
                    <div className="p-3 rounded-xl bg-[#FAFAF8] border border-[#191919]/10 leading-6">
                      <span className="font-semibold text-[#0F5E72]">پاسخ EDX: </span>
                      <span className="text-[#191919]">{t.reply}</span>
                    </div>
                  )}

                  {isAdmin ? (
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-[#191919]/10">
                      <input
                        placeholder="پاسخ خود را بنویسید..."
                        value={replyDrafts[t.id] ?? t.reply ?? ''}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({ ...prev, [t.id]: e.target.value }))
                        }
                        className={`flex-1 min-w-[180px] ${INPUT_CLASS}`}
                      />
                      <select
                        value={t.status}
                        onChange={(e) =>
                          void handleStaffUpdate(t, e.target.value as TicketStatus)
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="open">باز</option>
                        <option value="in_progress">در حال پیگیری</option>
                        <option value="waiting_client">در انتظار مشتری</option>
                        <option value="resolved">حل‌شده</option>
                        <option value="closed">بسته‌شده</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleStaffUpdate(t, t.status)}
                        className="min-h-[40px] px-4 py-1.5 rounded-full bg-[#191919] text-white font-bold cursor-pointer hover:bg-[#2B2B30]"
                      >
                        ذخیره پاسخ
                      </button>
                    </div>
                  ) : (
                    t.status !== 'closed' && (
                      <button
                        type="button"
                        onClick={() => void handleClientClose(t)}
                        className="text-[11px] font-medium underline text-[#6B6B73] hover:text-[#191919] cursor-pointer"
                      >
                        بستن تیکت
                      </button>
                    )
                  )}
                </div>
              ))
            )}
          </div>

          <div className="lg:col-span-5 p-5 rounded-2xl border border-[#191919]/10 bg-white space-y-4">
            <h2 className="text-sm font-bold text-[#191919]">پایگاه دانش</h2>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute start-3 top-1/2 -translate-y-1/2 text-[#6B6B73]" />
              <input
                type="text"
                value={kbSearch}
                onChange={(e) => setKbSearch(e.target.value)}
                placeholder="جست‌وجوی پاسخ..."
                className="w-full min-h-[40px] ps-9 pe-3 py-2 rounded-xl border border-[#191919]/15 bg-[#FAFAF8] text-xs text-[#191919] focus:outline-none focus:border-[#191919]"
              />
            </div>
            <div className="divide-y divide-[#191919]/10 space-y-3">
              {kbResults.map((item, i) => (
                <div key={i} className="pt-3 first:pt-0 text-xs space-y-1">
                  <div className="font-semibold text-[#191919]">{pickText(item.q, 'fa')}</div>
                  <div className="text-[#4B4B52] leading-7">{pickText(item.a, 'fa')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
}
