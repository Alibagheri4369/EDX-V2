import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import {
  ArrowLeft,
  Building2,
  Calculator,
  Check,
  Globe,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import { EDX_ASSETS } from '../../lib/assets';

export interface MobileStickyServiceItem {
  slug: string;
  pricingType: string;
  title: string;
  categoryBadge: string;
  subtitle: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const MOBILE_STICKY_SERVICES: MobileStickyServiceItem[] = [
  {
    slug: 'corporate-websites',
    pricingType: 'pt-corporate',
    title: 'طراحی سایت شرکتی',
    categoryBadge: 'سازمانی و B2B',
    subtitle: 'برندسازی رسمی و جذب سرنخ B2B',
    bullets: [
      'ظاهر مدرن و متناسب با هویت سازمان',
      'معرفی شفاف خدمات و ساختار استعلام قیمت',
      'چندزبانه (فارسی، انگلیسی، آلمانی)',
      'سئو فنی پایه و اتصال به CRM',
    ],
    image: EDX_ASSETS.corporateWeb,
    imageAlt: 'پیش‌نمایش طراحی سایت شرکتی اختصاصی EDX',
    Icon: Building2,
  },
  {
    slug: 'ecommerce',
    pricingType: 'pt-ecommerce',
    title: 'طراحی سایت فروشگاهی',
    categoryBadge: 'فروش آنلاین',
    subtitle: 'فروش آنلاین سریع و بهینه موبایل',
    bullets: [
      'فروشگاه کاملاً ریسپانسیو و سبد خرید روان',
      'مدیریت محصولات متغیر، موجودی و تخفیف',
      'اتصال مستقیم درگاه پرداخت و گزارش فروش',
    ],
    image: EDX_ASSETS.irEcommerceWeb,
    imageAlt: 'پیش‌نمایش طراحی سایت فروشگاهی اختصاصی EDX',
    Icon: ShoppingBag,
  },
  {
    slug: 'personal-websites',
    pricingType: 'pt-personal',
    title: 'طراحی سایت شخصی',
    categoryBadge: 'برند فردی',
    subtitle: 'برند فردی، رزومه و نمایش دستاوردها',
    bullets: [
      'صفحه معرفی، رزومه و گالری نمونه‌کارها',
      'بخش انتشار مقالات و سئو نام برند شخصی',
      'فرم مستقیم رزرو مشاوره آنلاین',
    ],
    image: EDX_ASSETS.studioTeam,
    imageAlt: 'پیش‌نمایش طراحی سایت شخصی و برند فردی EDX',
    Icon: UserCheck,
  },
  {
    slug: 'wordpress-websites',
    pricingType: 'pt-wordpress',
    title: 'طراحی سایت با وردپرس',
    categoryBadge: 'وردپرس بهینه',
    subtitle: 'توسعه سریع، مدیریت آسان و سئو پذیر',
    bullets: [
      'طراحی سبک بدون افزونه‌های اضافه و کند',
      'ساختار استاندارد سئو و مدیریت آسان محتوا',
      'امکان راه‌اندازی فروشگاه ووکامرس و بکاپ خودکار',
    ],
    image: EDX_ASSETS.mobilePwa,
    imageAlt: 'پیش‌نمایش طراحی سایت وردپرسی بهینه EDX',
    Icon: Globe,
  },
];

export const MobileStickyServices: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const cards = cardRefs.current;
    if (cards.some(Boolean)) {
      const focalY = 330;
      let closestIdx = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((cardEl, idx) => {
        if (!cardEl) return;
        const rect = cardEl.getBoundingClientRect();
        const cardAnchor = rect.top + rect.height * 0.35;
        const distance = Math.abs(cardAnchor - focalY);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
      return;
    }

    const fallbackIdx = Math.min(
      MOBILE_STICKY_SERVICES.length - 1,
      Math.max(0, Math.floor(latest * MOBILE_STICKY_SERVICES.length))
    );
    setActiveIndex(fallbackIdx);
  });

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    const targetCard = cardRefs.current[idx];
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeItem = MOBILE_STICKY_SERVICES[activeIndex] || MOBILE_STICKY_SERVICES[0];

  return (
    <div
      ref={containerRef}
      dir="rtl"
      className="relative pb-24"
    >
      {/* Sticky Top Visual Preview Container (Positioned Safely Below Floating Mobile Header) */}
      <div className="sticky top-20 z-20 -mx-1 px-1 pt-1 pb-3 bg-gradient-to-b from-white via-white/95 to-transparent">
        <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-[#1A1A1A]/12 bg-[#111111] shadow-[0_18px_40px_-18px_rgba(17,17,17,0.28)]">
          {/* Pre-mounted Layered Images for 60fps Zero-Layout-Shift Crossfade */}
          {MOBILE_STICKY_SERVICES.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <motion.div
                key={item.slug}
                initial={false}
                animate={{
                  opacity: isCurrent ? 1 : 0,
                  scale: isCurrent ? 1 : 1.04,
                }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 will-change-transform"
                style={{ pointerEvents: isCurrent ? 'auto' : 'none' }}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            );
          })}

          {/* Contrast Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/92 via-[#111111]/35 to-[#111111]/20"
          />

          {/* Top Bar Inside Sticky Preview: Active Category Tag + Step Progress Dots */}
          <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
            <motion.span
              key={activeItem.categoryBadge}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFC107] px-2.5 py-1 text-[11px] font-extrabold text-[#111111] shadow-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
              <span>{activeItem.categoryBadge}</span>
            </motion.span>

            <div className="flex items-center gap-1.5 rounded-lg bg-[#111111]/75 backdrop-blur-md px-2.5 py-1.5 border border-white/10">
              {MOBILE_STICKY_SERVICES.map((item, idx) => {
                const current = idx === activeIndex;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    aria-label={`نمایش ${item.title}`}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      current ? 'w-5 bg-[#FFC107]' : 'w-1.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Bottom Caption Inside Sticky Preview */}
          <div className="absolute inset-x-3.5 bottom-3 z-10 flex items-end justify-between gap-3">
            <motion.div
              key={activeItem.slug}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24 }}
              className="min-w-0"
            >
              <div className="text-sm font-extrabold text-white truncate">
                {activeItem.title}
              </div>
              <div className="text-[11px] text-white/80 truncate mt-0.5">
                {activeItem.subtitle}
              </div>
            </motion.div>

            <span className="shrink-0 font-mono text-xs font-extrabold text-[#FFC107] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(MOBILE_STICKY_SERVICES.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Scrollable Service Cards Below the Sticky Preview */}
      <div className="mt-3 space-y-6">
        {MOBILE_STICKY_SERVICES.map((item, idx) => {
          const isActive = idx === activeIndex;
          const Icon = item.Icon;

          return (
            <motion.article
              key={item.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => setActiveIndex(idx)}
              animate={{
                opacity: isActive ? 1 : 0.5,
              }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={`min-h-[38vh] rounded-2xl border p-5 flex flex-col justify-between gap-5 transition-[border-color,background-color,box-shadow] duration-250 ${
                isActive
                  ? 'border-[#FFC107] bg-[#FFFFFF] shadow-[0_18px_40px_-20px_rgba(255,193,7,0.35)] ring-1 ring-[#FFC107]/40'
                  : 'border-[#1A1A1A]/10 bg-[#F8F9FA]'
              }`}
            >
              <div className="space-y-4">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#FFC107] border-[#FFC107] text-[#111111]'
                          : 'bg-white border-[#1A1A1A]/12 text-[#1A1A1A]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#1A1A1A]/70">
                        <span
                          className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                            isActive ? 'bg-[#FFC107]' : 'bg-[#1A1A1A]/25'
                          }`}
                        />
                        <span>{item.categoryBadge}</span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#111111] leading-snug mt-0.5">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-xs font-extrabold tabular-nums shrink-0 ${
                      isActive ? 'text-[#111111]' : 'text-[#1A1A1A]/45'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Concise Subtitle */}
                <p className="text-xs font-semibold text-[#1A1A1A]/75 leading-6">
                  {item.subtitle}
                </p>

                {/* Scannable Key Features */}
                <ul className="space-y-2.5 text-[13px] text-[#1A1A1A]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 leading-6">
                      <span
                        className={`mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full shrink-0 ${
                          isActive
                            ? 'bg-[#FFC107]/25 text-[#111111]'
                            : 'bg-[#1A1A1A]/8 text-[#1A1A1A]/60'
                        }`}
                      >
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div
                className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#1A1A1A]/8"
                onClick={(e) => e.stopPropagation()}
              >
                <Link
                  to={`/services/${item.slug}`}
                  className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#FFC107] hover:bg-[#F5B700] active:scale-[0.98] px-4 text-xs font-extrabold text-[#111111] shadow-xs transition-[background-color,transform] whitespace-nowrap shrink-0"
                >
                  <span>مشاهده و سفارش</span>
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                </Link>
                <Link
                  to={`/pricing?type=${item.pricingType}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#1A1A1A]/18 bg-white hover:border-[#111111] active:scale-[0.98] px-3.5 text-xs font-bold text-[#1A1A1A] transition-[border-color,transform] whitespace-nowrap shrink-0"
                >
                  <Calculator className="h-3.5 w-3.5 text-[#111111] shrink-0" />
                  <span>هزینه تقریبی</span>
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};
