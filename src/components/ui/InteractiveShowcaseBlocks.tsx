import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Calculator, ChevronLeft } from 'lucide-react';
import type { SpecializedWebCardItem } from '../../data/catalog';

export type TileTint = 'amber' | 'sky' | 'emerald' | 'violet' | 'stone';

const TINT_GRADIENT: Record<TileTint, string> = {
  amber: 'from-[#FFFFFF] via-[#F7FAFC]/92 to-[#EDF4F7]/86',
  sky: 'from-[#FBFDFE] via-[#F2F7FC]/92 to-[#E8F1FA]/85',
  emerald: 'from-[#FBFEFC] via-[#F1F9F4]/92 to-[#E7F5EC]/85',
  violet: 'from-[#FDFBFE] via-[#F6F2FC]/92 to-[#EFE8FA]/85',
  stone: 'from-[#FFFFFF] via-[#F6F8FA]/92 to-[#ECF1F5]/88',
};

interface InteractiveSpotlightTileProps {
  children: React.ReactNode;
  className?: string;
  shapeClassName?: string;
  backdropSrc?: string;
  accentColor?: string;
  tint?: TileTint;
}

/**
 * Tactile 21st.dev / Magic UI inspired light studio card:
 * pointer-tracked mineral teal sheen, subtle contextual background image,
 * soft category color scrim, and crisp slate hairline border with configurable architectural geometry.
 */
