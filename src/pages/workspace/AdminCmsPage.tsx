import React, { useCallback, useEffect, useState } from 'react';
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
  setDoc,
} from 'firebase/firestore';
import { CheckCircle2, Database, Plus, Save, Trash2 } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useApp } from '../../context/AppContext';
import { db } from '../../lib/firebase';
import { handleFirestoreError, OperationType } from '../../lib/firestoreError';
import {
  DEFAULT_PRICING_CONFIG,
  formatCurrency,
  type CurrencyCode,
  type PricingOption,
} from '../../utils/pricingEngine';

interface CmsItemDoc {
  id: string;
  type: 'service' | 'portfolio' | 'product' | 'academy' | 'faq' | 'team' | 'kb' | 'testimonial';
  slug: string;
  titleFa?: string;
  titleEn?: string;
  titleDe?: string;
  summaryFa?: string;
  summaryEn?: string;
  status: 'published' | 'coming_soon' | 'draft' | 'demo';
}

interface InboxEntry {
  id: string;
  collectionName: string;
  title: string;
  subtitle: string;
  meta: string;
}

const CMS_TYPE_FA: Record<CmsItemDoc['type'], string> = {
  testimonial: 'نظر واقعی مشتری',
  service: 'خدمت',
  portfolio: 'نمونه‌کار',
  product: 'محصول',
  academy: 'دوره آکادمی',
  faq: 'پرسش متداول',
  team: 'عضو تیم',
  kb: 'مقاله دانشنامه',
};

const CMS_STATUS_FA: Record<CmsItemDoc['status'], string> = {
  published: 'منتشرشده',
  coming_soon: 'به‌زودی',
  demo: 'نمونه نمایشی',
  draft: 'پیش‌نویس',
};

const INPUT_CLASS =
  'min-h-[40px] px-3 py-2 rounded-xl border border-[#191919]/15 bg-white text-xs text-[#191919] placeholder:text-[#6B6B73]/70 focus:outline-none focus:border-[#191919]';

