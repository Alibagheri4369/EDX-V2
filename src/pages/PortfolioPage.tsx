import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import { DEMO_PORTFOLIO, type PortfolioDemoItem } from '../data/catalog';
import { pickText, UI_COPY } from '../i18n/translations';
import { EdxPrimaryButton } from '../components/ui/EdxButtons';
import { PageLandingHero } from '../components/ui/PageLandingHero';
import { DemoInspectionDialog } from '../components/ui/EdxUiKit';
import { EDX_ASSETS } from '../lib/assets';

const TABS = [
  { id: 'all', label: 'همه پروژه‌ها' },
  { id: 'international', label: 'پروژه‌های بین‌المللی (هلند و یونان)' },
  { id: 'ecommerce', label: 'فروشگاه‌های اختصاصی' },
  { id: 'education', label: 'آموزش و پورتال‌ها' },
  { id: 'medical', label: 'زیبایی و کلینیک' },
  { id: 'ai', label: 'تکنولوژی و هوش مصنوعی' },
] as const;

type PortfolioCat = (typeof TABS)[number]['id'];

export const PortfolioPage: React.FC = () => {
  const [category, setCategory] = useState<PortfolioCat>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<PortfolioDemoItem | null>(null);

  const items = DEMO_PORTFOLIO.filter((item) => {
    const isIntl =
      item.originLabel?.includes('هلند') || item.originLabel?.includes('یونان') || false;
    const matchCat =
      category === 'all' ||
      (category === 'international' ? isIntl : item.category === category);
    const text = `${pickText(item.title, 'fa')} ${pickText(item.summary, 'fa')} ${item.originLabel || ''} ${item.clientCredit || ''}`.toLowerCase();
    const matchQ = !query.trim() || text.includes(query.trim().toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="bg-[#F6F8FA] text-[#18212A]">
      <PageLandingHero
        kicker="پروژه‌های اجراشده و نمونه‌کارهای واقعی تیم EDX"
        title="از فروشگاه‌های ۰ تا ۱۰۰ ایرانی تا پلتفرم‌های اختصاصی در هلند و یونان"
        subtitle="هر پروژه در EDX از صفر متناسب با هویت و هدف تجاری کارفرما طراحی و کدنویسی می‌شود. در این بخش می‌توانید نمونه‌کارهای واقعی استودیو در ایران و اروپا را همراه با نمای دسکتاپ، موبایل و پیش‌نمایش آنلاین بررسی کنید."
        image={EDX_ASSETS.heroPortfolioTopic}
        imageAlt="گالری نمونه‌کارهای طراحی و مهندسی وب EDX"
        scrollTargetId="portfolio-catalog"
        scrollLabel="مشاهده گالری پروژه‌ها"
        actions={
          <EdxPrimaryButton to="/pricing" size="lg" pill>
            <span>محاسبه هزینه پروژه مشابه</span>
          </EdxPrimaryButton>
        }
        highlights={[
          { label: 'پروژه‌های بین‌المللی', desc: 'WaveloT.tech و Klaproos در هلند و سالن زیبایی در یونان.' },
          { label: 'فروشگاه‌های تمام‌اختصاصی', desc: 'BexStore با سرور Node.js، پوشاک شیکان، پتشاپ مهر و لوازم یدکی تهران.' },
          { label: 'پورتال و آموزش آنلاین', desc: 'وب‌سایت آموزشگاه زبان پارسه با تعیین سطح هوشمند.' },
        ]}
      />

      <div id="portfolio-catalog" className="mx-auto max-w-[1320px] px-5 pt-14 pb-24 sm:px-8 lg:px-10 space-y-12">
        {/* Filter Bar + Search */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between border-b border-[#18212A]/10 pb-4">
          <div className="flex flex-wrap gap-5 sm:gap-6" role="tablist" aria-label="فیلتر پروژه‌ها">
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
                    active ? 'text-[#0F5E72]' : 'text-[#64717D] hover:text-[#18212A]'
                  }`}
                >
                  {t.label}
                  {active && (
                    <motion.span
                      layoutId="edx-port-tab"
                      className="absolute inset-x-0 -bottom-4 h-[2.5px] bg-[#0F5E72] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="h-4 w-4 absolute top-1/2 -translate-y-1/2 start-3.5 text-[#64717D]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pickText(UI_COPY.common.search, 'fa')}
              className="w-full min-h-[44px] rounded-none border border-[#18212A]/16 bg-white ps-10 pe-10 py-2 text-sm text-[#18212A] placeholder:text-[#64717D] focus:outline-none focus:border-[#0F5E72]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="پاک کردن جست‌وجو"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#64717D] hover:bg-[#ECF1F5] hover:text-[#18212A] absolute top-1/2 -translate-y-1/2 end-2 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Alternating Case Spreads */}
        {items.length === 0 ? (
          <div className="rounded-none border border-[#18212A]/10 bg-white p-12 text-center text-sm text-[#64717D]">
            پروژه‌ای با فیلتر انتخاب‌شده یافت نشد.
          </div>
        ) : (
          <div className="space-y-7">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className={`group relative overflow-hidden w-full text-start border border-[#18212A]/12 bg-white p-5 sm:p-7 shadow-[0_18px_45px_-24px_rgba(15,35,50,0.12)] hover:border-[#0F5E72]/45 hover:shadow-[0_24px_56px_-22px_rgba(15,94,114,0.18)] transition-all grid grid-cols-1 lg:grid-cols-12 gap-7 items-center ${
                  idx % 2 === 0
                    ? 'rounded-none rounded-se-[40px]'
                    : 'rounded-none rounded-es-[40px]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-l from-transparent via-[#0F5E72]/75 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"
                />
                <div
                  onClick={() => setSelected(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected(item);
                    }
                  }}
                  aria-label={`باز کردن گالری و جزئیات ${pickText(item.title, 'fa')}`}
                  className={`lg:col-span-7 relative overflow-hidden rounded-none border border-[#18212A]/12 bg-[#121E28] aspect-[16/10] cursor-pointer ${
                    idx % 2 === 1
                      ? 'lg:order-2 shadow-[-8px_8px_0_0_rgba(255,212,59,0.65)]'
                      : 'shadow-[8px_8px_0_0_rgba(15,94,114,0.18)]'
                  }`}
                >
                  {item.videoUrl ? (
                    <video
                      src={item.videoUrl}
                      poster={item.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`ویدیوی معرفی ${pickText(item.title, 'fa')}`}
                      className="h-full w-full object-cover bg-[#121E28]"
                    />
                  ) : (
                    <>
                      <img
                        src={item.image}
                        alt={pickText(item.title, 'fa')}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1820]/45 via-transparent to-transparent" />
                    </>
                  )}
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64717D]">
                    <span className="font-mono font-extrabold text-[#0F5E72] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pickText(item.industry, 'fa')}</span>
                    {item.videoUrl ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0F5E72] font-bold">ویدیوی معرفی زنده سایت</span>
                      </>
                    ) : (
                      item.gallery &&
                      item.gallery.length > 1 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#0F5E72] font-bold">
                            {item.gallery.length} نمای دسکتاپ و موبایل
                          </span>
                        </>
                      )
                    )}
                  </div>

                  <h2 className="text-2xl sm:text-[1.65rem] font-extrabold text-[#18212A] leading-snug">
                    {pickText(item.title, 'fa')}
                  </h2>

                  <p className="text-sm leading-8 text-[#43505C]">
                    {pickText(item.summary, 'fa')}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <div className="text-xs leading-6 text-[#43505C] border-t border-[#18212A]/[0.07] pt-3">
                      {item.highlights.join(' · ')}
                    </div>
                  )}

                  <div className="pt-3.5 border-t border-[#18212A]/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0F5E72] hover:text-[#18212A] transition-colors cursor-pointer"
                    >
                      <span>بررسی گالری و جزئیات پروژه</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-none bg-[#ECF5F8] text-[#0F5E72] group-hover:bg-[#0F5E72] group-hover:text-white transition-colors">
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </span>
                    </button>

                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F5E72] hover:underline whitespace-nowrap"
                      >
                        <span>باز کردن سایت زنده</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Case Inspection Modal (Radix Dialog) */}
        <DemoInspectionDialog
          demo={selected}
          onClose={() => setSelected(null)}
          galleryHref="/contact"
          galleryLabel="مشاوره طراحی مشابه"
        />
      </div>
    </div>
  );
};
