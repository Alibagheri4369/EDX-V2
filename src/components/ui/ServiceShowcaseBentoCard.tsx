import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Calculator } from 'lucide-react';
import type { ServiceItem } from '../../data/catalog';

interface CategoryVisualTheme {
  topHairline: string;
  spotlightRgba: string;
  borderGlowRgba: string;
  scrimStyle: string;
  iconBoxClass: string;
  accentTextClass: string;
  secondaryLinkClass: string;
  ambientGlowClass: string;
}

const CATEGORY_THEMES: Record<ServiceItem['category'], CategoryVisualTheme> = {
  web: {
    topHairline: 'from-transparent via-[#F5C542]/85 to-transparent',
    spotlightRgba: 'rgba(15, 94, 114, 0.22)',
    borderGlowRgba: 'rgba(245, 197, 66, 0.50)',
    scrimStyle:
      'linear-gradient(180deg, rgba(13,24,33,0.18) 0%, rgba(13,24,33,0.52) 38%, rgba(11,20,28,0.92) 68%, rgba(9,16,23,0.98) 100%)',
    iconBoxClass: 'bg-[#0F1E28]/72 border-[#F5C542]/45 text-[#FDE047]',
    accentTextClass: 'text-[#FDE047]',
    secondaryLinkClass: 'text-[#5EEAD4] hover:text-white',
    ambientGlowClass: 'from-[#0F5E72]/28 via-transparent to-transparent',
  },
  platform: {
    topHairline: 'from-transparent via-[#38BDF8]/85 to-transparent',
    spotlightRgba: 'rgba(56, 189, 248, 0.20)',
    borderGlowRgba: 'rgba(56, 189, 248, 0.55)',
    scrimStyle:
      'linear-gradient(180deg, rgba(12,21,34,0.20) 0%, rgba(12,22,36,0.54) 38%, rgba(9,17,28,0.93) 68%, rgba(7,13,22,0.98) 100%)',
    iconBoxClass: 'bg-[#0D1A2B]/72 border-[#38BDF8]/40 text-[#38BDF8]',
    accentTextClass: 'text-[#7DD3FC]',
    secondaryLinkClass: 'text-[#7DD3FC] hover:text-white',
    ambientGlowClass: 'from-[#0EA5E9]/25 via-transparent to-transparent',
  },
  ai: {
    topHairline: 'from-transparent via-[#C084FC]/85 to-transparent',
    spotlightRgba: 'rgba(192, 132, 252, 0.22)',
    borderGlowRgba: 'rgba(192, 132, 252, 0.58)',
    scrimStyle:
      'linear-gradient(180deg, rgba(22,16,38,0.20) 0%, rgba(22,16,38,0.55) 38%, rgba(16,12,29,0.93) 68%, rgba(12,9,22,0.98) 100%)',
    iconBoxClass: 'bg-[#17112A]/72 border-[#C084FC]/40 text-[#D8B4FE]',
    accentTextClass: 'text-[#D8B4FE]',
    secondaryLinkClass: 'text-[#D8B4FE] hover:text-white',
    ambientGlowClass: 'from-[#A855F7]/26 via-transparent to-transparent',
  },
  growth: {
    topHairline: 'from-transparent via-[#34D399]/85 to-transparent',
    spotlightRgba: 'rgba(52, 211, 153, 0.20)',
    borderGlowRgba: 'rgba(52, 211, 153, 0.55)',
    scrimStyle:
      'linear-gradient(180deg, rgba(11,26,21,0.20) 0%, rgba(11,26,21,0.54) 38%, rgba(8,20,16,0.93) 68%, rgba(6,15,12,0.98) 100%)',
    iconBoxClass: 'bg-[#0C211A]/72 border-[#34D399]/40 text-[#6EE7B7]',
    accentTextClass: 'text-[#6EE7B7]',
    secondaryLinkClass: 'text-[#6EE7B7] hover:text-white',
    ambientGlowClass: 'from-[#10B981]/24 via-transparent to-transparent',
  },
};

interface ServiceShowcaseBentoCardProps {
  service: ServiceItem;
  index: number;
  categoryLabel: string;
  Icon: React.ComponentType<{ className?: string }>;
  pricingType?: string;
  isFeatured?: boolean;
  showAudience?: boolean;
}

/**
 * Photo-Backed Frosted Bento Service Card (Aceternity / 21st.dev / Magic UI inspired):
 * - Vivid full-bleed background photograph with smooth scale transition
 * - Category-calibrated rich modern color scrim & luminous top hairline
 * - Pointer-tracked radial spotlight across surface and border
 * - Distinct asymmetric 2-col featured card layout vs sculpted 1-col bento cards across mobile, tablet & desktop
 */
