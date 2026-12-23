import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  RiArrowLeftLine,
  RiCalculatorLine,
  RiCheckDoubleLine,
  RiExternalLinkLine,
  RiEyeLine,
  RiGlobalLine,
} from 'react-icons/ri';
import type { PortfolioDemoItem } from '../../data/catalog';
import { EDX_ASSETS } from '../../lib/assets';

interface IranianPortfolioShowcaseProps {
  items: PortfolioDemoItem[];
  onSelectDemo: (demo: PortfolioDemoItem) => void;
}

const PORTFOLIO_ACCENTS: Record<
  string,
  { stageBg: string; beam: string; tag: string; solutionCard: string }
> = {
  ecommerce: {
    stageBg: 'from-[#F4FAF7] via-white to-[#F7F9FC]',
    beam: 'from-[#0F5E72] to-[#10B981]',
    tag: 'text-[#0F5E72]',
    solutionCard: 'border-[#0F5E72]/22 bg-[#F2F8FA]',
  },
  corporate: {
    stageBg: 'from-[#F8F5F0] via-white to-[#F4F7FA]',
    beam: 'from-[#7C5C38] to-[#0F5E72]',
    tag: 'text-[#6B4E2E]',
    solutionCard: 'border-[#8C6A43]/22 bg-[#FAF7F2]',
  },
  education: {
    stageBg: 'from-[#F1F6FC] via-white to-[#F8F9FC]',
    beam: 'from-[#1D4ED8] to-[#0F5E72]',
    tag: 'text-[#1E40AF]',
    solutionCard: 'border-[#1D4ED8]/22 bg-[#F2F6FD]',
  },
  medical: {
    stageBg: 'from-[#F5F8F4] via-white to-[#FBF8F3]',
    beam: 'from-[#3F624D] to-[#C89B3C]',
    tag: 'text-[#2F533D]',
    solutionCard: 'border-[#3F624D]/22 bg-[#F4F8F5]',
  },
  ai: {
    stageBg: 'from-[#F0F6FA] via-white to-[#F4F7FB]',
    beam: 'from-[#0F5E72] to-[#2563EB]',
    tag: 'text-[#0F5E72]',
    solutionCard: 'border-[#0F5E72]/22 bg-[#EFF6FA]',
  },
};

/**
 * Editorial Showcase Theater + Tactile Multi-Project Filmstrip Selector
 * Displays real EDX client projects with interactive Desktop/Mobile view switchers & live URLs.
 */
