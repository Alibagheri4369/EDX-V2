import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  RiArrowLeftLine,
  RiAwardFill,
  RiCheckDoubleLine,
  RiFlashlightFill,
  RiPaletteFill,
  RiShieldCheckFill,
  RiSparkling2Fill,
} from 'react-icons/ri';
import type { IconType } from 'react-icons';
import { EDX_ASSETS } from '../../lib/assets';

interface PromisePillar {
  id: 'security' | 'speed' | 'branding' | 'quality';
  title: string;
  tagline: string;
  headline: string;
  description: string;
  outcomes: string[];
  motto: string;
  image: string;
  Icon: IconType;
  accentGradient: string;
}

const PROMISE_PILLARS: PromisePillar[] = [
  {
    id: 'security',
    title: 'امنیت و مالکیت کامل',
    tagline: 'آرامش خاطر از روز اول',
    headline: 'کد تمیز، دسترسی تفکیک‌شده و مالکیت ۱۰۰٪ برای کارفرما',
    description:
      'هیچ پروژه‌ای بدون قفل امنیتی و شفافیت دسترسی تحویل نمی‌شود. دامنه، مخزن کد و اطلاعات مشتریان کاملاً در اختیار خودتان است و تمام ارتباطات حساس از مسیر امن سرور عبور می‌کنند.',
    outcomes: [
      'تفکیک نقش‌های مدیر، تیم فروش و مشتری با کنترل دقیق دسترسی‌ها',
      'انتقال کامل مالکیت دامنه، سرور کلود و مخزن کد پس از اتمام کار',
      'حفاظت لایه‌های فرم، پرداخت و اطلاعات تماس مشتریان در برابر دسترسی غیرمجاز',
    ],
    motto: '«امنیت واقعی یعنی سیستم شما بی‌دغدغه و بدون وابستگی کار کند»',
    image: EDX_ASSETS.aiWorkflow,
    Icon: RiShieldCheckFill,
    accentGradient: 'from-teal-400/25 via-emerald-400/10 to-transparent',
  },
  {
    id: 'speed',
    title: 'سرعت و تجربه موبایل',
    tagline: 'باز شدن فوری در نخستین لمس',
    headline: 'هر ثانیه تأخیر مساوی از دست رفتن یک مشتری است',
    description:
      'به جای استفاده از قالب‌های سنگین و ده‌ها افزونه کندکننده، سایت شما را سبک و بهینه می‌سازیم تا روی اینترنت موبایل و دسکتاپ بدون مکث باز شود و نرخ تماس را بالا ببرد.',
    outcomes: [
      'طراحی موبایل‌اول با چیدمان راحت برای خرید و ثبت درخواست در گوشی',
      'ساختار سبک بدون افزونه‌های اضافی و کدهای مزاحم',
      'آماده‌سازی فنی سئو برای دیده‌شدن بهتر صفحات در جست‌وجوی گوگل',
    ],
    motto: '«سایت سریع اولین نشانه احترام به وقت مشتری است»',
    image: EDX_ASSETS.ecommerceUx,
    Icon: RiFlashlightFill,
    accentGradient: 'from-[#0F5E72]/35 via-cyan-400/12 to-transparent',
  },
  {
    id: 'branding',
    title: 'برندینگ و هویت بصری',
    tagline: 'طراحی اختصاصی متناسب با اعتبار شما',
    headline: 'ظاهری که در اولین نگاه سطح کسب‌وکارتان را متمایز می‌کند',
    description:
      'مشتری پیش از خواندن متن‌ها، کیفیت کسب‌وکار شما را از ظاهر سایت قضاوت می‌کند. رنگ‌ها، تایپوگرافی دقیق فارسی و عکس‌های مرتبط را طوری هماهنگ می‌کنیم که برندتان ماندگار بماند.',
    outcomes: [
      'پرهیز از قالب‌های تکراری و هماهنگی کامل با رنگ و شخصیت برند شما',
      'تایپوگرافی دقیق فارسی، فاصله‌گذاری خوانا و تجربه بصری آرامش‌بخش',
      'چیدمان هدفمند پیام‌ها برای هدایت کاربر به تماس، مشاوره یا خرید',
    ],
    motto: '«طراحی خوب هزینه نیست؛ اعتبار فوری برند شماست»',
    image: EDX_ASSETS.heroEditorial,
    Icon: RiPaletteFill,
    accentGradient: 'from-sky-400/25 via-indigo-400/10 to-transparent',
  },
  {
    id: 'quality',
    title: 'کیفیت اجرا و همراهی واقعی',
    tagline: 'تحویل منظم و پشتیبانی مسئولانه',
    headline: 'کار را با تست کامل تحویل می‌دهیم و پس از انتشار کنارتان هستیم',
    description:
      'تفاوت EDX در جزئیاتی است که شاید در روز اول به چشم نیاید اما ماه‌ها بعد ارزش خود را نشان می‌دهد؛ از کنترل خطاها و آموزش کار با پنل تا توسعه تدریجی هم‌گام با رشد فروش شما.',
    outcomes: [
      'بررسی دقیق تمام فرم‌ها، دکمه‌ها و نمایش موبایل پیش از انتشار نهایی',
      'آموزش کاربردی و ساده پنل مدیریت برای ویرایش راحت محتوا و محصولات',
      'امکان ارتقای تدریجی به CRM، نوبت‌دهی یا اتوماسیون در مراحل بعدی رشد',
    ],
    motto: '«پایان کدنویسی تازه آغاز همراهی ما با رشد کسب‌وکار شماست»',
    image: EDX_ASSETS.teamStudio,
    Icon: RiAwardFill,
    accentGradient: 'from-indigo-400/25 via-teal-400/10 to-transparent',
  },
];

