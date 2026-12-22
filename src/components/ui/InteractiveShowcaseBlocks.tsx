import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Calculator, ChevronLeft } from 'lucide-react';
import type { SpecializedWebCardItem } from '../../data/catalog';

export type TileTint = 'amber' | 'sky' | 'emerald' | 'violet' | 'stone';

const TINT_GRADIENT: Record<TileTint, string> = {
  amber: 'from-[#FFFDF8] via-[#FFF9EC]/90 to-[#FEF3D4]/85',
  sky: 'from-[#FBFDFE] via-[#F2F7FC]/92 to-[#E8F1FA]/85',
  emerald: 'from-[#FBFEFC] via-[#F1F9F4]/92 to-[#E7F5EC]/85',
  violet: 'from-[#FDFBFE] via-[#F6F2FC]/92 to-[#EFE8FA]/85',
  stone: 'from-[#FFFFFF] via-[#FAF7F1]/92 to-[#F4EFE6]/88',
};

interface InteractiveSpotlightTileProps {
  children: React.ReactNode;
  className?: string;
  backdropSrc?: string;
  accentColor?: string;
  tint?: TileTint;
}

/**
 * Tactile 21st.dev / Magic UI inspired light studio card:
 * pointer-tracked warm sheen, subtle contextual background image,
 * soft category color scrim, and warm Espresso-Graphite hairline border.
 */