export const ServiceShowcaseBentoCard: React.FC<ServiceShowcaseBentoCardProps> = ({
  service,
  index,
  categoryLabel,
  Icon,
  pricingType,
  isFeatured = false,
  showAudience = false,
}) => {
  const theme = CATEGORY_THEMES[service.category];
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const surfaceSpotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${theme.spotlightRgba}, transparent 72%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${theme.borderGlowRgba}, transparent 75%)`;

  const shapeClass = isFeatured
    ? 'rounded-none rounded-ss-[42px] rounded-ee-[42px]'
    : index % 3 === 0
      ? 'rounded-none rounded-se-[34px]'
      : index % 3 === 1
        ? 'rounded-none rounded-es-[34px]'
        : 'rounded-none edx-chamfer-corner';

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className={`group relative overflow-hidden ${shapeClass} border border-[#1E3342]/75 bg-[#111A22] text-[#F6F8FA] shadow-[0_22px_48px_-24px_rgba(10,20,30,0.55)] flex flex-col justify-between ${
        isFeatured
          ? 'md:col-span-2 lg:col-span-2 min-h-[340px] sm:min-h-[364px]'
          : 'min-h-[322px] sm:min-h-[348px]'
      }`}
    >
      {/* 1. Vivid Full-Bleed Atmospheric Background Photograph */}
      {service.image && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={service.image}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-[0.78] sm:opacity-[0.82] scale-[1.01] group-hover:scale-[1.08] group-hover:opacity-[0.92] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
          {/* Rich directional gradient ensuring vivid photo window at top + crisp high-contrast reading plane */}
          <div className="absolute inset-0" style={{ background: theme.scrimStyle }} />
          {/* Subtle modern category corner ambient tint */}
          <div
            className={`absolute -top-12 -end-12 h-48 w-48 rounded-full bg-gradient-to-br ${theme.ambientGlowClass} blur-2xl opacity-75`}
          />
        </div>
      )}

      {/* 2. Subtle Architectural Micro-Dot Matrix on Top Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 opacity-[0.14]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          maskImage: 'linear-gradient(to bottom, black 10%, transparent 95%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 10%, transparent 95%)',
        }}
      />

      {/* 3. Luminous Top Hairline Accent */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-8 top-0 h-[2px] bg-gradient-to-l ${theme.topHairline} z-20 opacity-85 group-hover:opacity-100 transition-opacity`}
      />

      {/* 4. Interactive Pointer-Tracked Spotlight Aura & Border Glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: surfaceSpotlight }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: borderSpotlight,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
        }}
      />

      {/* 5. Top Floating Header Strip Over Open Scenic Photo Band */}
      <div className="relative z-30 flex items-center justify-between gap-3 p-5 sm:p-6">
        <div className="inline-flex items-center gap-2.5 min-w-0">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-none border backdrop-blur-md shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-105 ${theme.iconBoxClass}`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-xs font-bold text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] truncate">
            {categoryLabel}
          </span>
        </div>

        <span
          className={`inline-flex h-8 min-w-[2.1rem] items-center justify-center rounded-none border border-white/22 bg-black/45 backdrop-blur-md px-2 font-mono text-xs font-extrabold tabular-nums ${theme.accentTextClass}`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* 6. Content Body & Frosted Glass Action Bar */}
      <div
        className={`relative z-30 mt-auto flex flex-col justify-between gap-5 px-5 pb-5 sm:px-6 sm:pb-6 ${
          isFeatured ? 'pt-2 sm:pt-3' : 'pt-12 sm:pt-14'
        }`}
      >
        {isFeatured && service.image ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-7 space-y-2.5">
              <h4 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                {service.title.fa}
              </h4>
              <p className="text-xs sm:text-sm leading-7 text-[#E2E8F0]">
                {service.shortDesc.fa}
              </p>
              <p className="text-xs leading-6 text-[#CBD5E1]">
                <strong className={`${theme.accentTextClass} font-bold`}>مناسب چه کسانی: </strong>
                {service.whoNeedsIt.fa}
              </p>
            </div>

            <div className="md:col-span-5 aspect-[16/10] overflow-hidden rounded-none border border-white/25 bg-black/30 shadow-lg backdrop-blur-xs">
              <img
                src={service.image}
                alt={service.title.fa}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <Link to={`/services/${service.slug}`} className="block">
              <h4 className="text-lg sm:text-[19px] font-extrabold text-white leading-snug group-hover:text-[#5EEAD4] transition-colors">
                {service.title.fa}
              </h4>
            </Link>
            <p className="text-xs sm:text-[13px] leading-6 text-[#E2E8F0] line-clamp-3">
              {service.shortDesc.fa}
            </p>
            {showAudience && (
              <p className="pt-1 text-[11.5px] leading-5.5 text-[#CBD5E1] line-clamp-2">
                <strong className={theme.accentTextClass}>مناسب: </strong>
                {service.whoNeedsIt.fa}
              </p>
            )}
          </div>
        )}

        {/* Crisp Action Bar */}
        <div className="pt-3.5 border-t border-white/14 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-2 text-[11.5px] sm:text-xs">
          {isFeatured ? (
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#E6A200] hover:brightness-105 px-4 text-xs font-extrabold text-[#18212A] shadow-xs transition-all whitespace-nowrap shrink-0"
            >
              <span>بررسی جزئیات و سفارش</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <Link
              to={`/services/${service.slug}`}
              className="inline-flex min-h-[38px] min-w-0 items-center gap-1.5 font-extrabold text-white hover:text-[#5EEAD4] transition-colors whitespace-nowrap"
            >
              <span className="truncate">بررسی جزئیات و سفارش</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}

          {pricingType ? (
            <Link
              to={`/pricing?type=${pricingType}`}
              className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 font-bold transition-colors whitespace-nowrap ${theme.secondaryLinkClass}`}
            >
              <Calculator className="h-3.5 w-3.5 shrink-0" />
              <span>هزینه تقریبی</span>
            </Link>
          ) : (
            <Link
              to="/contact"
              className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 font-bold transition-colors whitespace-nowrap ${theme.secondaryLinkClass}`}
            >
              <span>درخواست مشاوره</span>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};