const MOTTO_RIBBON = [
  'امنیت پیش‌فرض از روز اول',
  'سرعت بارگذاری بالا در موبایل',
  'هویت بصری اختصاصی برند',
  'مالکیت کامل دامنه و مخزن کد',
  'شفافیت هزینه به تومان',
  'تحویل مرحله‌به‌مرحله با تأیید کارفرما',
];

export const BrandPromiseShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<PromisePillar['id']>('speed');
  const stageRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 300, y: 180 });

  const activePillar =
    PROMISE_PILLARS.find((p) => p.id === activeId) || PROMISE_PILLARS[0];
  const ActiveIcon = activePillar.Icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div className="space-y-8">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/30 bg-[#152430]/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-[#5EEAD4]">
            <RiSparkling2Fill className="h-3.5 w-3.5 text-[#2DD4BF]" />
            <span>چهار ستون کیفیت در هر پروژه EDX</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#F6F8FA] leading-snug">
            سرعت، امنیت، هویت برند و کیفیت اجرا — پایه‌های یک وب‌سایت ماندگار
          </h2>
          <p className="text-sm sm:text-base leading-8 text-[#CBD5E1]">
            برای شما نتیجه و بازگشت سرمایه اهمیت دارد؛ هر چهار ستون زیر تضمین می‌کنند وب‌سایتی که
            تحویل می‌گیرید سریع باز شود، اعتماد بسازد، ایمن بماند و مشتری بیاورد.
          </p>
        </div>

        <Link
          to="/contact"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-l from-[#FFD43B] via-[#F5B800] to-[#E6A200] px-6 text-xs sm:text-sm font-extrabold text-[#18212A] shadow-md hover:brightness-105 transition-all whitespace-nowrap shrink-0 self-start lg:self-auto"
        >
          <span>گفت‌وگو درباره نتیجه پروژه شما</span>
          <RiArrowLeftLine className="h-4 w-4" />
        </Link>
      </div>

      {/* Interactive Spotlight Bento Container */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        className="relative rounded-3xl border border-white/14 bg-[#142029]/90 backdrop-blur-xl p-4 sm:p-6 lg:p-8 shadow-[0_30px_80px_-25px_rgba(4,12,18,0.65)] overflow-hidden"
      >
        {/* Dynamic Mouse Spotlight Aura (Cool Teal Complementary Glow) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px opacity-85 transition-opacity duration-300"
          style={{
            background: `radial-gradient(460px circle at ${spot.x}px ${spot.y}px, rgba(20, 148, 168, 0.16), transparent 70%)`,
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Right Column (RTL Start): 4 Tactile Interactive Promise Selectors */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {PROMISE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.Icon;
              const isSelected = pillar.id === activeId;
              return (
                <motion.button
                  key={pillar.id}
                  type="button"
                  whileHover={{ x: -3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveId(pillar.id)}
                  aria-pressed={isSelected}
                  className={`relative text-start rounded-2xl border p-4 transition-all cursor-pointer flex items-start gap-3.5 overflow-hidden ${
                    isSelected
                      ? 'border-[#2DD4BF]/55 bg-[#1B2C38]/95 shadow-[0_14px_34px_-14px_rgba(15,94,114,0.45)]'
                      : 'border-white/10 bg-white/[0.04] hover:border-[#5EEAD4]/30 hover:bg-white/[0.07]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="edx-promise-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="pointer-events-none absolute inset-y-2 start-0 w-1 rounded-full bg-gradient-to-b from-[#2DD4BF] to-[#F2B200]"
                    />
                  )}

                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border shrink-0 transition-all ${
                      isSelected
                        ? 'bg-[#0F5E72] border-[#2DD4BF]/50 text-[#F6F8FA] shadow-sm'
                        : 'bg-white/10 border-white/12 text-[#5EEAD4]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-bold ${isSelected ? 'text-[#5EEAD4]' : 'text-[#94A3B8]'}`}>
                        {pillar.tagline}
                      </span>
                      <span className="font-mono text-[11px] text-white/45 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[#F6F8FA]">
                      {pillar.title}
                    </h3>
                    <p className="text-[11.5px] leading-5 text-[#CBD5E1] line-clamp-2">
                      {pillar.headline}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Left Column (RTL End): Animated Deep Result & Motto Theater Card */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full rounded-2xl border border-white/15 bg-[#0F1820]/95 overflow-hidden flex flex-col justify-between"
              >
                {/* Contextual Background Studio Photo + Pillar Glow */}
                <div className="relative h-44 sm:h-52 overflow-hidden">
                  <motion.img
                    key={activePillar.image}
                    src={activePillar.image}
                    alt={activePillar.title}
                    initial={{ scale: 1.07, opacity: 0.6 }}
                    animate={{ scale: 1.02, opacity: 1 }}
                    transition={{ duration: 0.65 }}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1820] via-[#0F1820]/45 to-transparent" />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${activePillar.accentGradient}`}
                  />

                  <div className="absolute top-4 start-4 end-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/35 bg-[#0F1820]/82 backdrop-blur-md px-3.5 py-1.5 text-xs font-extrabold text-[#5EEAD4]">
                      <ActiveIcon className="h-4 w-4" />
                      <span>{activePillar.title}</span>
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#F6F8FA]">
                      تضمین نتیجه EDX
                    </span>
                  </div>
                </div>

                {/* Copy, Concrete Results & Interactive Slogan Quote */}
                <div className="p-5 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-lg sm:text-2xl font-extrabold text-[#F6F8FA] leading-snug">
                      {activePillar.headline}
                    </h3>
                    <p className="text-xs sm:text-sm leading-7 text-[#CBD5E1]">
                      {activePillar.description}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {activePillar.outcomes.map((out, oIdx) => (
                      <motion.div
                        key={out}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + oIdx * 0.07 }}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-[#E2E8F0]"
                      >
                        <RiCheckDoubleLine className="h-4 w-4 text-[#2DD4BF] shrink-0 mt-0.5" />
                        <span className="leading-6">{out}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Editorial Quality Motto Quote */}
                  <div className="rounded-2xl border border-[#F2B200]/30 bg-gradient-to-l from-[#F2B200]/12 via-[#0F5E72]/15 to-transparent px-4 py-3 text-xs sm:text-[13px] font-extrabold text-[#FFD43B]">
                    {activePillar.motto}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Interactive Quality Motto Ribbon */}
        <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-2.5">
          {MOTTO_RIBBON.map((item, idx) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-[11px] font-bold text-[#E2E8F0]"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${idx % 2 === 0 ? 'bg-[#2DD4BF]' : 'bg-[#F2B200]'}`}
                aria-hidden="true"
              />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