export default function AdminCmsPage() {
  const { isAdmin, pricingConfig, refreshPricingConfig } = useApp();
  const [tab, setTab] = useState<'pricing' | 'cms' | 'inbox'>('pricing');

  // Pricing CMS draft (Toman-only controls; existing currencyRates preserved transparently in Firestore)
  const [extraPagePrice, setExtraPagePrice] = useState(
    String(pricingConfig.pricePerExtraPageToman)
  );
  const [extraLangPercent, setExtraLangPercent] = useState(
    String(pricingConfig.pricePerExtraLanguagePercent)
  );
  const [optionsDraft, setOptionsDraft] = useState<PricingOption[]>(pricingConfig.options);
  const [savingPricing, setSavingPricing] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // CMS items
  const [cmsItems, setCmsItems] = useState<CmsItemDoc[]>([]);
  const [newType, setNewType] = useState<CmsItemDoc['type']>('testimonial');
  const [newSlug, setNewSlug] = useState('');
  const [newTitleFa, setNewTitleFa] = useState('');
  const [newSummaryFa, setNewSummaryFa] = useState('');
  const [newStatus, setNewStatus] = useState<CmsItemDoc['status']>('published');

  // Inbox submissions
  const [inboxItems, setInboxItems] = useState<InboxEntry[]>([]);
  const [loadingInbox, setLoadingInbox] = useState(false);

  useEffect(() => {
    setExtraPagePrice(String(pricingConfig.pricePerExtraPageToman));
    setExtraLangPercent(String(pricingConfig.pricePerExtraLanguagePercent));
    setOptionsDraft(pricingConfig.options);
  }, [pricingConfig]);

  const loadCms = useCallback(async () => {
    if (!isAdmin) return;
    const snap = await getDocs(query(collection(db, 'cms_items'), limit(80)));
    setCmsItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CmsItemDoc, 'id'>) })));
  }, [isAdmin]);

  const loadInbox = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingInbox(true);
    try {
      const [msgSnap, consSnap, waitSnap, acadSnap, reqSnap] = await Promise.all([
        getDocs(query(collection(db, 'contact_messages'), orderBy('createdAt', 'desc'), limit(25))),
        getDocs(query(collection(db, 'consultations'), orderBy('createdAt', 'desc'), limit(25))),
        getDocs(query(collection(db, 'product_waitlist'), orderBy('createdAt', 'desc'), limit(25))),
        getDocs(query(collection(db, 'academy_inquiries'), orderBy('createdAt', 'desc'), limit(25))),
        getDocs(query(collection(db, 'pricing_requests'), orderBy('createdAt', 'desc'), limit(25))),
      ]);

      const merged: InboxEntry[] = [
        ...reqSnap.docs.map((d) => {
          const data = d.data();
          const cur: CurrencyCode =
            data.currency === 'USD' || data.currency === 'EUR' ? data.currency : 'TOMAN';
          return {
            id: `req-${d.id}`,
            collectionName: 'درخواست برآورد',
            title: `${data.trackingCode || ''} · ${data.fullName || ''}`,
            subtitle: `${data.email || ''} · ${data.projectType || ''}`,
            meta: `${formatCurrency(Number(data.estimatedMin) || 0, cur)} تا ${formatCurrency(
              Number(data.estimatedMax) || 0,
              cur
            )}`,
          };
        }),
        ...msgSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: `msg-${d.id}`,
            collectionName: 'پیام تماس',
            title: `${data.subject || ''} · ${data.fullName || ''}`,
            subtitle: data.email || '',
            meta: data.message || '',
          };
        }),
        ...consSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: `cons-${d.id}`,
            collectionName: 'مشاوره فنی',
            title: `${data.topic || ''} · ${data.fullName || ''}`,
            subtitle: data.email || '',
            meta: `${data.date || ''} ${data.slot || ''}`,
          };
        }),
        ...waitSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: `wait-${d.id}`,
            collectionName: 'لیست انتظار محصول',
            title: data.productSlug || '',
            subtitle: data.email || '',
            meta: data.name || '',
          };
        }),
        ...acadSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: `acad-${d.id}`,
            collectionName: 'استعلام آکادمی',
            title: `${data.courseSlug || ''} · ${data.fullName || ''}`,
            subtitle: data.email || '',
            meta: data.message || '',
          };
        }),
      ];
      setInboxItems(merged);
    } finally {
      setLoadingInbox(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (tab === 'cms') void loadCms();
    if (tab === 'inbox') void loadInbox();
  }, [tab, loadCms, loadInbox]);

  const savePricingConfig = async (useDefaults = false) => {
    setSavingPricing(true);
    setSavedNotice(null);
    try {
      const payload = useDefaults
        ? {
            currencyRates: DEFAULT_PRICING_CONFIG.currencyRates,
            baseMultipliers: {
              pricePerExtraPageToman: DEFAULT_PRICING_CONFIG.pricePerExtraPageToman,
              pricePerExtraLanguagePercent: DEFAULT_PRICING_CONFIG.pricePerExtraLanguagePercent,
            },
            options: DEFAULT_PRICING_CONFIG.options,
            discountCodes: DEFAULT_PRICING_CONFIG.discountCodes,
            updatedAt: serverTimestamp(),
          }
        : {
            // Preserve existing currencyRates transparently so Firestore rules/historical schema remain intact
            currencyRates: pricingConfig.currencyRates,
            baseMultipliers: {
              pricePerExtraPageToman: Math.max(0, Number(extraPagePrice) || 0),
              pricePerExtraLanguagePercent: Math.max(0, Number(extraLangPercent) || 0),
            },
            options: optionsDraft,
            discountCodes: pricingConfig.discountCodes,
            updatedAt: serverTimestamp(),
          };

      await setDoc(doc(db, 'pricing_config', 'default'), payload);
      await refreshPricingConfig();
      setSavedNotice(
        'تنظیمات تعرفه تومانی ذخیره شد و بلافاصله روی صفحه محاسبه هزینه اعمال می‌شود.'
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'pricing_config/default');
    } finally {
      setSavingPricing(false);
    }
  };

  const handleOptionPriceChange = (id: string, value: string) => {
    const num = Math.max(0, Number(value) || 0);
    setOptionsDraft((prev) =>
      prev.map((opt) => (opt.id === id ? { ...opt, priceToman: num } : opt))
    );
  };

  const handleCreateCmsItem = async (e: React.FormEvent) => {
    e.preventDefault();
    const safeSlug = newSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!safeSlug) return;
    try {
      await addDoc(collection(db, 'cms_items'), {
        type: newType,
        slug: safeSlug,
        ...(newTitleFa.trim() ? { titleFa: newTitleFa.trim().slice(0, 200) } : {}),
        ...(newSummaryFa.trim() ? { summaryFa: newSummaryFa.trim().slice(0, 1200) } : {}),
        status: newStatus,
        updatedAt: serverTimestamp(),
      });
      setNewSlug('');
      setNewTitleFa('');
      setNewSummaryFa('');
      await loadCms();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'cms_items');
    }
  };

  const handleDeleteCms = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'cms_items', id));
      setCmsItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `cms_items/${id}`);
    }
  };

  return (
    <WorkspaceLayout title="مدیریت سیستم، تعرفه‌ها و CMS" requireAdmin>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex border border-[#191919]/12 rounded-xl p-1 bg-white">
            {(
              [
                { id: 'pricing', label: 'تعرفه‌ها' },
                { id: 'cms', label: 'مدیریت محتوا' },
                { id: 'inbox', label: 'صندوق ورودی' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`min-h-[36px] px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  tab === t.id ? 'bg-[#191919] text-white' : 'text-[#4B4B52] hover:text-[#191919]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          {tab === 'pricing' && (
            <button
              type="button"
              disabled={savingPricing}
              onClick={() => void savePricingConfig(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 rounded-full border border-[#191919]/15 bg-white text-xs font-medium text-[#191919] hover:border-[#191919] cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>بازگردانی به تعرفه پیش‌فرض</span>
            </button>
          )}
        </div>

        {savedNotice && (
          <div className="p-3.5 rounded-xl border border-emerald-600/30 bg-emerald-50 text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{savedNotice}</span>
          </div>
        )}

        {tab === 'pricing' && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl border border-[#191919]/10 bg-white grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-xs block">
                <span className="text-[#4B4B52]">هزینه هر صفحه اضافه (تومان)</span>
                <input
                  type="number"
                  value={extraPagePrice}
                  onChange={(e) => setExtraPagePrice(e.target.value)}
                  className={`w-full tabular-nums ${INPUT_CLASS}`}
                />
              </label>
              <label className="space-y-1.5 text-xs block">
                <span className="text-[#4B4B52]">درصد افزایش برای هر زبان اضافه (٪)</span>
                <input
                  type="number"
                  value={extraLangPercent}
                  onChange={(e) => setExtraLangPercent(e.target.value)}
                  className={`w-full tabular-nums ${INPUT_CLASS}`}
                />
              </label>
            </div>

            <div className="rounded-2xl border border-[#191919]/10 bg-white overflow-hidden">
              <div className="p-4 border-b border-[#191919]/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-bold text-[#191919]">گزینه‌های موتور برآورد (تومان)</span>
                <button
                  type="button"
                  disabled={savingPricing}
                  onClick={() => void savePricingConfig(false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 px-5 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer hover:bg-[#2B2B30]"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingPricing ? 'در حال ذخیره...' : 'ذخیره تغییرات'}</span>
                </button>
              </div>
              <div className="max-h-[440px] overflow-y-auto divide-y divide-[#191919]/[0.06]">
                {optionsDraft.map((opt) => (
                  <div
                    key={opt.id}
                    className="px-4 py-3 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-medium text-[#191919] truncate">{opt.labelFa}</div>
                      <div className="text-[11px] font-mono text-[#6B6B73]" dir="ltr">
                        {opt.step} · {opt.id}
                      </div>
                    </div>
                    <input
                      type="number"
                      min={0}
                      value={opt.priceToman}
                      onChange={(e) => handleOptionPriceChange(opt.id, e.target.value)}
                      className="w-36 min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#191919]/15 bg-[#FAFAF8] text-[#191919] text-end tabular-nums"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'cms' && (
          <div className="space-y-6">
            <form
              onSubmit={handleCreateCmsItem}
              className="p-5 rounded-2xl border border-[#191919]/10 bg-white grid grid-cols-1 sm:grid-cols-3 gap-3"
            >
              <select value={newType} onChange={(e) => setNewType(e.target.value as CmsItemDoc['type'])} className={INPUT_CLASS}>
                <option value="testimonial">نظر واقعی مشتری</option>
                <option value="service">خدمت</option>
                <option value="portfolio">نمونه‌کار</option>
                <option value="product">محصول</option>
                <option value="academy">دوره آکادمی</option>
                <option value="faq">پرسش متداول</option>
                <option value="team">عضو تیم</option>
                <option value="kb">مقاله دانشنامه</option>
              </select>
              <input required dir="ltr" placeholder="slug-id (مثلاً client-review-1)" value={newSlug} onChange={(e) => setNewSlug(e.target.value)} className={INPUT_CLASS} />
              <select value={newStatus} onChange={(e) => setNewStatus(e.target.value as CmsItemDoc['status'])} className={INPUT_CLASS}>
                <option value="published">منتشرشده</option>
                <option value="coming_soon">به‌زودی</option>
                <option value="demo">نمونه نمایشی</option>
                <option value="draft">پیش‌نویس</option>
              </select>
              <input placeholder="عنوان (فارسی)" value={newTitleFa} onChange={(e) => setNewTitleFa(e.target.value)} className={INPUT_CLASS} />
              <input placeholder="خلاصه / متن (فارسی)" value={newSummaryFa} onChange={(e) => setNewSummaryFa(e.target.value)} className={`sm:col-span-2 ${INPUT_CLASS}`} />
              <button type="submit" className="inline-flex min-h-[40px] items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-[#191919] text-white text-xs font-bold cursor-pointer sm:w-fit hover:bg-[#2B2B30]">
                <Plus className="w-3.5 h-3.5" />
                <span>افزودن آیتم CMS</span>
              </button>
            </form>

            <div className="rounded-2xl border border-[#191919]/10 bg-white divide-y divide-[#191919]/[0.06]">
              {cmsItems.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#6B6B73]">
                  هنوز محتوای سفارشی ثبت نشده است.
                </div>
              ) : (
                cmsItems.map((item) => (
                  <div key={item.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <div className="font-semibold text-[#191919]">
                        {item.titleFa || item.titleEn || item.slug}
                      </div>
                      <div className="text-[#6B6B73] mt-0.5">
                        {CMS_TYPE_FA[item.type]} · {item.slug} · {CMS_STATUS_FA[item.status]}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteCms(item.id)}
                      aria-label="حذف آیتم"
                      className="p-2 text-[#6B6B73] hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === 'inbox' && (
          <div className="rounded-2xl border border-[#191919]/10 bg-white divide-y divide-[#191919]/[0.06]">
            {loadingInbox ? (
              <div className="p-8 text-center text-xs text-[#6B6B73]">
                در حال بارگذاری ورودی‌ها...
              </div>
            ) : inboxItems.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#6B6B73]">
                هنوز هیچ فرم یا درخواستی ثبت نشده است.
              </div>
            ) : (
              inboxItems.map((entry) => (
                <div key={entry.id} className="p-4 text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#191919]">{entry.title}</span>
                    <span className="text-[11px] font-semibold text-[#0F5E72]">
                      {entry.collectionName}
                    </span>
                  </div>
                  <div className="text-[#6B6B73]" dir="ltr">
                    {entry.subtitle}
                  </div>
                  {entry.meta && <div className="text-[#4B4B52] truncate">{entry.meta}</div>}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </WorkspaceLayout>
  );
}
