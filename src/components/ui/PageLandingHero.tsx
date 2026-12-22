import React from 'react';
import { motion } from 'framer-motion';
import { RiArrowDownLine } from 'react-icons/ri';

export interface HeroHighlightItem {
  label: string;
  desc: string;
}

interface PageLandingHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt?: string;
  actions?: React.ReactNode;
  sideContent?: React.ReactNode;
  highlights?: HeroHighlightItem[];
  scrollTargetId?: string;
  scrollLabel?: string;
  breadcrumb?: React.ReactNode;
}

/**
 * Full-bleed bright white & golden-yellow architectural landing hero
 * for all sub-pages, merging seamlessly beneath the unscrolled transparent header.
 */
export const PageLandingHero: React.FC<PageLandingHeroProps> = ({
  kicker,
  title,
  subtitle,
  image,
  imageAlt = '',
  actions,
  sideContent,
  highlights,
  scrollTargetId,
  scrollLabel = 'مشاهده محتوای این بخش',
  breadcrumb,
}) => {
  const scrollToSection = () => {
    if (!scrollTargetId) return;
    const el = document.getElementById(scrollTargetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[76vh] sm:min-h-[82vh] lg:min-h-[88vh] flex flex-col justify-center pt-28 pb-14 sm:pt-36 sm:pb-16 overflow-hidden bg-[#FFFDF7] text-[#2D2824] border-b border-[#2D2824]/10">
      {/* Full-bleed bright architectural backdrop image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* High-key luminous white-ivory to warm-gold directional readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#FFFFFF]/92 via-[#FFFDF7]/78 to-[#FFF6D4]/42" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 55% at 78% 18%, rgba(255, 255, 255, 0.58), transparent 72%), radial-gradient(ellipse 50% 50% at 15% 78%, rgba(255, 212, 60, 0.18), transparent 72%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF8F4]/90 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {breadcrumb && <div className="mb-5">{breadcrumb}</div>}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`${sideContent ? 'lg:col-span-7' : 'lg:col-span-8'} space-y-5 sm:space-y-6`}
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-extrabold text-[#B57D00]">
              <span className="h-[2px] w-7 rounded-full bg-[#FFC400]" aria-hidden="true" />
              <span>{kicker}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.15rem] font-extrabold leading-[1.28] text-[#2D2824]">
              {title}
            </h1>

            <p className="text-sm sm:text-[17px] leading-8 text-[#4A423B] max-w-2xl">
              {subtitle}
            </p>

            {(actions || scrollTargetId) && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {actions}
                {scrollTargetId && (
                  <button
                    type="button"
                    onClick={scrollToSection}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#2D2824]/15 bg-white/85 backdrop-blur-md px-5 text-xs sm:text-sm font-bold text-[#2D2824] hover:border-[#B57D00]/55 hover:bg-white transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>{scrollLabel}</span>
                    <RiArrowDownLine className="h-4 w-4 text-[#B57D00]" />
                  </button>
                )}
              </div>
            )}
          </motion.div>

          {sideContent && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              {sideContent}
            </motion.div>
          )}
        </div>

        {highlights && highlights.length > 0 && (
          <div className="mt-10 sm:mt-14 pt-6 border-t border-[#2D2824]/12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#2D2824]/10 bg-white/82 backdrop-blur-md px-5 py-4 shadow-2xs space-y-1"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B57D00] tabular-nums">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span className="h-px flex-1 bg-[#2D2824]/10" aria-hidden="true" />
                </div>
                <div className="text-sm font-extrabold text-[#2D2824]">{item.label}</div>
                <p className="text-xs leading-6 text-[#534B44]">{item.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