export const IranianPortfolioShowcase: React.FC<IranianPortfolioShowcaseProps> = ({
  items,
  onSelectDemo,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const current = items[activeIndex] || items[0];

  useEffect(() => {
    setActiveGalleryIdx(0);
  }, [activeIndex, current?.id]);

  if (!current) return null;

  const accent = PORTFOLIO_ACCENTS[current.category] || PORTFOLIO_ACCENTS.ecommerce;
  const gallery =
    current.gallery && current.gallery.length > 0
      ? current.gallery
      : [{ label: 'نمای اصلی پروژه', image: current.image }];
  const activeView = gallery[activeGalleryIdx] || gallery[0];

  return (
    <div className="space-y-6">
      {/* Main Featured Editorial Theater */}
      <div
        className={`relative rounded-none rounded-se-[36px] rounded-es-[18px] border border-[#18212A]/14 bg-gradient-to-br ${accent.stageBg} p-4 sm:p-6 lg:p-8 shadow-[0_24px_60px_-24px_rgba(24,33,42,0.14)] overflow-hidden transition-colors duration-300`}
      >
        <img
          src={EDX_ASSETS.heroPortfolioEdxGallery}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.15]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/92 via-white/88 to-[#F4F8FA]/84"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-l from-[#FDCF35] via-[#0F5E72] to-transparent"
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center"
          >
            {/* Large Sleek Showcase Browser Frame (7 Cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute -top-2 -start-2 h-full w-full bg-[#0F5E72]/14"
                />
                <div
                  onClick={() => onSelectDemo(current)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDemo(current);
                    }
                  }}
                  aria-label={`بازبینی جزئیات ${current.title.fa}`}
                  className="group relative rounded-none border border-[#18212A]/16 bg-white overflow-hidden shadow-md cursor-pointer"
                >
                  {/* Clean Minimalist Browser Frame Header */}
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#F2F6F9] border-b border-[#18212A]/12">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 bg-[#18212A]/25" />
                      <span className="h-2.5 w-2.5 bg-[#0F5E72]" />
                      <span className="h-2.5 w-2.5 bg-[#F2B200]" />
                    </div>
                    <span className="text-[11px] font-bold text-[#64717D] truncate">
                      {current.industry.fa}
                      {current.originLabel ? ` · ${current.originLabel}` : ''}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#0F5E72] tabular-nums">
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(items.length).padStart(2, '0')}
                    </span>
                  </div>

                  {/* High-Res Visual Frame (Video or Image) */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#141E26]">
                    {current.videoUrl ? (
                      <video
                        key={current.videoUrl}
                        src={current.videoUrl}
                        poster={activeView.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        controls
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`ویدیوی پیش‌نمایش ${current.title.fa}`}
                        className="h-full w-full object-cover object-center bg-[#141E26]"
                      />
                    ) : (
                      <>
                        <motion.img
                          key={activeView.image}
                          src={activeView.image}
                          alt={`${current.title.fa} — ${activeView.label}`}
                          initial={{ scale: 1.03, opacity: 0.72 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.4 }}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121D26]/65 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                          <span className="inline-flex items-center gap-1.5 rounded-none bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-[#18212A] shadow-sm">
                            <RiEyeLine className="h-4 w-4 text-[#0F5E72]" />
                            <span>بزرگ‌نمایی و بررسی</span>
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Multi-View Switcher (Desktop / Mobile / Full Page) when multiple mockups exist */}
              {gallery.length > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="text-[11px] font-bold text-[#64717D]">
                    انتخاب نمای پیش‌نمایش پروژه:
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {gallery.map((view, gIdx) => {
                      const activeV = gIdx === activeGalleryIdx;
                      return (
                        <button
                          key={view.label}
                          type="button"
                          onClick={() => setActiveGalleryIdx(gIdx)}
                          className={`px-3 py-1.5 rounded-none text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            activeV
                              ? 'bg-[#0F5E72] text-white shadow-xs'
                              : 'bg-white border border-[#18212A]/14 text-[#43505C] hover:border-[#0F5E72]/50 hover:text-[#0F5E72]'
                          }`}
                        >
                          {view.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Editorial Business Story & Outcomes Panel (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#64717D]">
                <span className={accent.tag}>{current.industry.fa}</span>
                {current.clientCredit && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#43505C]">{current.clientCredit}</span>
                  </>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-[1.65rem] font-extrabold text-[#18212A] leading-snug">
                {current.title.fa}
              </h3>

              <p className="text-xs sm:text-sm leading-7 text-[#43505C]">{current.summary.fa}</p>

              <div className="space-y-3 pt-1">
                <div className="rounded-none border border-[#18212A]/12 bg-white px-4 py-3 space-y-1">
                  <div className="text-[11px] font-bold text-[#64717D]">نیاز و هدف پروژه</div>
                  <p className="text-xs leading-6 text-[#43505C] line-clamp-2">
                    {current.challenge.fa}
                  </p>
                </div>

                <div className={`rounded-none rounded-es-[22px] border px-4 py-3 space-y-1 ${accent.solutionCard}`}>
                  <div className={`flex items-center gap-1.5 text-[11px] font-bold ${accent.tag}`}>
                    <RiCheckDoubleLine className="h-4 w-4 shrink-0" />
                    <span>اجرای اختصاصی تیم EDX</span>
                  </div>
                  <p className="text-xs leading-6 text-[#384652] line-clamp-2">
                    {current.solution.fa}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectDemo(current)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-none rounded-ss-[14px] rounded-ee-[14px] bg-[#FDCF35] hover:brightness-105 px-5 text-xs sm:text-sm font-extrabold text-[#12202B] shadow-xs transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>بررسی کامل پروژه</span>
                  <RiArrowLeftLine className="h-4 w-4" />
                </button>

                {current.liveUrl ? (
                  <a
                    href={current.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-none rounded-se-[12px] border border-[#0F5E72]/35 bg-[#ECF5F8] hover:bg-[#0F5E72] hover:text-white px-4 text-xs font-extrabold text-[#0F5E72] transition-colors whitespace-nowrap"
                  >
                    <RiGlobalLine className="h-4 w-4" />
                    <span>پیش‌نمایش زنده سایت</span>
                    <RiExternalLinkLine className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    to="/pricing"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-none rounded-se-[12px] border border-[#18212A]/15 bg-white hover:border-[#0F5E72]/55 hover:text-[#0F5E72] px-4 text-xs font-bold text-[#18212A] transition-colors whitespace-nowrap"
                  >
                    <RiCalculatorLine className="h-4 w-4 text-[#0F5E72]" />
                    <span>برآورد نمونه مشابه</span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sleek Interactive Filmstrip Selector Dock (4 columns × 2 rows on Desktop for 8 Projects) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={`group relative rounded-none rounded-ss-[18px] border p-2.5 text-start transition-all cursor-pointer flex items-center gap-2.5 overflow-hidden ${
                isActive
                  ? 'border-[#0F5E72] bg-[#14222C] text-[#F8FAFC] shadow-md'
                  : 'border-[#18212A]/12 bg-white hover:border-[#0F5E72]/50 hover:bg-[#F7FAFC] text-[#18212A]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="edx-portfolio-active-beam"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className={`pointer-events-none absolute inset-x-3 top-0 h-[2.5px] bg-gradient-to-l ${accent.beam}`}
                />
              )}

              <div className="h-12 w-16 rounded-none overflow-hidden bg-[#ECF1F5] shrink-0 border border-black/10">
                <img
                  src={item.image}
                  alt={item.title.fa}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div
                  className={`text-[10px] font-bold truncate ${
                    isActive ? 'text-[#5EEAD4]' : 'text-[#0F5E72]'
                  }`}
                >
                  {item.originLabel || item.industry.fa}
                </div>
                <div className="text-[11.5px] font-extrabold leading-4 line-clamp-2 mt-0.5">
                  {item.title.fa}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
