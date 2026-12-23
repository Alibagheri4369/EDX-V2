import React, { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeft,
  Building2,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Globe,
  Home,
  Plane,
  Scale,
  ShoppingBag,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { EDX_ASSETS } from '../../lib/assets';

export interface ServiceItem {
  slug: string;
  title: string;
  categoryTag: string;
  subtitle: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  orderHref: string;
  pricingHref: string;
  Icon: React.ComponentType<{ className?: string }>;
}

export const DEFAULT_DESKTOP_SERVICES: ServiceItem[] = [
  {
    slug: 'corporate-websites',
    title: 'طراحی سایت شرکتی',
    categoryTag: 'سازمانی و B2B',
    subtitle: 'برندسازی رسمی و جذب سرنخ B2B',
    bullets: [
      'ظاهر مدرن و متناسب با هویت سازمان',
      'معرفی شفاف خدمات و ساختار استعلام قیمت',
      'چندزبانه (فارسی، انگلیسی، آلمانی)',
      'سئو فنی پایه و اتصال به CRM',
    ],
    image: EDX_ASSETS.corporateWeb,
    imageAlt: 'طراحی سایت شرکتی و سازمانی EDX',
    orderHref: '/services/corporate-websites',
    pricingHref: '/pricing?type=pt-corporate',
    Icon: Building2,
  },
  {
    slug: 'ecommerce',
    title: 'طراحی سایت فروشگاهی',
    categoryTag: 'فروش آنلاین',
    subtitle: 'فروش آنلاین سریع و بهینه موبایل',
    bullets: [
      'فروشگاه کاملاً ریسپانسیو و سبد خرید روان',
      'مدیریت محصولات متغیر، موجودی و تخفیف',
      'اتصال درگاه پرداخت و اعلان فوری سفارش',
      'گزارش‌های واقعی فروش و آمار مشتریان',
    ],
    image: EDX_ASSETS.irEcommerceWeb,
    imageAlt: 'طراحی سایت فروشگاهی اختصاصی EDX',
    orderHref: '/services/ecommerce',
    pricingHref: '/pricing?type=pt-ecommerce',
    Icon: ShoppingBag,
  },
  {
    slug: 'personal-websites',
    title: 'طراحی سایت شخصی',
    categoryTag: 'برند فردی',
    subtitle: 'برند فردی، رزومه و نمایش دستاوردها',
    bullets: [
      'صفحه معرفی، رزومه و گالری نمونه‌کار',
      'بخش انتشار مقالات و یادداشت‌های تخصصی',
      'رعایت اصول سئو برای جست‌وجوی نام برند',
      'فرم مستقیم رزرو مشاوره آنلاین',
    ],
    image: EDX_ASSETS.studioTeam,
    imageAlt: 'طراحی سایت شخصی و برند فردی EDX',
    orderHref: '/services/personal-websites',
    pricingHref: '/pricing?type=pt-personal',
    Icon: UserCheck,
  },
  {
    slug: 'wordpress-websites',
    title: 'طراحی سایت با وردپرس',
    categoryTag: 'وردپرس بهینه',
    subtitle: 'توسعه سریع، مدیریت آسان و سئوپذیر',
    bullets: [
      'طراحی سبک بدون افزونه‌های اضافه و کند',
      'ساختار استاندارد برای بهینه‌سازی سئو',
      'امکان راه‌اندازی فروشگاه با ووکامرس',
      'بکاپ خودکار و پشتیبانی فنی مطمئن',
    ],
    image: EDX_ASSETS.mobilePwa,
    imageAlt: 'طراحی سایت با وردپرس بهینه EDX',
    orderHref: '/services/wordpress-websites',
    pricingHref: '/pricing?type=pt-wordpress',
    Icon: Globe,
  },
  {
    slug: 'medical-websites',
    title: 'طراحی سایت پزشکی',
    categoryTag: 'درمان و کلینیک',
    subtitle: 'کلینیک، مطب و نوبت‌دهی آنلاین',
    bullets: [
      'نوبت‌دهی آنلاین و فیلتر تخصص پزشکان',
      'معرفی روش‌های درمان و ساعات حضور',
      'طراحی ریسپانسیو با خوانایی بالا در موبایل',
      'سئو محلی و پنل مدیریت ساده منشی',
    ],
    image: EDX_ASSETS.irMedicalWeb,
    imageAlt: 'طراحی سایت پزشکی و کلینیک EDX',
    orderHref: '/services/medical-websites',
    pricingHref: '/pricing?type=pt-medical',
    Icon: Stethoscope,
  },
  {
    slug: 'real-estate-websites',
    title: 'طراحی سایت املاک',
    categoryTag: 'مسکن و ساختمان',
    subtitle: 'نمایشگاه فایل، متراژ و موقعیت ملک',
    bullets: [
      'جست‌وجوی پیشرفته بر اساس محله، متراژ و بودجه',
      'ثبت و مدیریت سریع فایل‌ها برای مشاوران',
      'گالری باکیفیت و هماهنگی بازدید ملک',
      'سئو محلی برای جذب خریداران و مالکان',
    ],
    image: EDX_ASSETS.irRealestateWeb,
    imageAlt: 'طراحی سایت املاک و ساختمان EDX',
    orderHref: '/services/real-estate-websites',
    pricingHref: '/pricing?type=pt-realestate',
    Icon: Home,
  },
  {
    slug: 'tourism-websites',
    title: 'طراحی سایت گردشگری',
    categoryTag: 'سفر و رزرواسیون',
    subtitle: 'آژانس سفر، تورها و رزرواسیون',
    bullets: [
      'معرفی تورها، هتل‌ها و برنامه سفر روزانه',
      'فیلتر مقصد، تاریخ حرکت و محدوده بودجه',
      'فرم آنلاین رزرو و دریافت درخواست سفر',
      'سرعت بالا در موبایل برای مسافران',
    ],
    image: EDX_ASSETS.irLegalTourismWeb,
    imageAlt: 'طراحی سایت گردشگری و آژانس سفر EDX',
    orderHref: '/services/tourism-websites',
    pricingHref: '/pricing?type=pt-tourism',
    Icon: Plane,
  },
  {
    slug: 'legal-websites',
    title: 'طراحی سایت وکالت',
    categoryTag: 'حقوقی و وکالت',
    subtitle: 'دفاتر حقوقی، داوری و مشاوره پرونده',
    bullets: [
      'معرفی تخصص‌ها، سوابق و مقالات حقوقی',
      'فرم محرمانه درخواست مشاوره و رزرو وقت',
      'ساختار متین و باوقار متناسب با شان حقوقی',
      'سئو تخصصی برای جذب موکلان هدفمند',
    ],
    image: EDX_ASSETS.irLegalTourismWeb,
    imageAlt: 'طراحی سایت وکالت و حقوقی EDX',
    orderHref: '/services/legal-websites',
    pricingHref: '/pricing?type=pt-legal',
    Icon: Scale,
  },
];

export interface DesktopServices3DLoopProps {
  services?: ServiceItem[];
  onSelectOrder?: (service: ServiceItem) => void;
  onSelectEstimate?: (service: ServiceItem) => void;
}

const VISIBLE_SLOTS = 4;

export const DesktopServices3DLoop: React.FC<DesktopServices3DLoopProps> = ({
  services = DEFAULT_DESKTOP_SERVICES,
  onSelectOrder,
  onSelectEstimate,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  // Starting offset in the 8-item circular loop + which of the 4 visible columns is currently expanded
  const [windowStart, setWindowStart] = useState(0);
  const [expandedSlot, setExpandedSlot] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);

  // Real-time mouse position (-0.5 to 0.5) smoothed with spring physics for 3D cylindrical reactivity
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 180, damping: 22, mass: 0.55 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 180, damping: 22, mass: 0.55 });

  const stageRotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-6, 6]);
  const stageRotateX = useTransform(smoothMouseY, [-0.5, 0.5], [3.5, -3.5]);

  const total = services.length;

  const rotateCylinder = useCallback(
    (delta: number) => {
      if (total === 0) return;
      setWindowStart((prev) => (prev + delta + total) % total);
      setExpandedSlot((prev) => {
        if (delta > 0) return prev > 0 ? prev - 1 : 0;
        return prev < VISIBLE_SLOTS - 1 ? prev + 1 : VISIBLE_SLOTS - 1;
      });
    },
    [total]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  const handleMouseLeave = () => {
    setHoveredSlot(null);
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      rotateCylinder(1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      rotateCylinder(-1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      rotateCylinder(dx < 0 ? 1 : -1);
    }
  };

  if (total === 0) return null;

  const visibleItems = Array.from({ length: Math.min(VISIBLE_SLOTS, total) }, (_, slot) => {
    const itemIndex = (windowStart + slot + total) % total;
    return {
      slot,
      itemIndex,
      card: services[itemIndex],
    };
  });

  return (
    <div
      ref={stageRef}
      dir="rtl"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="آکاردئون استوانه‌ای خدمات تخصصی EDX"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      style={{ perspective: '1400px' }}
      className="relative group/deck touch-pan-y select-none focus:outline-none cursor-grab active:cursor-grabbing"
    >
      {/* Floating Side Cylinder Rotation Buttons (Clean Icon-Only, Zero Bottom Text) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          rotateCylinder(-1);
        }}
        aria-label="چرخش استوانه‌ای به راست"
        className="absolute -right-4 top-1/2 -translate-y-1/2 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#18212A]/14 bg-white/95 text-[#18212A] shadow-lg backdrop-blur-md hover:border-[#0F5E72] hover:bg-[#0F5E72] hover:text-white transition-all cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          rotateCylinder(1);
        }}
        aria-label="چرخش استوانه‌ای به چپ"
        className="absolute -left-4 top-1/2 -translate-y-1/2 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#18212A]/14 bg-white/95 text-[#18212A] shadow-lg backdrop-blur-md hover:border-[#0F5E72] hover:bg-[#0F5E72] hover:text-white transition-all cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Real-Time Mouse-Reactive 3D Cylindrical Wrapper */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateY: stageRotateY,
                rotateX: stageRotateX,
                transformStyle: 'preserve-3d',
              }
        }
        className="flex min-h-[470px] lg:min-h-[500px] items-stretch gap-3 px-2"
      >
        {visibleItems.map(({ slot, itemIndex, card }) => {
          const isActive = slot === expandedSlot;
          const isHovered = slot === hoveredSlot;
          const Icon = card.Icon;

          // Cylindrical curve angles relative to whichever column is currently expanded!
          // Right-side closed columns tilt inward (+deg in RTL), left-side closed columns tilt inward (-deg in RTL)
          const relativeOffset = slot - expandedSlot;
          const cylinderRotateY = isActive
            ? 0
            : relativeOffset < 0
              ? Math.min(18, Math.abs(relativeOffset) * 7.5)
              : -Math.min(18, Math.abs(relativeOffset) * 7.5);
          const cylinderZ = isActive ? 18 : -Math.abs(relativeOffset) * 18;
          const cylinderScale = isActive ? 1 : Math.max(0.92, 1 - Math.abs(relativeOffset) * 0.025);

          return (
            <motion.div
              key={card.slug}
              layout
              transition={{ type: 'spring', stiffness: 270, damping: 28 }}
              onClick={() => setExpandedSlot(slot)}
              onMouseEnter={() => setHoveredSlot(slot)}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setExpandedSlot(slot);
                }
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className={`relative flex cursor-pointer ${
                isActive ? 'flex-[5.4] min-w-0' : 'flex-[1] min-w-[96px] lg:min-w-[120px]'
              }`}
            >
              {/* Inner 3D Cylindrical Face (Separated from layout morph for zero text warping) */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateY: isHovered && !isActive ? cylinderRotateY * 0.35 : cylinderRotateY,
                        z: isHovered && !isActive ? 6 : cylinderZ,
                        scale: isHovered && !isActive ? 0.99 : cylinderScale,
                      }
                }
                transition={{ type: 'spring', stiffness: 290, damping: 26 }}
                style={{ transformStyle: 'preserve-3d' }}
                className={`relative w-full h-full overflow-hidden rounded-3xl border transition-colors duration-300 flex will-change-transform ${
                  isActive
                    ? 'border-[#0F5E72]/45 bg-white shadow-[0_24px_55px_-22px_rgba(15,94,114,0.25)]'
                    : 'border-[#18212A]/12 bg-[#F2F6F9] hover:border-[#0F5E72]/55'
                }`}
              >
                {/* Ambient Image Layer */}
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                    isActive
                      ? 'opacity-[0.07] scale-100'
                      : 'opacity-[0.28] scale-105 group-hover:opacity-[0.38]'
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                    isActive
                      ? 'bg-gradient-to-l from-white via-white/95 to-[#F7FAFC]/92'
                      : 'bg-gradient-to-t from-[#111E28]/92 via-[#192C3B]/65 to-[#EBF2F6]/75'
                  }`}
                />

                <AnimatePresence mode="wait" initial={false}>
                  {isActive ? (
                    <motion.div
                      key={`open-${card.slug}`}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 8, scale: 0.98 }}
                      animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.24 }}
                      className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 lg:p-6 items-center"
                    >
                      <div className="lg:col-span-7 flex flex-col justify-between gap-3 py-1">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F5E72]/10 border border-[#0F5E72]/25 text-[#0F5E72] shrink-0">
                              <Icon className="h-5 w-5" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-[#0F5E72]">
                                {card.categoryTag} · {String(itemIndex + 1).padStart(2, '0')}
                              </div>
                              <h3 className="text-lg lg:text-xl font-extrabold text-[#18212A] leading-snug">
                                {card.title}
                              </h3>
                            </div>
                          </div>

                          <p className="text-xs font-semibold text-[#64717D]">{card.subtitle}</p>

                          <ul className="space-y-1.5 pt-0.5 text-[12.5px] lg:text-[13px] text-[#43505C]">
                            {card.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2.5 leading-5.5">
                                <span className="h-2 w-2 rounded-full bg-[#0F5E72] shrink-0 mt-1.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2 flex flex-nowrap items-center gap-2">
                          <Link
                            to={card.orderHref}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectOrder?.(card);
                            }}
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-l from-[#FFD43B] to-[#F2AE00] hover:brightness-105 px-4 text-xs font-extrabold text-[#18212A] shadow-xs transition-all whitespace-nowrap shrink-0"
                          >
                            <span>مشاهده و سفارش</span>
                            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                          </Link>
                          <Link
                            to={card.pricingHref}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectEstimate?.(card);
                            }}
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#18212A]/15 bg-white hover:border-[#0F5E72]/55 hover:text-[#0F5E72] px-3.5 text-xs font-bold text-[#18212A] transition-colors whitespace-nowrap shrink-0"
                          >
                            <Calculator className="h-3.5 w-3.5 text-[#0F5E72] shrink-0" />
                            <span>هزینه تقریبی</span>
                          </Link>
                        </div>
                      </div>

                      <div className="lg:col-span-5 h-48 lg:h-full lg:min-h-[340px] max-h-[430px] overflow-hidden rounded-2xl border border-[#18212A]/12 bg-[#ECF1F5] shadow-md">
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`closed-${card.slug}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      className="relative z-10 w-full h-full flex flex-col items-center justify-between py-5 px-2 text-center"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#0F5E72] border border-[#18212A]/10 shadow-xs shrink-0 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </span>

                      <div className="w-full px-1 flex flex-col items-center gap-2">
                        <span
                          className={`h-0.5 w-5 rounded-full transition-colors ${
                            isHovered ? 'bg-[#FFD43B]' : 'bg-[#38BDF8]/80'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="text-[11.5px] lg:text-[12px] font-extrabold text-white drop-shadow-[0_1px_5px_rgba(0,0,0,0.75)] leading-5 text-center">
                          {card.title}
                        </div>
                      </div>

                      <span className="font-mono text-[11px] font-bold text-[#7DD3FC] tabular-nums">
                        {String(itemIndex + 1).padStart(2, '0')}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
