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
    <section className="relative min-h-[92svh] lg:min-h-[100svh] flex flex-col justify-center pt-28 pb-14 sm:pt-36 sm:pb-16 overflow-hidden bg-[#F7FAFC] text-[#18212A] border-b border-[#18212A]/10">
      {/* Full-bleed crisp daylight architectural backdrop image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Airy directional white-to-transparent scrim so text stays sharp on RTL right and artwork shines on left */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#FFFFFF]/93 via-[#F7FAFC]/74 to-[#F7FAFC]/22" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 58% 55% at 80% 22%, rgba(255, 255, 255, 0.62), transparent 72%), radial-gradient(ellipse 50% 50% at 15% 78%, rgba(15, 94, 114, 0.10), transparent 72%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F6F8FA]/85 to-transparent" />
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
            <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-extrabold text-[#0F5E72]">
              <span className="h-[2px] w-7 rounded-full bg-[#0F5E72]" aria-hidden="true" />
              <span>{kicker}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.15rem] font-extrabold leading-[1.28] text-[#18212A]">
              {title}
            </h1>

            <p className="text-sm sm:text-[17px] leading-8 text-[#43505C] max-w-2xl">
              {subtitle}
            </p>

            {(actions || scrollTargetId) && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {actions}
                {scrollTargetId && (
                  <button
                    type="button"
                    onClick={scrollToSection}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#18212A]/15 bg-white/88 backdrop-blur-md px-5 text-xs sm:text-sm font-bold text-[#18212A] hover:border-[#0F5E72]/55 hover:text-[#0F5E72] hover:bg-white transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>{scrollLabel}</span>
                    <RiArrowDownLine className="h-4 w-4 text-[#0F5E72]" />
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
          <div className="mt-10 sm:mt-14 pt-6 border-t border-[#18212A]/12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlights.map((item, idx) => (
              <div
                key={item.label}
                className={`rounded-none ${
                  idx === 0 ? 'rounded-se-[22px]' : idx === 2 ? 'rounded-es-[22px]' : ''
                } border border-[#18212A]/12 border-t-2 border-t-[#0F5E72] bg-white/88 backdrop-blur-md px-5 py-4 shadow-2xs space-y-1`}
              >
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#0F5E72] tabular-nums">
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span className="h-px flex-1 bg-[#0F5E72]/22" aria-hidden="true" />
                </div>
                <div className="text-sm font-extrabold text-[#18212A]">{item.label}</div>
                <p className="text-xs leading-6 text-[#43505C]">{item.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