export const InteractiveSpotlightTile: React.FC<InteractiveSpotlightTileProps> = ({
  children,
  className = '',
  shapeClassName = 'rounded-none rounded-se-[34px]',
  backdropSrc,
  accentColor = 'rgba(15, 94, 114, 0.13)',
  tint = 'stone',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className={`group relative overflow-hidden ${shapeClassName} border border-[#18212A]/[0.14] bg-white shadow-[0_14px_38px_-18px_rgba(24,33,42,0.12)] hover:border-[#0F5E72]/50 hover:shadow-[0_22px_50px_-20px_rgba(15,94,114,0.20)] transition-all duration-300 ${className}`}
    >
      {/* Top Luminous Teal-to-Gold Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 z-20 h-[2px] bg-gradient-to-l from-transparent via-[#0F5E72]/75 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      {backdropSrc ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={backdropSrc}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-[0.22] group-hover:opacity-[0.30] group-hover:scale-[1.05] transition-all duration-500"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${TINT_GRADIENT[tint]}`} />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${TINT_GRADIENT[tint]} opacity-70`}
        />
      )}

      {/* Subtle architectural dot matrix on top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 opacity-[0.16]"
        style={{
          backgroundImage: 'radial-gradient(rgba(24,33,42,0.25) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          maskImage: 'linear-gradient(to bottom, black 10%, transparent 95%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 10%, transparent 95%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, ${accentColor}, transparent 72%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

interface SegmentedTabOption<T extends string> {
  id: T;
  label: string;
}

interface SegmentedTabsProps<T extends string> {
  options: ReadonlyArray<SegmentedTabOption<T>>;
  value: T;
  onChange: (value: T) => void;
  layoutId?: string;
  dir?: 'rtl' | 'ltr';
  className?: string;
}

/**
 * Crisp architectural segmented tabs with Motion layoutId spring indicator.
 */
export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId = 'edx-segmented-tab',
  dir,
  className = '',
}: SegmentedTabsProps<T>) {
  return (
    <div
      dir={dir}
      role="tablist"
      className={`inline-flex max-w-full flex-wrap items-center gap-1 rounded-none border border-[#18212A]/[0.14] bg-[#ECF1F5]/95 p-1.5 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 min-h-[38px] rounded-none px-3.5 sm:px-4 py-1.5 text-[11.5px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              active ? 'text-[#F8FAFC]' : 'text-[#43505C] hover:text-[#0F5E72]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-none bg-[#0F5E72] shadow-xs"
              />
            )}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

interface IndustryAccordionDeckProps {
  items: SpecializedWebCardItem[];
  icons: Record<string, React.ComponentType<{ className?: string }>>;
  pricingLinkMap: Record<string, string>;
  fallbackIcon: React.ComponentType<{ className?: string }>;
}

/**
 * Algorithmic Horizontal Expanding Accordion Deck (Desktop) + Clean Interactive Blade Accordion (Mobile/Tablet).
 */
export const IndustryAccordionDeck: React.FC<IndustryAccordionDeckProps> = ({
  items,
  icons,
  pricingLinkMap,
  fallbackIcon,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-4">
      {/* Desktop Interactive Expanding Accordion Strip (lg+) */}
      <div className="hidden lg:flex min-h-[500px] items-stretch gap-2 select-none">
        {items.map((card, idx) => {
          const isActive = idx === activeIndex;
          const Icon = icons[card.iconName] || fallbackIcon;
          const pricingType = pricingLinkMap[card.slug] || 'pt-corporate';

          return (
            <motion.div
              key={card.slug}
              layout
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              onClick={() => setActiveIndex(idx)}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              className={`relative overflow-hidden border transition-shadow duration-300 cursor-pointer flex ${
                isActive
                  ? 'flex-[6.4] rounded-none rounded-se-[38px] rounded-es-[24px] border-[#0F5E72]/50 bg-white shadow-[0_22px_50px_-22px_rgba(15,94,114,0.22)]'
                  : 'flex-[1] min-w-[78px] xl:min-w-[90px] rounded-none border-[#18212A]/14 bg-[#F2F6F9] hover:border-[#0F5E72]/55'
              }`}
            >
              {/* Subtle Ambient Background Image on Collapsed & Active Blade */}
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                  isActive ? 'opacity-[0.07] scale-100' : 'opacity-[0.28] scale-105'
                }`}
              />
              <div
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  isActive
                    ? 'bg-gradient-to-l from-white via-white/95 to-[#F7FAFC]/92'
                    : 'bg-gradient-to-t from-[#111E28]/92 via-[#192C3B]/65 to-[#EBF2F6]/75'
                }`}
              />

              {isActive ? (
                <motion.div
                  key={`open-${card.slug}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10 w-full grid grid-cols-12 gap-5 p-5 xl:p-6 items-center"
                >
                  <div className="col-span-7 flex flex-col justify-between gap-3 py-1">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-none rounded-ss-[14px] bg-[#0F5E72]/10 border border-[#0F5E72]/25 text-[#0F5E72] shrink-0">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-[#0F5E72]">
                            {card.accentLabel} · {String(idx + 1).padStart(2, '0')}
                          </div>
                          <h3 className="text-lg xl:text-xl font-extrabold text-[#18212A] leading-snug">
                            {card.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs font-semibold text-[#64717D]">{card.subtitle}</p>

                      <ul className="space-y-1.5 pt-0.5 text-[12.5px] xl:text-[13px] text-[#43505C]">
                        {card.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 leading-5.5">
                            <span className="h-1.5 w-1.5 bg-[#0F5E72] shrink-0 mt-2" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-nowrap items-center gap-2">
                      <Link
                        to={`/services/${card.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#F2AE00] hover:brightness-105 px-4 text-xs font-extrabold text-[#18212A] shadow-xs transition-all whitespace-nowrap shrink-0"
                      >
                        <span>مشاهده و سفارش</span>
                        <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                      <Link
                        to={`/pricing?type=${pricingType}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#18212A]/15 bg-white hover:border-[#0F5E72]/55 hover:text-[#0F5E72] px-3.5 text-xs font-bold text-[#18212A] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Calculator className="h-3.5 w-3.5 text-[#0F5E72] shrink-0" />
                        <span>هزینه تقریبی</span>
                      </Link>
                    </div>
                  </div>

                  <div className="col-span-5 h-full min-h-[340px] max-h-[430px] overflow-hidden rounded-none rounded-es-[28px] border border-[#18212A]/14 bg-[#ECF1F5] shadow-md">
                    <img
                      src={card.image}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </motion.div>
              ) : (
                <div className="relative z-10 w-full h-full flex flex-col items-center justify-between py-5 px-2 text-center">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-none bg-white/95 text-[#0F5E72] border border-[#18212A]/12 shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="h-4 w-4" />
                  </span>

                  <div className="w-full px-1 flex flex-col items-center gap-2">
                    <span className="h-0.5 w-5 bg-[#FFD43B]" aria-hidden="true" />
                    <div className="text-[11.5px] xl:text-[12px] font-extrabold text-white drop-shadow-[0_1px_5px_rgba(0,0,0,0.75)] leading-5 text-center">
                      {card.title}
                    </div>
                  </div>

                  <span className="font-mono text-[11px] font-bold text-[#7DD3FC] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Tablet & Mobile Smooth Expandable Accordion Stack */}
      <div className="lg:hidden space-y-2.5">
        {items.map((card, idx) => {
          const isOpen = idx === activeIndex;
          const Icon = icons[card.iconName] || fallbackIcon;
          const pricingType = pricingLinkMap[card.slug] || 'pt-corporate';

          return (
            <div
              key={card.slug}
              className={`rounded-none border overflow-hidden transition-colors ${
                isOpen
                  ? 'rounded-se-[22px] border-[#0F5E72]/50 bg-white shadow-sm'
                  : 'border-[#18212A]/12 bg-white/90'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-3 p-4 text-start cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border shrink-0 ${
                      isOpen
                        ? 'bg-[#0F5E72] border-[#0F5E72] text-white'
                        : 'bg-[#F2F6F9] border-[#18212A]/10 text-[#0F5E72]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#18212A] truncate">{card.title}</div>
                    <div className="text-xs text-[#64717D] truncate">{card.subtitle}</div>
                  </div>
                </div>
                <ChevronLeft
                  className={`h-4 w-4 text-[#64717D] shrink-0 transition-transform duration-200 ${
                    isOpen ? '-rotate-90 text-[#0F5E72]' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden border-t border-[#18212A]/[0.08]"
                  >
                    <div className="p-4 space-y-4">
                      <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#18212A]/10 bg-[#ECF1F5]">
                        <img
                          src={card.image}
                          alt={card.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#43505C]">
                        {card.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 leading-6">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0F5E72] shrink-0 mt-2" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/services/${card.slug}`}
                          className="flex-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#F2AE00] px-4 text-xs font-extrabold text-[#18212A]"
                        >
                          <span>مشاهده و سفارش</span>
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          to={`/pricing?type=${pricingType}`}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#18212A]/15 bg-[#F4F8FA] px-4 text-xs font-bold text-[#18212A]"
                        >
                          <Calculator className="h-3.5 w-3.5 text-[#0F5E72]" />
                          <span>هزینه تقریبی</span>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
