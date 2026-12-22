import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  RiArrowLeftLine,
  RiCalculatorLine,
  RiCheckDoubleLine,
  RiEyeLine,
  RiSparkling2Fill,
} from 'react-icons/ri';
import type { PortfolioDemoItem } from '../../data/catalog';

interface IranianPortfolioShowcaseProps {
  items: PortfolioDemoItem[];
  onSelectDemo: (demo: PortfolioDemoItem) => void;
}

/**
 * Asymmetric Editorial Showcase Theater + Tactile Filmstrip Selector
 * Replaces cluttered square card grids and omits developer tech-stack lists.
 */
export const IranianPortfolioShowcase: React.FC<IranianPortfolioShowcaseProps> = ({
  items,
  onSelectDemo,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = items[activeIndex] || items[0];

  if (!current) return null;

  return (
    <div className="space-y-6">
      {/* Main Featured Editorial Theater */}
      <div className="relative rounded-3xl border border-[#2D2824]/12 bg-gradient-to-br from-white via-[#FFFDF8] to-[#F6F1E7] p-4 sm:p-6 lg:p-8 shadow-[0_24px_60px_-24px_rgba(45,40,36,0.16)] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center"
          >
            {/* Large Sleek Showcase Browser Frame (7 Cols) */}
            <div className="lg:col-span-7">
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
                className="group relative rounded-2xl border border-[#2D2824]/12 bg-white overflow-hidden shadow-md cursor-pointer"
              >
                {/* Clean Minimalist Browser Frame Header */}
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#FAF7F0] border-b border-[#2D2824]/10">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2D2824]/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFC400]/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#2D2824]/15" />
                  </div>
                  <span className="text-[11px] font-bold text-[#766D64] truncate">
                    نمونه نمایشی · {current.industry.fa}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#B57D00] tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </span>
                </div>

                {/* High-Res Visual Frame */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F4EFE6]">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.title.fa}
                    initial={{ scale: 1.04, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.45 }}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1D1712]/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-[#2D2824] shadow-sm">
                      <RiEyeLine className="h-4 w-4 text-[#B57D00]" />
                      <span>بزرگ‌نمایی و بررسی</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Business Story & Outcomes Panel (5 Cols — Zero Tech-Stack Jargon) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#B57D00]">
                <RiSparkling2Fill className="h-4 w-4 text-[#FFC400]" />
                <span>{current.industry.fa} · نمونه نمایشی (Demo)</span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-[#2D2824] leading-snug">
                {current.title.fa}
              </h3>

              <p className="text-xs sm:text-sm leading-7 text-[#534B44]">{current.summary.fa}</p>

              <div className="space-y-3 pt-1">
                <div className="rounded-2xl border border-[#2D2824]/10 bg-white px-4 py-3 space-y-1">
                  <div className="text-[11px] font-bold text-[#B57D00]">نیاز کسب‌وکار</div>
                  <p className="text-xs leading-6 text-[#534B44] line-clamp-2">
                    {current.challenge.fa}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#FFC400]/35 bg-[#FFFDF6] px-4 py-3 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2D2824]">
                    <RiCheckDoubleLine className="h-4 w-4 text-[#B57D00]" />
                    <span>نتیجه و تجربه طراحی‌شده</span>
                  </div>
                  <p className="text-xs leading-6 text-[#4A423B] line-clamp-2">
                    {current.solution.fa}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectDemo(current)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#FFD633] via-[#FFC400] to-[#F2AE00] px-5 text-xs sm:text-sm font-extrabold text-[#2D2824] shadow-xs hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>بررسی جزئیات این نمونه</span>
                  <RiArrowLeftLine className="h-4 w-4" />
                </button>
                <Link
                  to="/pricing"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#2D2824]/15 bg-white hover:border-[#B57D00]/55 px-4 text-xs font-bold text-[#2D2824] transition-colors whitespace-nowrap"
                >
                  <RiCalculatorLine className="h-4 w-4 text-[#B57D00]" />
                  <span>برآورد نمونه مشابه</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sleek Interactive Filmstrip Selector Dock */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={`group relative rounded-2xl border p-2.5 text-start transition-all cursor-pointer flex items-center gap-2.5 overflow-hidden ${
                isActive
                  ? 'border-[#B57D00]/60 bg-[#2D2824] text-[#FAF8F4] shadow-md'
                  : 'border-[#2D2824]/10 bg-white hover:border-[#B57D00]/40 hover:bg-[#FFFDF7] text-[#2D2824]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="edx-portfolio-active-beam"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="pointer-events-none absolute inset-x-3 top-0 h-[2px] rounded-full bg-[#FFC400]"
                />
              )}

              <div className="h-11 w-14 rounded-xl overflow-hidden bg-[#F4EFE6] shrink-0 border border-black/10">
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
                    isActive ? 'text-[#FFD633]' : 'text-[#B57D00]'
                  }`}
                >
                  {item.industry.fa}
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
