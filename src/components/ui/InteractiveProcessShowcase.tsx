import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiCheckDoubleLine,
  RiCodeSSlashLine,
  RiCompassDiscoverLine,
  RiDraftLine,
  RiLayoutMasonryLine,
  RiLoopRightLine,
  RiPauseLine,
  RiPlayFill,
  RiRocket2Line,
  RiShieldCheckLine,
} from 'react-icons/ri';
import type { IconType } from 'react-icons';
import { PROCESS_STEPS } from '../../data/catalog';
import { EDX_ASSETS } from '../../lib/assets';

interface StageMeta {
  Icon: IconType;
  badge: string;
  image: string;
  deliverables: string[];
  visualTag: string;
  accentHex: string;
  tintBg: string;
}

const STAGE_METAS: StageMeta[] = [
  {
    Icon: RiCompassDiscoverLine,
    badge: 'فاز کشف و هدف‌گذاری',
    image: EDX_ASSETS.teamStudio,
    deliverables: [
      'تحلیل مدل درآمد و مخاطب هدف کسب‌وکار',
      'بررسی دقیق جریان جذب مشتری یا ثبت سفارش',
      'تعیین اولویت امکانات ضروری و حذف بخش‌های اضافی',
    ],
    visualTag: 'کشف مسیر',
    accentHex: '#D99B00',
    tintBg: 'from-amber-500/20 via-amber-400/10 to-transparent',
  },
  {
    Icon: RiDraftLine,
    badge: 'فاز نقشه راه و زمان‌بندی',
    image: EDX_ASSETS.heroEditorial,
    deliverables: [
      'چیدمان ساختار منو، صفحات اصلی و زیرصفحه‌ها',
      'تعیین دقیق ماژول‌ها، زبان‌ها و برآورد شفاف تومانی',
      'تقسیم پروژه به فازهای تحویل کوتاه و قابل پیگیری',
    ],
    visualTag: 'معماری و برآورد',
    accentHex: '#0F766E',
    tintBg: 'from-teal-500/20 via-emerald-400/10 to-transparent',
  },
  {
    Icon: RiLayoutMasonryLine,
    badge: 'فاز طراحی تجربه و رابط کاربری',
    image: EDX_ASSETS.ecommerceUx,
    deliverables: [
      'طراحی اختصاصی نسخه‌های موبایل و دسکتاپ پیش از کدنویسی',
      'تنظیم تایپوگرافی دقیق فارسی، رنگ‌بندی و سلسله‌مراتب بصری',
      'تأیید نهایی ظاهر صفحات توسط شما قبل از ورود به پیاده‌سازی',
    ],
    visualTag: 'طراحی UI/UX',
    accentHex: '#B57D00',
    tintBg: 'from-yellow-500/20 via-orange-400/10 to-transparent',
  },
  {
    Icon: RiCodeSSlashLine,
    badge: 'فاز مهندسی و پیاده‌سازی',
    image: EDX_ASSETS.webappCrm,
    deliverables: [
      'پیاده‌سازی فرانت‌اند سریع، ریسپانسیو و ماژولار',
      'ساخت API، دیتابیس، پنل مدیریت و اتصال فرم‌ها یا درگاه پرداخت',
      'توسعه تمیز بدون وابستگی به قالب‌های سنگین و پلاگین‌های کند',
    ],
    visualTag: 'مهندسی کد',
    accentHex: '#1D4ED8',
    tintBg: 'from-blue-500/20 via-indigo-400/10 to-transparent',
  },
  {
    Icon: RiShieldCheckLine,
    badge: 'فاز کنترل کیفیت و امنیت',
    image: EDX_ASSETS.aiWorkflow,
    deliverables: [
      'تست کامل نمایش در موبایل، تبلت و دسکتاپ',
      'بررسی سطوح دسترسی کاربران، امنیت فرم‌ها و حفاظت کلیدهای API',
      'بازبینی سرعت بارگذاری، متادیتای سئو و لینک‌های کلیدی',
    ],
    visualTag: 'تست و امنیت',
    accentHex: '#047857',
    tintBg: 'from-emerald-500/20 via-green-400/10 to-transparent',
  },
  {
    Icon: RiRocket2Line,
    badge: 'فاز استقرار و تحویل کامل',
    image: EDX_ASSETS.corporateWeb,
    deliverables: [
      'اتصال دامنه، فعال‌سازی گواهی امنیتی SSL و تنظیمات سرور',
      'تحویل ۱۰۰٪ دسترسی‌های کلود، دامنه و مخزن کد به کارفرما',
      'آموزش عملی و ویدیویی کار با پنل مدیریت برای تیم شما',
    ],
    visualTag: 'انتشار نهایی',
    accentHex: '#C2410C',
    tintBg: 'from-orange-500/20 via-amber-400/10 to-transparent',
  },
  {
    Icon: RiLoopRightLine,
    badge: 'فاز نگهداری و توسعه تدریجی',
    image: EDX_ASSETS.heroColoredStudio,
    deliverables: [
      'پشتیبانی فنی منظم، پایش پایداری و رفع سریع خطاهای احتمالی',
      'به‌روزرسانی و افزودن امکانات جدید هم‌گام با رشد کسب‌وکار',
      'بهینه‌سازی مستمر بر اساس بازخورد واقعی کاربران سایت',
    ],
    visualTag: 'رشد مداوم',
    accentHex: '#7E22CE',
    tintBg: 'from-purple-500/20 via-violet-400/10 to-transparent',
  },
];