export const InteractiveSpotlightTile: React.FC<InteractiveSpotlightTileProps> = ({
  children,
  className = '',
  backdropSrc,
  accentColor = 'rgba(255, 196, 0, 0.13)',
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
      className={`group relative overflow-hidden rounded-3xl border border-[#2D2824]/[0.10] bg-white shadow-[0_10px_30px_-16px_rgba(45,40,36,0.10)] hover:border-[#B57D00]/45 hover:shadow-[0_18px_42px_-18px_rgba(45,40,36,0.18)] transition-colors duration-300 ${className}`}
    >
      {backdropSrc ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={backdropSrc}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-[0.11] group-hover:opacity-[0.17] group-hover:scale-[1.04] transition-all duration-500"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${TINT_GRADIENT[tint]}`} />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${TINT_GRADIENT[tint]} opacity-55`}
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, ${accentColor}, transparent 70%)`,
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
 * Animated pill segmented tabs with Motion layoutId spring indicator.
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
      className={`inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl sm:rounded-full border border-[#2D2824]/[0.10] bg-[#F4EFE6]/90 p-1.5 ${className}`}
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
            className={`relative z-10 min-h-[38px] rounded-xl sm:rounded-full px-3.5 sm:px-4 py-1.5 text-[11.5px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              active ? 'text-[#FAF8F4]' : 'text-[#534B44] hover:text-[#2D2824]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-xl sm:rounded-full bg-[#36302B] shadow-xs"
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
 * Eliminates vertical card sprawl while highlighting every industry specialty with tailored visual proof.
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
      <div className="hidden lg:flex h-[468px] gap-2.5 select-none">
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
              className={`relative overflow-hidden rounded-3xl border transition-shadow duration-300 cursor-pointer flex ${
                isActive
                  ? 'flex-[5.8] border-[#B57D00]/45 bg-white shadow-[0_22px_50px_-22px_rgba(45,40,36,0.22)]'
                  : 'flex-[1] min-w-[86px] xl:min-w-[96px] border-[#2D2824]/12 bg-[#FAF8F4] hover:border-[#B57D00]/40 hover:bg-[#FFFDF8]'
              }`}
            >
              {/* Subtle Ambient Background Image on Collapsed & Active Blade */}
              <img
                src={card.image}
                alt={card.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                  isActive ? 'opacity-[0.10] scale-100' : 'opacity-[0.26] scale-105'
                }`}
              />
              <div
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  isActive
                    ? 'bg-gradient-to-l from-white via-white/95 to-[#FFFDF7]/92'
                    : 'bg-gradient-to-t from-[#241E19]/90 via-[#2D2620]/58 to-[#F4EFE6]/72'
                }`}
              />

              {isActive ? (
                <motion.div
                  key={`open-${card.slug}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10 w-full grid grid-cols-12 gap-5 p-6 xl:p-7 items-center"
                >
                  <div className="col-span-6 space-y-3.5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFC400]/22 border border-[#FFC400]/45 text-[#2D2824] shrink-0">
                        <Icon className="h-5 w-5 text-[#B57D00]" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#B57D00]">
                          {card.accentLabel} · {String(idx + 1).padStart(2, '0')}
                        </div>
                        <h3 className="text-lg xl:text-xl font-extrabold text-[#2D2824]">
                          {card.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs font-semibold text-[#766D64]">{card.subtitle}</p>

                    <ul className="space-y-2 pt-1 text-[12.5px] xl:text-[13px] text-[#534B44]">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 leading-6">
                          <span className="h-2 w-2 rounded-full bg-[#FFC400] border border-[#B57D00] shrink-0 mt-2" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2.5 flex flex-wrap items-center gap-2">
                      <Link
                        to={`/services/${card.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] hover:brightness-105 px-4 text-xs font-extrabold text-[#2D2824] shadow-xs transition-all whitespace-nowrap shrink-0"
                      >
                        <span>مشاهده و سفارش</span>
                        <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                      <Link
                        to={`/pricing?type=${pricingType}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#2D2824]/15 bg-white hover:border-[#B57D00]/55 px-3.5 text-xs font-bold text-[#2D2824] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Calculator className="h-3.5 w-3.5 text-[#B57D00] shrink-0" />
                        <span>هزینه تقریبی</span>
                      </Link>
                    </div>
                  </div>

                  <div className="col-span-6 h-full max-h-[372px] overflow-hidden rounded-2xl border border-[#2D2824]/12 bg-[#F4EFE6] shadow-md">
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
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/94 text-[#2D2824] border border-[#2D2824]/10 shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="h-4 w-4 text-[#B57D00]" />
                  </span>

                  <div className="w-full px-1 flex flex-col items-center gap-2">
                    <span className="h-0.5 w-5 rounded-full bg-[#FFC400]/80" aria-hidden="true" />
                    <div className="text-[11.5px] xl:text-[12px] font-extrabold text-white drop-shadow-[0_1px_5px_rgba(0,0,0,0.75)] leading-5 text-center">
                      {card.title}
                    </div>
                  </div>

                  <span className="font-mono text-[11px] font-bold text-[#FFD633] tabular-nums">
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
              className={`rounded-2xl border overflow-hidden transition-colors ${
                isOpen
                  ? 'border-[#B57D00]/45 bg-white shadow-sm'
                  : 'border-[#2D2824]/10 bg-white/85'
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
                        ? 'bg-[#FFC400]/22 border-[#FFC400]/50 text-[#2D2824]'
                        : 'bg-[#FAF8F4] border-[#2D2824]/10 text-[#534B44]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5 text-[#B57D00]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold text-[#2D2824] truncate">{card.title}</div>
                    <div className="text-xs text-[#766D64] truncate">{card.subtitle}</div>
                  </div>
                </div>
                <ChevronLeft
                  className={`h-4 w-4 text-[#766D64] shrink-0 transition-transform duration-200 ${
                    isOpen ? '-rotate-90 text-[#B57D00]' : ''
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
                    className="overflow-hidden border-t border-[#2D2824]/[0.08]"
                  >
                    <div className="p-4 space-y-4">
                      <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#2D2824]/10 bg-[#F4EFE6]">
                        <img
                          src={card.image}
                          alt={card.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#534B44]">
                        {card.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 leading-6">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#B57D00] shrink-0 mt-2" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/services/${card.slug}`}
                          className="flex-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-l from-[#FFD633] to-[#F5B000] px-4 text-xs font-extrabold text-[#2D2824]"
                        >
                          <span>مشاهده و سفارش</span>
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          to={`/pricing?type=${pricingType}`}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#2D2824]/15 bg-[#FAF8F4] px-4 text-xs font-bold text-[#2D2824]"
                        >
                          <Calculator className="h-3.5 w-3.5 text-[#B57D00]" />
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
