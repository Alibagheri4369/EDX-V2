import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { DEMO_PORTFOLIO, type PortfolioDemoItem } from '../data/catalog';
import { pickText, UI_COPY } from '../i18n/translations';
import { EdxGlassButton, EdxPrimaryButton } from '../components/ui/EdxButtons';
import { PageLandingHero } from '../components/ui/PageLandingHero';
import { EDX_ASSETS } from '../lib/assets';

const TABS = [
  { id: 'all', label: 'همه نمونه‌ها' },
  { id: 'ecommerce', label: 'فروشگاه ایرانی' },
  { id: 'medical', label: 'پزشکی و کلینیک' },
  { id: 'realestate', label: 'املاک و ساختمان' },
  { id: 'tourism', label: 'گردشگری و حقوقی' },
  { id: 'crm', label: 'CRM و سامانه' },
  { id: 'ai', label: 'هوش مصنوعی و n8n' },
] as const;

type PortfolioCat = (typeof TABS)[number]['id'];

export const PortfolioPage: React.FC = () => {
  const [category, setCategory] = useState<PortfolioCat>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<PortfolioDemoItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const items = DEMO_PORTFOLIO.filter((item) => {
    const matchCat = category === 'all' || item.category === category;
    const text = `${pickText(item.title, 'fa')} ${pickText(item.summary, 'fa')} ${item.techStack.join(' ')}`.toLowerCase();
    const matchQ = !query.trim() || text.includes(query.trim().toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="bg-[#FAF8F4] text-[#2D2824]">
      <PageLandingHero
        kicker="نمونه‌های نمایشی واقعی ایرانی · Demo"
        title="نمونه‌های طراحی و معماری مرجع کسب‌وکارهای ایرانی"
        subtitle="به‌جای انتشار نمونه‌کار یا آمار غیرواقعی، الگوهای طراحی و پیاده‌سازی برای فروشگاه‌های ایرانی، کلینیک‌های پزشکی، پورتال‌های املاک و ساختمان، گردشگری، حقوقی، CRM و اتوماسیون با برچسب واضح «نمونه نمایشی» قرار گرفته‌اند تا کیفیت طراحی و تجربه کاربری را پیش از سفارش بررسی کنید."
        image={EDX_ASSETS.heroLandingPortfolio}
        imageAlt="گالری نمونه‌های طراحی وب EDX"
        scrollTargetId="portfolio-catalog"
        scrollLabel="مشاهده گالری نمونه‌ها"
        actions={
          <EdxPrimaryButton to="/pricing" size="lg" pill>
            <span>محاسبه هزینه نمونه مشابه</span>
          </EdxPrimaryButton>
        }
        highlights={[
          { label: 'فروشگاه و پرداخت ریالی', desc: 'چیدمان سریع موبایل، فیلتر پیشرفته و درگاه بانکی.' },
          { label: 'کلینیک، املاک و مشاغل', desc: 'رزرو نوبت، جست‌وجوی فایل و فرم مشاوره اختصاصی.' },
          { label: 'شفافیت کامل Demo', desc: 'نمایش دقیق ساختار واقعی بدون ادعای آمار ساختگی.' },
        ]}
      />

      <div id="portfolio-catalog" className="mx-auto max-w-[1320px] px-5 pt-14 pb-24 sm:px-8 lg:px-10 space-y-12">

        {/* Filter Bar + Search */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between border-b border-[#2D2824]/10 pb-4">
          <div className="flex flex-wrap gap-6" role="tablist" aria-label="فیلتر نمونه‌ها">
            {TABS.map((t) => {
              const active = category === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(t.id)}
                  className={`relative pb-2 min-h-[40px] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'text-[#2D2824]' : 'text-[#766D64] hover:text-[#2D2824]'
                  }`}
                >
                  {t.label}
                  {active && (
                    <motion.span
                      layoutId="edx-port-tab"
                      className="absolute inset-x-0 -bottom-4 h-[2px] bg-[#B57D00]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 absolute top-1/2 -translate-y-1/2 start-3.5 text-[#766D64]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pickText(UI_COPY.common.search, 'fa')}
              className="w-full min-h-[44px] rounded-full border border-[#2D2824]/14 bg-white ps-10 pe-4 py-2 text-sm text-[#2D2824] placeholder:text-[#766D64] focus:outline-none focus:border-[#B57D00]"
            />
          </div>
        </div>

        {/* Alternating Case Spreads */}
        {items.length === 0 ? (
          <div className="rounded-2xl border border-[#2D2824]/10 bg-white p-12 text-center text-sm text-[#766D64]">
            موردی با فیلتر انتخاب‌شده یافت نشد.
          </div>
        ) : (
          <div className="divide-y divide-[#2D2824]/10 border-b border-[#2D2824]/10">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group w-full text-start py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center cursor-pointer"
              >
                <div
                  className={`lg:col-span-7 overflow-hidden rounded-2xl border border-[#2D2824]/10 bg-white aspect-[16/10] shadow-xs ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={item.image}
                    alt={pickText(item.title, 'fa')}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#766D64]">
                    <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                    <span>/</span>
                    <span>{pickText(item.industry, 'fa')}</span>
                    <span>·</span>
                    <span className="text-[#B57D00] font-semibold">
                      {pickText(UI_COPY.common.demoLabel, 'fa')}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2D2824] group-hover:text-[#B57D00] transition-colors">
                    {pickText(item.title, 'fa')}
                  </h2>
                  <p className="text-sm leading-8 text-[#534B44]">
                    {pickText(item.summary, 'fa')}
                  </p>
                  <div className="text-xs font-bold text-[#B57D00] pt-3 border-t border-[#2D2824]/10 flex items-center justify-between gap-2">
                    <span>بررسی ساختار و جزئیات این نمونه</span>
                    <ArrowUpRight className="h-4 w-4 text-[#B57D00] shrink-0" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Case Inspection Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D2824]/50 backdrop-blur-xs p-4"
              role="dialog"
              aria-modal="true"
              aria-label={pickText(selected.title, 'fa')}
            >
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white border border-[#2D2824]/12 shadow-2xl max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#2D2824]/10">
                  <div>
                    <div className="text-xs font-bold text-[#B57D00]">
                      {pickText(selected.industry, 'fa')} · {pickText(UI_COPY.common.demoLabel, 'fa')}
                    </div>
                    <h2 className="mt-1 text-2xl font-extrabold text-[#2D2824]">
                      {pickText(selected.title, 'fa')}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="بستن جزئیات نمونه"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2D2824]/14 text-[#2D2824] hover:bg-[#F4EFE6] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <img
                  src={selected.image}
                  alt={pickText(selected.title, 'fa')}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full rounded-2xl object-cover border border-[#2D2824]/10"
                />
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 text-sm border-t border-[#2D2824]/10 pt-5">
                  <div>
                    <h3 className="text-xs font-bold text-[#B57D00] mb-1.5">چالش</h3>
                    <p className="leading-8 text-[#534B44]">{pickText(selected.challenge, 'fa')}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#B57D00] mb-1.5">راهکار مهندسی</h3>
                    <p className="leading-8 text-[#534B44]">{pickText(selected.solution, 'fa')}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#2D2824]/10 pt-5">
                  <EdxGlassButton to="/contact" size="sm" pill onClick={() => setSelected(null)}>
                    <span>مشاوره طراحی مشابه</span>
                  </EdxGlassButton>
                  <EdxPrimaryButton to="/pricing" size="sm" pill onClick={() => setSelected(null)}>
                    <span>برآورد هزینه تقریبی مشابه</span>
                  </EdxPrimaryButton>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