const PERSIAN_DIGITS = ['۱', '۲', '۳', '۴', '۵', '۶', '۷'];

/**
 * Interactive contextual animated widget drawn dynamically inside the right preview stage
 * so each step 01 -> 07 displays a bespoke kinetic mini-visualization.
 */
const StageLiveSchematic: React.FC<{ stepIndex: number }> = ({ stepIndex }) => {
  switch (stepIndex) {
    case 0:
      return (
        <div className="space-y-2.5">
          {['تحلیل مخاطب هدف', 'مسیر فروش یا رزرو', 'اولویت‌بندی امکانات'].map((label, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.1, type: 'spring', stiffness: 320, damping: 24 }}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-[#1D1814]/82 backdrop-blur-md px-3.5 py-2.5 text-xs text-[#FAF8F4]"
            >
              <span className="font-bold">{label}</span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FFC400] text-[#2D2824]">
                <RiCheckDoubleLine className="h-3.5 w-3.5" />
              </span>
            </motion.div>
          ))}
        </div>
      );

    case 1:
      return (
        <div className="rounded-2xl border border-white/15 bg-[#1D1814]/85 backdrop-blur-md p-3.5 space-y-2.5 text-[11px] text-[#FAF8F4]">
          <div className="flex items-center justify-between text-[#FFD633] font-bold">
            <span>نقشه زمان‌بندی و برآورد</span>
            <span>فاز ۱ تا ۳</span>
          </div>
          {[
            { name: 'ساختار صفحات و وایرفریم', width: '48%' },
            { name: 'طراحی رابط کاربری', width: '72%' },
            { name: 'پیاده‌سازی و تحویل', width: '96%' },
          ].map((bar, i) => (
            <div key={bar.name} className="space-y-1">
              <div className="text-[#E5DDD0]">{bar.name}</div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: bar.width }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-l from-[#FFE055] to-[#F5A600]"
                />
              </div>
            </div>
          ))}
        </div>
      );

    case 2:
      return (
        <div className="grid grid-cols-12 gap-2.5 items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, type: 'spring', stiffness: 280, damping: 24 }}
            className="col-span-8 rounded-2xl border border-white/20 bg-[#1D1814]/85 backdrop-blur-md p-3 space-y-2"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FFC400]" />
              <span className="h-2 w-12 rounded-full bg-white/30" />
            </div>
            <div className="h-10 rounded-xl bg-gradient-to-l from-[#FFC400]/30 to-white/10 border border-[#FFC400]/35" />
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-6 rounded-lg bg-white/12" />
              <div className="h-6 rounded-lg bg-white/12" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, type: 'spring', stiffness: 280, damping: 24 }}
            className="col-span-4 rounded-2xl border border-[#FFC400]/45 bg-[#2A221A]/90 backdrop-blur-md p-2.5 space-y-1.5"
          >
            <div className="h-1.5 w-8 mx-auto rounded-full bg-white/30" />
            <div className="h-8 rounded-lg bg-[#FFC400]/25 border border-[#FFC400]/40" />
            <div className="h-8 rounded-lg bg-white/10" />
          </motion.div>
        </div>
      );

    case 3:
      return (
        <div className="rounded-2xl border border-white/15 bg-[#191512]/88 backdrop-blur-md p-3.5 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-[#FFD633] font-bold">
            <span>جریان یکپارچه سامانه</span>
            <span dir="ltr" className="font-mono text-[10px] text-emerald-300">
              API · DB · UI
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold text-white">
            {['رابط کاربری', 'هسته سرور', 'دیتابیس'].map((node, idx) => (
              <motion.div
                key={node}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 + idx * 0.1 }}
                className="rounded-xl border border-white/18 bg-white/10 py-2.5 px-2 relative overflow-hidden"
              >
                <motion.span
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ repeat: Infinity, duration: 2.2, delay: idx * 0.35, ease: 'linear' }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFC400]/25 to-transparent"
                />
                <span className="relative z-10">{node}</span>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 4:
      return (
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { label: 'سازگاری موبایل', score: '۱۰۰٪ ریسپانسیو' },
            { label: 'سرعت بارگذاری', score: 'بهینه و سبک' },
            { label: 'امنیت و دسترسی', score: 'کنترل RBAC' },
            { label: 'سئو فنی پایه', score: 'Schema & Meta' },
          ].map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08 + idx * 0.08 }}
              className="rounded-xl border border-emerald-400/35 bg-[#16221C]/88 backdrop-blur-md p-2.5 space-y-0.5"
            >
              <div className="text-[10px] text-emerald-300 font-bold">{metric.score}</div>
              <div className="text-xs font-extrabold text-white">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      );

    case 5:
      return (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[#FFC400]/45 bg-[#201A14]/90 backdrop-blur-md p-4 flex items-center justify-between gap-3"
        >
          <div className="space-y-1">
            <div className="text-xs font-extrabold text-[#FFD633]">استقرار زنده با SSL و دامنه</div>
            <div className="text-[11px] text-[#E5DDD0]">
              تحویل کامل مخزن کد، پنل مدیریت و آموزش تیم
            </div>
          </div>
          <motion.span
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFE055] to-[#F2AE00] text-[#2D2824] shrink-0 shadow-md"
          >
            <RiRocket2Line className="h-5.5 w-5.5" />
          </motion.span>
        </motion.div>
      );

    default:
      return (
        <div className="rounded-2xl border border-white/20 bg-[#1E1924]/88 backdrop-blur-md p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-extrabold text-[#FFD633]">چرخه توسعه و پشتیبانی مستمر</div>
            <div className="text-[11px] text-[#E5DDD0]">
              افزودن قابلیت‌های جدید همراه با رشد کسب‌وکار شما
            </div>
          </div>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 9, ease: 'linear' }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FFC400]/45 bg-[#FFC400]/15 text-[#FFD633] shrink-0"
          >
            <RiLoopRightLine className="h-5 w-5" />
          </motion.span>
        </div>
      );
  }
};

export const InteractiveProcessShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const currentStep = PROCESS_STEPS[activeIndex] || PROCESS_STEPS[0];
  const meta = STAGE_METAS[activeIndex] || STAGE_METAS[0];
  const ActiveIcon = meta.Icon;
  const progressPercent = (activeIndex / Math.max(PROCESS_STEPS.length - 1, 1)) * 100;

  const selectStep = (idx: number) => {
    setActiveIndex(idx);
    setAutoPlay(false);
  };

  return (
    <div className="space-y-8">
      {/* 1. Kinetic 7-Node Interactive Metro Pipeline Rail */}
      <div className="rounded-3xl border border-[#2D2824]/10 bg-white/90 backdrop-blur-md p-4 sm:p-6 shadow-[0_18px_48px_-24px_rgba(45,40,36,0.16)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#2D2824]/[0.08]">
          <div className="flex items-center gap-2.5 text-xs font-extrabold text-[#2D2824]">
            <span className="inline-flex h-7 px-2.5 items-center justify-center rounded-full bg-[#FFC400]/22 border border-[#FFC400]/45 text-[#B57D00] tabular-nums">
              مرحله {PERSIAN_DIGITS[activeIndex]} از ۷
            </span>
            <span className="text-[#534B44] font-semibold hidden sm:inline">
              روی هر مرحله کلیک کنید یا با پخش خودکار روند کامل اجرا را ببینید
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? 'توقف حرکت خودکار' : 'شروع حرکت خودکار'}
              className={`inline-flex h-8.5 items-center gap-1.5 rounded-full border px-3 text-[11px] font-bold transition-colors cursor-pointer ${
                autoPlay
                  ? 'border-[#B57D00]/45 bg-[#FFF9E6] text-[#B57D00]'
                  : 'border-[#2D2824]/14 bg-[#FAF8F4] text-[#534B44] hover:text-[#2D2824]'
              }`}
            >
              {autoPlay ? <RiPauseLine className="h-3.5 w-3.5" /> : <RiPlayFill className="h-3.5 w-3.5" />}
              <span>{autoPlay ? 'حرکت خودکار فعال' : 'پخش خودکار'}</span>
            </button>

            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => selectStep((activeIndex - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length)}
                aria-label="مرحله قبلی"
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[#2D2824]/14 bg-[#FAF8F4] text-[#2D2824] hover:border-[#B57D00] cursor-pointer"
              >
                <RiArrowRightLine className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => selectStep((activeIndex + 1) % PROCESS_STEPS.length)}
                aria-label="مرحله بعدی"
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[#2D2824]/14 bg-[#FAF8F4] text-[#2D2824] hover:border-[#B57D00] cursor-pointer"
              >
                <RiArrowLeftLine className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop & Tablet Animated Connected Rail (sm+) */}
        <div className="relative pt-2 pb-1">
          {/* Background Rail Track + Animated Golden Progress Beam (md+) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-9 inset-x-10 h-1 rounded-full bg-[#EAE3D5] overflow-hidden"
          >
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              className="h-full rounded-full bg-gradient-to-l from-[#FFD633] via-[#FFC400] to-[#B57D00]"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5 sm:gap-3 relative z-10">
            {PROCESS_STEPS.map((st, idx) => {
              const stepMeta = STAGE_METAS[idx];
              const StepIcon = stepMeta.Icon;
              const isCurrent = idx === activeIndex;
              const isPassed = idx < activeIndex;

              return (
                <motion.button
                  key={st.step}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => selectStep(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`group relative flex flex-col items-center text-center gap-2 rounded-2xl p-2.5 transition-all cursor-pointer border ${
                    isCurrent
                      ? 'border-[#FFC400]/75 bg-[#FFFDF6] shadow-[0_14px_30px_-14px_rgba(181,125,0,0.42)]'
                      : isPassed
                        ? 'border-[#B57D00]/25 bg-[#FAF8F4]/90 hover:border-[#B57D00]/55'
                        : 'border-[#2D2824]/[0.08] bg-white/75 hover:border-[#B57D00]/40 hover:bg-white'
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="edx-process-active-ring"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-[#FFC400]/55"
                    />
                  )}

                  <div
                    className={`relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 ${
                      isCurrent
                        ? 'bg-gradient-to-br from-[#FFE055] to-[#F5A600] border-[#D99B00]/50 text-[#2D2824] scale-105 shadow-sm'
                        : isPassed
                          ? 'bg-[#36302B] border-[#36302B] text-[#FFD633]'
                          : 'bg-[#FAF8F4] border-[#2D2824]/12 text-[#766D64] group-hover:text-[#B57D00]'
                    }`}
                  >
                    <StepIcon className="h-5 w-5" />
                    <span
                      className={`absolute -top-1.5 -start-1.5 inline-flex h-5 min-w-[20px] px-1 items-center justify-center rounded-full text-[10px] font-extrabold tabular-nums border ${
                        isCurrent
                          ? 'bg-[#2D2824] text-[#FFD633] border-[#2D2824]'
                          : 'bg-white text-[#2D2824] border-[#2D2824]/15'
                      }`}
                    >
                      {PERSIAN_DIGITS[idx]}
                    </span>
                  </div>

                  <div className="space-y-0.5 min-w-0 w-full">
                    <div
                      className={`text-[12px] font-extrabold truncate transition-colors ${
                        isCurrent ? 'text-[#2D2824]' : 'text-[#534B44] group-hover:text-[#2D2824]'
                      }`}
                    >
                      {st.title}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Split Animated Stage Theater (Showing Deep Detail + Kinetic Blueprint Visual per Stage 1..7) */}
      <div className="relative rounded-3xl border border-[#2D2824]/12 bg-white shadow-[0_24px_64px_-24px_rgba(45,40,36,0.20)] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.step}
            initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Copy & Deliverables Side */}
            <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-7 relative overflow-hidden">
              {/* Giant Kinetic Background Step Number */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, x: -16 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-5 end-4 text-[7.5rem] sm:text-[9.5rem] font-black leading-none text-[#2D2824]/[0.045] tabular-nums"
              >
                {currentStep.step}
              </motion.div>

              <div className="relative z-10 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFE055] to-[#F5A600] text-[#2D2824] shadow-xs">
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                  <div className="space-y-0.5">
                    <div className="text-[11px] font-extrabold text-[#B57D00]">
                      گام {PERSIAN_DIGITS[activeIndex]} · {meta.badge}
                    </div>
                    <h3 className="text-xl sm:text-3xl font-extrabold text-[#2D2824]">
                      {currentStep.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-8 text-[#534B44]">
                  {currentStep.desc.fa}
                </p>

                <div className="pt-2 space-y-2.5">
                  <div className="text-xs font-extrabold text-[#2D2824]">
                    خروجی‌های شفاف این مرحله:
                  </div>
                  <ul className="space-y-2.5">
                    {meta.deliverables.map((item, dIdx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + dIdx * 0.08, duration: 0.28 }}
                        className="flex items-start gap-2.5 rounded-2xl border border-[#2D2824]/[0.08] bg-[#FAF8F4] px-3.5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#2D2824]"
                      >
                        <RiCheckDoubleLine className="h-4 w-4 text-[#B57D00] shrink-0 mt-0.5" />
                        <span className="leading-6">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Animated Step Dot Progress Bar */}
              <div className="relative z-10 pt-4 border-t border-[#2D2824]/[0.08] flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {PROCESS_STEPS.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => selectStep(idx)}
                      aria-label={`انتخاب مرحله ${PERSIAN_DIGITS[idx]}: ${st.title}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? 'w-7 bg-[#FFC400]'
                          : 'w-2 bg-[#2D2824]/18 hover:bg-[#B57D00]/50'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#766D64] tabular-nums">
                  {currentStep.step} / 07
                </span>
              </div>
            </div>

            {/* Visual Stage Photography + Contextual Live Animated Schematic */}
            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] overflow-hidden bg-[#211B16] flex flex-col justify-between p-5 sm:p-7">
              <motion.img
                key={meta.image}
                src={meta.image}
                alt={currentStep.title}
                initial={{ scale: 1.07, opacity: 0.65 }}
                animate={{ scale: 1.02, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191410]/94 via-[#201A15]/68 to-[#1D1814]/55" />
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${meta.tintBg}`}
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#201A15]/75 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-[#FFD633]">
                  <span>فاز {currentStep.step}</span>
                  <span>·</span>
                  <span>{meta.visualTag}</span>
                </span>
                <span className="text-[11px] font-bold text-white/75">
                  تأیید و پیگیری در پورتال مشتری
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-8">
                <StageLiveSchematic stepIndex={activeIndex} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
